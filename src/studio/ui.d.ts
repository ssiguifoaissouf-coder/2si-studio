import type { ComponentType } from "react";
export declare const useStudio: {
  getState: () => any;
  setState: (partial: any) => void;
  subscribe: (listener: (state: any, previous: any) => void) => () => void;
};
export declare const StudioScreen: ComponentType;
