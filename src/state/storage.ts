import { BuilderState } from "./types";
import { STORAGE_KEY } from "./utils";

export function loadBuilderState(): BuilderState | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw) as BuilderState;

    if (!parsed || !Array.isArray(parsed.blocks)) {
      return null;
    }

    return {
      blocks: parsed.blocks,
      selectedBlockId: parsed.selectedBlockId ?? null,
    };
  } catch {
    return null;
  }
}

export function saveBuilderState(state: BuilderState) {
  if (typeof window === "undefined") {
    return;
  }

  const snapshot: BuilderState = {
    ...state,
    selectedBlockId: state.selectedBlockId,
  };

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
}
