export enum AlertModalEvent {
  CUSTOM_ALERT_EVENT = "custom-alert-event",
}

export type AlertModalType =
  | "success"
  | "error"
  | "warning"
  | "confirm"
  | "loading"
  | "custom";

export interface AlertModalContent {
  title: string;
  message?: string;
  custom?: React.ReactNode;
}

export interface AlertModalButtons {
  proceed?: string;
  cancel?: string;
}

export interface AlertModalState {
  isVisible: boolean;
  type: AlertModalType;
  showCloseIcon?: boolean;
  preventDismiss?: boolean;
  onCancel?: VoidFunction | null;
  onProceed?: VoidFunction | null;
  content: AlertModalContent;
  buttons?: AlertModalButtons;
  timer?: number; // Auto-close timer in seconds
}

