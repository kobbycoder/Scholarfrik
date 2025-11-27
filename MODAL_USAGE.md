# Modal & Error Handling System Usage Guide

## Overview

We have a centralized modal and error handling system that provides a uniform way to display errors, success messages, confirmations, and loading states across the application.

## Components

1. **Modal Component** (`src/components/modal/Modal.tsx`) - The visual modal component
2. **useModal Hook** (`src/hooks/useModal.ts`) - Hook to trigger modals from components
3. **ErrorHandler** (`src/lib/error-handler.ts`) - Centralized error message mapping
4. **ApiClient** (`src/lib/api-client.ts`) - API client with automatic error handling

## Basic Usage

### In a Client Component

```tsx
"use client";

import { useModal } from "@/hooks/useModal";
import { apiClient } from "@/lib/api-client";
import { useEffect } from "react";

export default function MyComponent() {
  const modal = useModal();

  // Initialize API client with modal
  useEffect(() => {
    apiClient.setModal(modal);
  }, [modal]);

  const handleSubmit = async () => {
    try {
      // Show loading
      modal.showLoading("Creating account...");

      // Make API call - errors are automatically handled
      const result = await apiClient.post("/api/auth/signup", {
        email: "user@example.com",
        password: "SecurePass123",
      }, {
        showErrorModal: true, // Automatically show error modal on failure
        showLoadingModal: false, // We're handling loading manually
      });

      // Stop loading
      modal.stopLoading();

      // Show success
      modal.showSuccess("Account Created!", "Your account has been created successfully.", 3);
    } catch (error) {
      // Error already handled by apiClient, but you can add custom handling
      modal.stopLoading();
    }
  };

  return (
    <button onClick={handleSubmit}>Submit</button>
  );
}
```

## Modal Types

### Success Modal

```tsx
modal.showSuccess(
  "Success!", 
  "Operation completed successfully.",
  3 // Auto-close after 3 seconds
);
```

### Error Modal

```tsx
modal.showError(
  "Error", 
  "Something went wrong. Please try again."
);
```

### Warning Modal

```tsx
modal.showWarning(
  "Warning", 
  "Please review your input before proceeding."
);
```

### Confirmation Modal

```tsx
modal.showConfirm(
  "Delete Account?",
  "Are you sure you want to delete your account? This action cannot be undone.",
  () => {
    // On confirm
    console.log("Confirmed!");
  },
  () => {
    // On cancel (optional)
    console.log("Cancelled");
  }
);
```

### Loading Modal

```tsx
// Show loading
modal.showLoading("Processing...", "Please wait while we process your request.");

// Stop loading
modal.stopLoading();
```

### Custom Modal

```tsx
modal.showSuccess(
  "Custom Content",
  <div>
    <p>This is custom React content</p>
    <button>Click me</button>
  </div>,
  0, // No auto-close
  {
    showCloseIcon: true,
    buttons: {
      proceed: "Done",
    }
  }
);
```

## Error Handling with API Calls

### Automatic Error Handling

The `apiClient` automatically handles errors and shows error modals:

```tsx
// Errors are automatically caught and displayed
const result = await apiClient.post("/api/auth/login", {
  email: "user@example.com",
  password: "password"
}, {
  showErrorModal: true, // Show error modal on failure
  showLoadingModal: true, // Show loading modal during request
  loadingTitle: "Logging in..."
});
```

### Manual Error Handling

If you want to handle errors manually:

```tsx
import { ErrorHandler } from "@/lib/error-handler";

try {
  const response = await fetch("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    const error = await ErrorHandler.handleFetchError(response);
    modal.showError(error.title, error.message);
    return;
  }

  const data = await response.json();
  modal.showSuccess("Logged in!", "Welcome back!");
} catch (error) {
  const errorInfo = ErrorHandler.handleApiError(error);
  modal.showError(errorInfo.title, errorInfo.message);
}
```

## Error Code Mapping

The `ErrorHandler` automatically maps error codes to user-friendly messages:

- `MISSING_FIELDS` → "Please fill in all required fields"
- `INVALID_EMAIL` → "Please enter a valid email address"
- `INVALID_PASSWORD` → "Password must be at least 8 characters..."
- `EMAIL_EXISTS` → "An account with this email already exists"
- `INVALID_CREDENTIALS` → "Invalid email or password"
- `TOKEN_EXPIRED` → "Your session has expired. Please log in again."
- And more...

See `src/lib/error-handler.ts` for the complete list.

## Integration with AuthContext

Example of using modals in authentication:

```tsx
"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useModal } from "@/hooks/useModal";
import { apiClient } from "@/lib/api-client";
import { useEffect } from "react";

export default function LoginPage() {
  const { login } = useAuth();
  const modal = useModal();

  useEffect(() => {
    apiClient.setModal(modal);
  }, [modal]);

  const handleLogin = async (email: string, password: string) => {
    try {
      modal.showLoading("Logging in...");

      const result = await apiClient.post("/api/auth/login", {
        email,
        password,
      }, {
        showErrorModal: true,
        showLoadingModal: false, // Manual loading
      });

      modal.stopLoading();
      
      // Store token and update auth context
      localStorage.setItem("token", result.token);
      login(result.user);

      modal.showSuccess("Welcome back!", `Hello ${result.user.firstName}!`, 2);
    } catch (error) {
      modal.stopLoading();
      // Error already shown by apiClient
    }
  };

  return <div>...</div>;
}
```

## Best Practices

1. **Always initialize apiClient** with modal in useEffect
2. **Use showLoading/stopLoading** for long operations
3. **Let apiClient handle errors** unless you need custom behavior
4. **Provide clear, user-friendly messages** in error modals
5. **Use timers** for success messages that don't require user action
6. **Use confirm modals** for destructive actions

## Notes

- The Modal component is already added to the root layout
- All modals are accessible globally via the `useModal` hook
- Error messages are centralized in `ErrorHandler` for consistency
- The system supports dark mode automatically

