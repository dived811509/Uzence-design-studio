import React, { useMemo, useState, useRef } from "react";
import { useRowVirtualization } from "./useRowVirtualization";
import { GridColumn } from "../types";
import { sortRows, SortState } from "./sort";
import { useGridKeyboard } from "./useGridKeyboard";
import "./styles/datagrid.css";

const ROW_HEIGHT = 40;
const TOTAL_ROWS = 50_000;

interface RowData {
  id: number;
  name: string;
}

type EditState = {
  rowIndex: number;
  columnId: string;
  value: unknown;
  originalValue: unknown;
  error?: string;
};

type UndoAction =
  | { type: "edit"; rows: RowData[] }
  | { type: "columns"; columns: GridColumn<RowData>[] };

export function DataGrid() {
  const undoStack = useRef<UndoAction[]>([]);
  const resizingRef = useRef<any>(null);

  const [editing, setEditing] = useState<EditState | null>(null);

  const [rawRows, setRawRows] = useState<RowData[]>(() =>
    Array.from({ length: TOTAL_ROWS }, (_, i) => ({
      id: i,
      name: `Row ${i}`,
    })),
  );

  const [columns, setColumns] = useState<GridColumn<RowData>[]>([
    {
      id: "id",
      title: "ID",
      width: 80,
      minWidth: 60,
      pinned: "left",
      sortable: true,
      render: (row) => row.id,
    },
    {
      id: "name",
      title: "Name",
      width: 200,
      minWidth: 120,
      sortable: true,
      editable: true,
      render: (row) => row.name,
      editor: (value, onChange) => (
        <input
          autoFocus
          className="w-full"
          value={String(value)}
          onChange={(e) => onChange(e.target.value)}
        />
      ),
      validate: async (v) => String(v).length > 0,
    },
  ]);

  const [sorts, setSorts] = useState<SortState[]>([]);
  const [draggingColId, setDraggingColId] = useState<string | null>(null);

  const leftPinnedColumns = columns.filter((c) => c.pinned === "left");

  const getLeftOffset = (cols: GridColumn<RowData>[], index: number) =>
    cols.slice(0, index).reduce((sum, c) => sum + c.width, 0);

  const sortedRows = useMemo(
    () => sortRows(rawRows, sorts, (row, col) => (row as any)[col]),
    [rawRows, sorts],
  );

  const { position, onKeyDown } = useGridKeyboard({
    rowCount: sortedRows.length,
    colCount: columns.length,
  });

  const {
    containerRef,
    onScroll,
    startIndex,
    endIndex,
    offsetTop,
    totalHeight,
  } = useRowVirtualization({
    rowCount: sortedRows.length,
    rowHeight: ROW_HEIGHT,
  });

  const visibleRows = sortedRows.slice(startIndex, endIndex + 1);

  return (
    <div
      role="grid"
      tabIndex={0}
      onKeyDown={onKeyDown}
      className="grid border rounded-md"
    >
      <div role="row" className="flex grid-header sticky top-0 z-20">
        {columns.map((col) => (
          <div
            key={col.id}
            role="columnheader"
            className="grid-header-cell"
            style={{ width: col.width }}
          >
            {col.title}
          </div>
        ))}
      </div>

      <div
        ref={containerRef}
        onScroll={onScroll}
        className="relative overflow-auto"
        style={{ height: 400 }}
      >
        <div style={{ height: totalHeight }}>
          <div style={{ transform: `translateY(${offsetTop}px)` }}>
            {visibleRows.map((row, i) => {
              const rowIndex = startIndex + i;

              return (
                <div key={rowIndex} className="flex grid-row">
                  {columns.map((col, colIndex) => {
                    const isFocused =
                      position.row === rowIndex && position.col === colIndex;

                    return (
                      <div
                        key={col.id}
                        tabIndex={isFocused ? 0 : -1}
                        className={`grid-cell ${
                          isFocused ? "grid-cell-focused" : ""
                        }`}
                        style={{
                          width: col.width,
                          position: col.pinned ? "sticky" : "relative",
                          left:
                            col.pinned === "left"
                              ? getLeftOffset(leftPinnedColumns, colIndex)
                              : undefined,
                        }}
                        onDoubleClick={() =>
                          col.editable &&
                          setEditing({
                            rowIndex,
                            columnId: col.id,
                            value: col.render(row),
                            originalValue: col.render(row),
                          })
                        }
                        onKeyDown={async (e) => {
                          if (e.key === "Enter" && editing) {
                            setRawRows((prev) => {
                              const next = [...prev];
                              next[editing.rowIndex] = {
                                ...next[editing.rowIndex],
                                [editing.columnId]: editing.value,
                              };
                              return next;
                            });
                            setEditing(null);
                          }
                        }}
                      >
                        {editing &&
                        editing.rowIndex === rowIndex &&
                        editing.columnId === col.id
                          ? col.editor?.(editing.value, (v) =>
                              setEditing((p) => (p ? { ...p, value: v } : p)),
                            )
                          : col.render(row)}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
