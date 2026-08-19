"use client";

import { useEffect } from "react";

export const useWakeLock = (isEnabled: boolean) => {
  useEffect(() => {
    if (!isEnabled || !("wakeLock" in navigator)) {
      return;
    }

    let sentinel: WakeLockSentinel | null = null;
    let isCancelled = false;

    const requestWakeLock = async () => {
      try {
        const nextSentinel = await navigator.wakeLock.request("screen");

        if (isCancelled) {
          await nextSentinel.release();
          return;
        }

        sentinel = nextSentinel;
      } catch {
        sentinel = null;
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        void requestWakeLock();
      }
    };

    void requestWakeLock();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      isCancelled = true;
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      void sentinel?.release();
    };
  }, [isEnabled]);
};
