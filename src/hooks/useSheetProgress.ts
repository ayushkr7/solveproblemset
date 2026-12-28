"use client";

import { useSyncExternalStore } from "react";
import { getProgress, getServerProgress, subscribeProgress, type SheetProgress } from "@/lib/sheet-progress";

/** Progress on the topic sheets, shared by every sheet. Empty until hydrated on the client. */
export function useSheetProgress(): SheetProgress {
  return useSyncExternalStore(subscribeProgress, getProgress, getServerProgress);
}
