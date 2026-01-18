import { useCallback, useState } from "react";

interface KeyboardPosition {
  row: number;
  col: number;
}

interface UseGridKeyboardParams {
  rowCount: number;
  colCount: number;
}

export function useGridKeyboard({ rowCount, colCount }: UseGridKeyboardParams) {
  const [position, setPosition] = useState<KeyboardPosition>({
    row: 0,
    col: 0,
  });

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      let { row, col } = position;

      switch (e.key) {
        case "ArrowDown":
          row = Math.min(row + 1, rowCount - 1);
          break;
        case "ArrowUp":
          row = Math.max(row - 1, 0);
          break;
        case "ArrowRight":
          col = Math.min(col + 1, colCount - 1);
          break;
        case "ArrowLeft":
          col = Math.max(col - 1, 0);
          break;
        case "Home":
          col = 0;
          break;
        case "End":
          col = colCount - 1;
          break;
        default:
          return;
      }

      e.preventDefault();
      setPosition({ row, col });
    },
    [position, rowCount, colCount]
  );

  return {
    position,
    onKeyDown,
  };
}
