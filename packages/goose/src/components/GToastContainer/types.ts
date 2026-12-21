import type { GCardVariant } from "../GCard/types.ts";
import type { Component } from "vue";

/** Toast body: plain text, or a component rendered inside the toast card. */
export type ShowToastContent = string | Component;

export interface ShowToastOptions {
  /**
   * Milliseconds the toast stays visible. A duration of `0` or less keeps it
   * open until `close` (or `remove`) is called.
   */
  duration?: number;

  /** Id to reuse instead of a generated one, so a caller can dismiss it later. */
  id?: string;

  /** GCard variant for the toast surface. Defaults to GCard's own default. */
  variant?: GCardVariant;
}

export interface ShowToastReturn {
  id: string;
  close: () => void;
}
