import { useEffect } from "react";

export function useScreenshotPrevention() {
  useEffect(() => {
    const styleId = "screenshot-prevention-styles";
    const overlayId = "screenshot-hard-blackout-overlay";

    if (!document.getElementById(styleId)) {
      const style = document.createElement("style");
      style.id = styleId;
      style.textContent = `
        #${overlayId} {
          position: fixed;
          inset: 0;
          z-index: 2147483647;
          pointer-events: none;
          background: #000;
          opacity: 0;
          visibility: hidden;
          transition: none;
        }

        body.ssp-blackout #${overlayId} {
          opacity: 1;
          visibility: visible;
        }

        body.ssp-blackout > *:not(#${overlayId}) {
          visibility: hidden !important;
        }

        @media print {
          body * {
            visibility: hidden !important;
            display: none !important;
          }

          body::after {
            visibility: visible !important;
            display: flex !important;
            content: "Protected content";
            position: fixed;
            inset: 0;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            font-family: sans-serif;
            color: #fff;
            background: #000;
          }
        }
      `;
      document.head.appendChild(style);
    }

    if (!document.getElementById(overlayId)) {
      const overlay = document.createElement("div");
      overlay.id = overlayId;
      document.body.appendChild(overlay);
    }

    let blackoutTimer: ReturnType<typeof setTimeout> | null = null;
    let persistentBlackout = false;

    const getOverlayEl = () =>
      document.getElementById(overlayId) as HTMLDivElement | null;

    const clearBlackoutTimer = () => {
      if (blackoutTimer) {
        clearTimeout(blackoutTimer);
        blackoutTimer = null;
      }
    };

    const activateBlackout = (durationMs?: number) => {
      const overlay = getOverlayEl();
      document.body.classList.add("ssp-blackout");
      if (overlay) {
        overlay.style.visibility = "visible";
        overlay.style.opacity = "1";
      }

      clearBlackoutTimer();

      if (typeof durationMs === "number" && durationMs > 0) {
        blackoutTimer = setTimeout(() => {
          if (!persistentBlackout) {
            document.body.classList.remove("ssp-blackout");
            const currentOverlay = getOverlayEl();
            if (currentOverlay) {
              currentOverlay.style.visibility = "hidden";
              currentOverlay.style.opacity = "0";
            }
          }
          blackoutTimer = null;
        }, durationMs);
      }
    };

    const deactivateBlackout = () => {
      clearBlackoutTimer();
      const overlay = getOverlayEl();
      document.body.classList.remove("ssp-blackout");
      if (overlay) {
        overlay.style.visibility = "hidden";
        overlay.style.opacity = "0";
      }
    };

    async function lockScreenshotKeysIfSupported() {
      try {
        const keyboardApi = (
          navigator as Navigator & {
            keyboard?: { lock?: (keys?: string[]) => Promise<void> };
          }
        ).keyboard;

        if (keyboardApi?.lock) {
          await keyboardApi.lock(["PrintScreen"]);
        }
      } catch {}
    }

    function handleKeyDown(e: KeyboardEvent) {
      const key = e.key?.toLowerCase();
      const hasMeta = e.metaKey;
      const hasCtrl = e.ctrlKey;
      const shift = e.shiftKey;

      const isMacShot =
        hasMeta &&
        shift &&
        (key === "3" || key === "4" || key === "5" || key === " ");

      const isMacShotClipboard =
        hasMeta &&
        hasCtrl &&
        shift &&
        (key === "3" || key === "4" || key === "5");

      const isWindowsSnip = hasMeta && shift && key === "s";

      const isEarlyModifierStage =
        (key === "shift" && (hasMeta || hasCtrl)) ||
        ((key === "meta" || key === "control") && shift);

      const isScreenshotCombo =
        key === "printscreen" ||
        (e.altKey && key === "printscreen") ||
        isMacShot ||
        isMacShotClipboard ||
        isWindowsSnip ||
        isEarlyModifierStage;

      if (isScreenshotCombo) {
        e.preventDefault();
        e.stopPropagation();
        activateBlackout(2200);
      }
    }

    function handleKeyUp(e: KeyboardEvent) {
      const key = e.key?.toLowerCase();

      if (key === "printscreen") {
        e.preventDefault();
        e.stopPropagation();
        activateBlackout(2000);
      }
    }

    function handleVisibilityChange() {
      if (document.hidden) {
        persistentBlackout = true;
        activateBlackout();
      } else {
        setTimeout(() => {
          if (!document.hidden && document.hasFocus()) {
            persistentBlackout = false;
            deactivateBlackout();
          }
        }, 300);
      }
    }

    function handleBeforePrint() {
      activateBlackout();
    }

    function handleAfterPrint() {
      deactivateBlackout();
    }

    function handleBlur() {
      persistentBlackout = true;
      activateBlackout();
    }

    function handleFocus() {
      setTimeout(() => {
        if (!document.hidden && document.hasFocus()) {
          persistentBlackout = false;
          deactivateBlackout();
        }
      }, 300);
    }

    lockScreenshotKeysIfSupported();

    document.addEventListener("keydown", handleKeyDown, { capture: true });
    document.addEventListener("keyup", handleKeyUp, { capture: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("beforeprint", handleBeforePrint);
    window.addEventListener("afterprint", handleAfterPrint);
    window.addEventListener("blur", handleBlur);
    window.addEventListener("focus", handleFocus);

    return () => {
      clearBlackoutTimer();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.removeEventListener("keydown", handleKeyDown, true);
      document.removeEventListener("keyup", handleKeyUp, true);
      window.removeEventListener("beforeprint", handleBeforePrint);
      window.removeEventListener("afterprint", handleAfterPrint);
      window.removeEventListener("blur", handleBlur);
      window.removeEventListener("focus", handleFocus);

      document.getElementById(styleId)?.remove();
      document.getElementById(overlayId)?.remove();
      document.body.classList.remove("ssp-blackout");
    };
  }, []);
}
