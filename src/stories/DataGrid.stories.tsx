import type { Meta, StoryObj } from "@storybook/react";
import { DataGrid } from "../components/DataGrid/DataGrid";

const meta: Meta<typeof DataGrid> = {
  title: "Components/DataGrid",
  component: DataGrid,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

/* -----------------------------------
   1️⃣ Default Grid
----------------------------------- */
export const Default: StoryObj<typeof DataGrid> = {
  name: "Default",
};

/* -----------------------------------
   2️⃣ Large Dataset (50,000 rows)
----------------------------------- */
export const LargeDataset: StoryObj<typeof DataGrid> = {
  name: "50,000 Rows (Virtualized)",
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates manual row virtualization handling 50,000 rows with stable 60 FPS scrolling.",
      },
    },
  },
};

/* -----------------------------------
   3️⃣ Keyboard Navigation Only
----------------------------------- */
export const KeyboardOnly: StoryObj<typeof DataGrid> = {
  name: "Keyboard Navigation",
  parameters: {
    docs: {
      description: {
        story:
          "Use Tab to focus the grid, then navigate using Arrow keys, Home/End. No mouse required.",
      },
    },
  },
};

/* -----------------------------------
   4️⃣ In-Cell Editing + Validation
----------------------------------- */
export const EditingWithValidation: StoryObj<typeof DataGrid> = {
  name: "Editing + Async Validation",
  parameters: {
    docs: {
      description: {
        story:
          "Double-click a Name cell to edit. Empty values fail async validation and trigger rollback.",
      },
    },
  },
};

/* -----------------------------------
   5️⃣ Undo (Ctrl + Z)
----------------------------------- */
export const UndoSupport: StoryObj<typeof DataGrid> = {
  name: "Undo (Ctrl + Z)",
  parameters: {
    docs: {
      description: {
        story:
          "Supports Ctrl + Z / Cmd + Z for undoing edits, column resize, and column reordering.",
      },
    },
  },
};

/* -----------------------------------
   6️⃣ Column Pin / Resize / Reorder
----------------------------------- */
export const ColumnInteractions: StoryObj<typeof DataGrid> = {
  name: "Column Pin / Resize / Reorder",
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates pinned columns, drag-to-resize, and drag-to-reorder functionality.",
      },
    },
  },
};
