/* Petites fenêtres temporaires (confirmation, BPM, latence). */
let state = { panel: null, dialog: null };
const listeners = new Set();

function set(next) {
  state = { ...state, ...next };
  listeners.forEach((listener) => listener());
}

export const overlayStore = {
  get: () => state,
  subscribe: (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};

export const openBpm = () => set({ panel: "bpm" });
export const openLatency = () => set({ panel: "latency" });
export const closePanel = () => set({ panel: null });
export const openDialog = (dialog) => set({ dialog, panel: null });
export const closeDialog = () => set({ dialog: null });
