import { AlertModalEvent, AlertModalState } from "@/types/modal";
import { useCallback } from "react";

export function useModal() {
  const closeAlert = useCallback(
    (detail?: Omit<Partial<AlertModalState>, "isVisible">) => {
      const customEvent = new CustomEvent<Partial<AlertModalState>>(
        AlertModalEvent.CUSTOM_ALERT_EVENT,
        {
          detail: {
            ...detail,
            isVisible: false,
          },
        }
      );

      dispatchEvent(customEvent);
    },
    []
  );

  const showAlert = useCallback(
    (detail: Omit<AlertModalState, "isVisible">) => {
      const customEvent = new CustomEvent<AlertModalState>(
        AlertModalEvent.CUSTOM_ALERT_EVENT,
        {
          detail: {
            ...detail,
            isVisible: true,
          },
        }
      );

      dispatchEvent(customEvent);

      if (detail.timer) {
        setTimeout(() => {
          closeAlert();
        }, detail.timer * 1000);
      }
    },
    [closeAlert]
  );

  const showLoading = useCallback(
    (title = "Loading...", message?: string, preventDismiss = true) => {
      showAlert({
        type: "loading",
        showCloseIcon: false,
        preventDismiss: preventDismiss,
        content: { title, message },
      });
    },
    [showAlert]
  );

  const stopLoading = useCallback(() => {
    closeAlert({ type: "loading" });
  }, [closeAlert]);

  const showSuccess = useCallback(
    (
      title: string,
      message?: string | React.ReactNode,
      timer: number = 3,
      options?: Partial<Omit<AlertModalState, "isVisible" | "type" | "content">>
    ) => {
      showAlert({
        type: typeof message !== "string" ? "custom" : "success",
        content:
          typeof message !== "string"
            ? { title, custom: message }
            : { title, message },
        timer: timer,
        ...options,
      });
    },
    [showAlert]
  );

  const showError = useCallback(
    (
      title: string,
      message?: string,
      options?: Partial<Omit<AlertModalState, "isVisible" | "type" | "content">>
    ) => {
      showAlert({
        type: "error",
        content: { title, message },
        ...options,
      });
    },
    [showAlert]
  );

  const showWarning = useCallback(
    (
      title: string,
      message?: string,
      options?: Partial<Omit<AlertModalState, "isVisible" | "type" | "content">>
    ) => {
      showAlert({
        type: "warning",
        content: { title, message },
        ...options,
      });
    },
    [showAlert]
  );

  const showConfirm = useCallback(
    (
      title: string,
      message: string,
      onConfirm: VoidFunction,
      onCancel?: VoidFunction,
      options?: Partial<Omit<AlertModalState, "isVisible" | "type" | "content">>
    ) => {
      showAlert({
        type: "confirm",
        content: { title, message },
        onProceed: onConfirm,
        onCancel,
        buttons: {
          proceed: "Confirm",
          cancel: "Cancel",
        },
        ...options,
      });
    },
    [showAlert]
  );

  return {
    showLoading,
    stopLoading,
    showSuccess,
    showError,
    showWarning,
    showConfirm,
    showAlert,
    closeAlert,
  };
}

