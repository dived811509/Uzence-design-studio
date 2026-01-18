export function useUndo<T>() {
  const undoStack: T[] = [];
  function push(state: T) {
    undoStack.push(state);
  }
  function undo(): T | undefined {
    return undoStack.pop();
  }
  return { undo, push };
}
