export interface GridColumn<T> {
  id: string;
  title: string;
  width: number;
  minWidth: number;
  pinned?: "left" | "right";
  sortable?: boolean;

  render: (row: T) => React.ReactNode;

  editable?: boolean;

  editor?: (value: unknown, onChange: (value: unknown) => void) => JSX.Element;

  validate?: (value: unknown) => Promise<boolean>;
}
