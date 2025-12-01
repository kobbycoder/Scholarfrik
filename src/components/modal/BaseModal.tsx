"use client";

import { Fragment, ReactNode } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { X } from "lucide-react";

interface BaseModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly title?: string;
  readonly children: ReactNode;
  readonly size?: "sm" | "md" | "lg" | "xl" | "full";
  readonly showCloseButton?: boolean;
  readonly preventClose?: boolean;
  readonly footer?: ReactNode;
}

/**
 * BaseModal - Reusable modal component (Mobile-First)
 *
 * Features:
 * - Headless UI Dialog with smooth transitions
 * - Mobile-first responsive design
 * - Backdrop blur and overlay
 * - Optional header with close button
 * - Optional footer for actions
 * - Multiple size options
 * - Prevent dismissal option
 */
export default function BaseModal({
  isOpen,
  onClose,
  title,
  children,
  size = "md",
  showCloseButton = true,
  preventClose = false,
  footer,
}: BaseModalProps) {
  const handleClose = () => {
    if (!preventClose) {
      onClose();
    }
  };

  // Size classes - mobile-first approach
  const sizeClasses = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    full: "max-w-full mx-4",
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog
        as="div"
        className="relative z-50"
        onClose={preventClose ? () => {} : handleClose}
      >
        {/* Backdrop */}
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
        </Transition.Child>

        {/* Modal Container - Mobile-first positioning */}
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-end sm:items-center justify-center p-0 sm:p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 translate-y-full sm:translate-y-0 sm:scale-95"
              enterTo="opacity-100 translate-y-0 sm:scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 translate-y-0 sm:scale-100"
              leaveTo="opacity-0 translate-y-full sm:translate-y-0 sm:scale-95"
            >
              <Dialog.Panel
                className={`w-full ${sizeClasses[size]} transform overflow-hidden rounded-t-3xl sm:rounded-2xl bg-white shadow-2xl transition-all`}
              >
                {/* Header */}
                {(title || showCloseButton) && (
                  <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 sm:px-6 py-4">
                    <div className="flex items-center justify-between">
                      {title && (
                        <Dialog.Title className="text-lg sm:text-xl font-bold text-scholarfrik-primary">
                          {title}
                        </Dialog.Title>
                      )}
                      {showCloseButton && !preventClose && (
                        <button
                          onClick={handleClose}
                          className="rounded-full p-2 hover:bg-gray-100 transition-colors text-gray-500 hover:text-gray-700 ml-auto"
                          aria-label="Close modal"
                        >
                          <X className="h-5 w-5 sm:h-6 sm:w-6" />
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Content */}
                <div className="max-h-[80vh] sm:max-h-[calc(90vh-8rem)] overflow-y-auto px-4 sm:px-6 py-4 sm:py-6">
                  {children}
                </div>

                {/* Footer */}
                {footer && (
                  <div className="sticky bottom-0 bg-white border-t border-gray-200 px-4 sm:px-6 py-4">
                    {footer}
                  </div>
                )}
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
