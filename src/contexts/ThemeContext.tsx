// Dark mode system is temporarily disabled.
// This file is kept as a no-op provider so imports don't break.

"use client";

import React from "react";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Simply render children without applying any theme logic
  return <>{children}</>;
}

// Legacy hook placeholder (avoid breaking imports). Not intended for use
export function useTheme() {
  return {
    theme: "light" as const,
    setTheme: () => {},
    toggleTheme: () => {},
  };
}
