"use client";

import { AlertModalEvent, AlertModalState } from "@/types/modal";
import { Dialog } from "@headlessui/react";
import { useCallback, useEffect, useReducer } from "react";
import {
  CheckCircle2,
  XCircle,
  X,
  AlertTriangle,
} from "lucide-react";

const initialState: AlertModalState = {
  isVisible: false,
  type: "success",
  showCloseIcon: false,
  onCancel: null,
  onProceed: null,
  content: {
    title: "",
    message: "",
  },
};

export default function Modal() {
  const [state, updateState] = useReducer(
    (state: AlertModalState, newState: Partial<AlertModalState>) => ({
      ...state,
      ...newState,
    }),
    initialState
  );

  const handleCancel = useCallback(() => {
    // Don't allow dismissal if preventDismiss is true
    if (state.preventDismiss) {
      return;
    }
    const { onCancel } = state;
    updateState({
      isVisible: false,
      onCancel: null,
      onProceed: null,
    });
    onCancel?.();
  }, [state]);

  const handleProceed = useCallback(() => {
    const { onProceed } = state;
    updateState({
      isVisible: false,
      onCancel: null,
      onProceed: null,
    });
    onProceed?.();
  }, [state]);

  const handleAlertEvent = useCallback((event: Event) => {
    const customEvent = event as CustomEvent<AlertModalState>;
    updateState({ ...customEvent?.detail });
  }, []);

  useEffect(() => {
    addEventListener(AlertModalEvent.CUSTOM_ALERT_EVENT, handleAlertEvent);
    return () => {
      removeEventListener(AlertModalEvent.CUSTOM_ALERT_EVENT, handleAlertEvent);
    };
  }, [handleAlertEvent]);

  if (!state.isVisible) return null;

  // Modern Loading Modal Component
  const ModernLoadingModal = () => (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop with blur effect */}
      <div
        className="fixed inset-0 bg-gradient-to-br from-scholarfrik-accent/20 via-black/30 to-scholarfrik-accent/20 backdrop-blur-sm"
        aria-hidden="true"
      />

      {/* Animated background circles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-scholarfrik-accent/10 to-transparent rounded-full animate-pulse" />
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-scholarfrik-accent/10 to-transparent rounded-full animate-pulse delay-1000" />
      </div>

      {/* Main modal panel */}
      <Dialog.Panel className="relative w-full max-w-md mx-auto">
        <div className="bg-white dark:bg-gray-800/95 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20 dark:border-gray-700">
          {/* Modern loading animation */}
          <div className="flex flex-col items-center space-y-6">
            {/* Animated loading spinner with gradient */}
            <div className="relative">
              <div className="w-20 h-20 rounded-full border-4 border-gray-200 dark:border-gray-700"></div>
              <div className="absolute top-0 left-0 w-20 h-20 rounded-full border-4 border-transparent border-t-scholarfrik-accent border-r-scholarfrik-accent animate-spin"></div>
              {/* Inner pulsing circle */}
              <div className="absolute inset-2 rounded-full bg-gradient-to-r from-scholarfrik-accent/20 to-scholarfrik-accent/40 animate-pulse"></div>
              {/* Center dot */}
              <div className="absolute inset-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-scholarfrik-accent rounded-full animate-ping"></div>
            </div>

            {/* Content */}
            <div className="text-center space-y-3">
              <Dialog.Title className="text-xl font-bold text-gray-800 dark:text-white">
                {state.content?.title}
              </Dialog.Title>
              {state.content?.message && (
                <Dialog.Description className="text-gray-600 dark:text-gray-300 leading-relaxed max-w-sm">
                  {state.content.message}
                </Dialog.Description>
              )}
            </div>

            {/* Progress dots animation */}
            <div className="flex space-x-2">
              <div className="w-2 h-2 bg-scholarfrik-accent rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-scholarfrik-accent rounded-full animate-bounce delay-100"></div>
              <div className="w-2 h-2 bg-scholarfrik-accent rounded-full animate-bounce delay-200"></div>
            </div>
          </div>
        </div>
      </Dialog.Panel>
    </div>
  );

  return (
    <Dialog
      open={state.isVisible}
      onClose={state.preventDismiss ? () => {} : handleCancel}
      className="fixed inset-0 z-50"
    >
      {state.type === "loading" ? (
        <ModernLoadingModal />
      ) : (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/50 dark:bg-black/70"
            aria-hidden="true"
          />

          <Dialog.Panel className="relative w-full max-w-md rounded-lg bg-white dark:bg-gray-800 p-6 shadow-xl">
            {state.showCloseIcon && !state.preventDismiss && (
              <button
                onClick={handleCancel}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-500 dark:text-gray-500 dark:hover:text-gray-400"
              >
                <X className="h-6 w-6" />
              </button>
            )}

            <div className="text-center">
              {/* Success/Error/Warning Icons */}
              {state.type === "success" && (
                <CheckCircle2 className="mx-auto h-12 w-12 text-green-500" />
              )}

              {state.type === "error" && (
                <XCircle className="mx-auto h-12 w-12 text-red-500" />
              )}

              {state.type === "warning" && (
                <AlertTriangle className="mx-auto h-12 w-12 text-yellow-500" />
              )}

              {/* Content */}
              <div className="mt-4">
                <Dialog.Title className="text-lg font-medium text-gray-900 dark:text-white">
                  {state.content?.title}
                </Dialog.Title>

                {state.content?.message && (
                  <Dialog.Description className="mt-2 text-gray-500 dark:text-gray-300">
                    {state.content.message}
                  </Dialog.Description>
                )}

                {state.content?.custom && (
                  <Dialog.Description
                    as="div"
                    className="mt-2 text-gray-500 dark:text-gray-300 max-w-[90vw] max-h-[80vh] overflow-auto"
                  >
                    {state.content.custom}
                  </Dialog.Description>
                )}
              </div>

              {/* Buttons */}
              {(state.type === "success" ||
                state.type === "error" ||
                state.type === "warning" ||
                state.type === "confirm" ||
                state.type === "custom") && (
                <div className="mt-6 flex justify-center gap-4">
                  {state.type === "confirm" ||
                    (!state.content?.custom && (
                      <button
                        onClick={handleCancel}
                        className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors"
                      >
                        {state.buttons?.cancel || "Cancel"}
                      </button>
                    ))}

                  {!state.content?.custom && (
                    <button
                      onClick={handleProceed}
                      className="px-4 py-2 bg-scholarfrik-accent text-white rounded-lg hover:bg-scholarfrik-accent/90 transition-colors"
                    >
                      {state.buttons?.proceed || "OK"}
                    </button>
                  )}
                </div>
              )}
            </div>
          </Dialog.Panel>
        </div>
      )}
    </Dialog>
  );
}

