import { SortDirection } from "./types.ts";

export interface SortState {
  columnId: string;
  direction: SortDirection;
}

/**
 * Stable, deterministic multi-sort
 */
export function sortRows<T>(
  rows: T[],
  sorts: SortState[],
  getValue: (row: T, columnId: string) => unknown
): T[] {
  if (sorts.length === 0) return rows;

  return [...rows]
    .map((row, index) => ({ row, index })) // preserve original order
    .sort((a, b) => {
      for (const sort of sorts) {
        const aVal = getValue(a.row, sort.columnId);
        const bVal = getValue(b.row, sort.columnId);

        if (aVal === bVal) continue;

        if (aVal == null) return 1;
        if (bVal == null) return -1;

        if (aVal > bVal) return sort.direction === "asc" ? 1 : -1;
        if (aVal < bVal) return sort.direction === "asc" ? -1 : 1;
      }

      // fallback = original order (stability)
      return a.index - b.index;
    })
    .map((item) => item.row);
}
