"use client";

import { useEffect, useState } from "react";
import { X, Download } from "lucide-react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice?: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

type NavigatorWithStandaloneOption = Navigator & {
  standalone?: boolean;
};

const STORAGE_KEY = "sfk_install_prompt_dismissed_v1";

function isStandalone(): boolean {
  if (typeof globalThis.window === "undefined") return false;
  // PWA display modes
  const mqStandalone =
    globalThis.window.matchMedia?.("(display-mode: standalone)").matches;
  const navStandalone =
    (globalThis.window.navigator as NavigatorWithStandaloneOption).standalone ===
    true;
  return mqStandalone || navStandalone;
}

function isIos(): boolean {
  if (typeof globalThis.navigator === "undefined") return false;
  const ua = globalThis.navigator.userAgent || "";
  return /iPhone|iPad|iPod/.test(ua);
}

export default function AddToHomePrompt() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [isIosDevice, setIsIosDevice] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Respect previous dismissal
    const dismissed = globalThis.localStorage.getItem(STORAGE_KEY);
    if (dismissed === "true" || isStandalone()) return;

    setIsIosDevice(isIos());

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      const bipEvent = e as BeforeInstallPromptEvent;
      setDeferredPrompt(bipEvent);
      setShowPrompt(true);
    };

    globalThis.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    // If beforeinstallprompt never fires (e.g. iOS Safari), optionally show iOS tip
    if (isIos()) {
      // Small delay so it doesn't clash with other UI
      const t = globalThis.setTimeout(() => {
        setShowPrompt(true);
      }, 4000);
      return () => {
        globalThis.removeEventListener(
          "beforeinstallprompt",
          handleBeforeInstallPrompt,
        );
        globalThis.clearTimeout(t);
      };
    }

    return () => {
      globalThis.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt,
      );
    };
  }, []);

  if (!showPrompt || isStandalone()) return null;

  const handleClose = () => {
    setShowPrompt(false);
    try {
      globalThis.localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // ignore
    }
  };

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      // No native prompt available (likely iOS); just close and let the user follow instructions.
      handleClose();
      return;
    }

    try {
      await deferredPrompt.prompt();
      // We don't strictly need userChoice, but we can hide after prompting
    } catch {
      // ignore errors
    } finally {
      handleClose();
    }
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-3 pb-4 sm:px-4 sm:pb-6 lg:pb-8 pointer-events-none">
      <div className="pointer-events-auto mx-auto max-w-md rounded-2xl border border-scholarfrik-primary/10 bg-scholarfrik-primary-dark/95 text-scholarfrik-white shadow-2xl shadow-black/40 backdrop-blur-sm p-3 sm:p-4">
        <div className="flex items-start gap-3">
          <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-full bg-scholarfrik-accent text-scholarfrik-primary">
            <Download className="h-4 w-4" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold">
              Save Scholafrik to your home screen
            </p>
            {isIosDevice ? (
              <p className="mt-1 text-xs text-gray-200">
                For quick access, tap the{" "}
                <span className="font-semibold">Share</span> icon in Safari and
                choose <span className="font-semibold">“Add to Home Screen”</span>.
              </p>
            ) : deferredPrompt ? (
              <p className="mt-1 text-xs text-gray-200">
                Install the Scholafrik app on your device for a faster, full‑screen
                experience.
              </p>
            ) : (
              <p className="mt-1 text-xs text-gray-200">
                Add Scholafrik to your home screen for a faster, full‑screen
                experience.
              </p>
            )}
            {!isIosDevice && deferredPrompt && (
              <button
                type="button"
                onClick={handleInstallClick}
                className="mt-3 inline-flex items-center justify-center rounded-full bg-scholarfrik-accent px-4 py-1.5 text-xs font-semibold text-scholarfrik-primary hover:bg-scholarfrik-accent-light transition-colors"
              >
                Install app
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="ml-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-gray-200 hover:bg-white/20"
            aria-label="Dismiss install prompt"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  );
}

