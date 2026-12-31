export type Dialog = {
  title: string;
  message: string;
  confirm?: string;
  onConfirm?: () => void;
  cancel: string;
};
export declare const overlayStore: {
  get: () => { panel: "bpm" | "latency" | null; dialog: Dialog | null };
  subscribe: (listener: () => void) => () => void;
};
export declare const openBpm: () => void;
export declare const openLatency: () => void;
export declare const closePanel: () => void;
export declare const openDialog: (dialog: Dialog) => void;
export declare const closeDialog: () => void;
