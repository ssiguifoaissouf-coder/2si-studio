export type Dialog = {
  title: string;
  message: string;
  confirm?: string;
  onConfirm?: () => void;
  cancel: string;
};
export type Sheet =
  | { type: "edit" }
  | { type: "export" }
  | { type: "clip"; track: string; takeId: number }
  | { type: "shift"; track: string; takeId: number };
export declare const overlayStore: {
  get: () => { panel: "bpm" | "latency" | null; dialog: Dialog | null; sheet: Sheet | null };
  subscribe: (listener: () => void) => () => void;
};
export declare const openBpm: () => void;
export declare const openLatency: () => void;
export declare const closePanel: () => void;
export declare const openDialog: (dialog: Dialog) => void;
export declare const closeDialog: () => void;
export declare const openSheet: (sheet: Sheet) => void;
export declare const closeSheet: () => void;
