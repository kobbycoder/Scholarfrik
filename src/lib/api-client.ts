import { ErrorHandler } from "./error-handler";
import { useModal } from "@/hooks/useModal";

export interface ApiClientOptions {
  showErrorModal?: boolean;
  showLoadingModal?: boolean;
  loadingTitle?: string;
}

/**
 * Centralized API client with automatic error handling and modal integration
 * Use this in client components with the useModal hook
 */
export class ApiClient {
  private modal: ReturnType<typeof useModal> | null = null;

  setModal(modal: ReturnType<typeof useModal>) {
    this.modal = modal;
  }

  /**
   * Make an API request with automatic error handling
   */
  async request<T>(
    url: string,
    options: RequestInit & ApiClientOptions = {}
  ): Promise<T> {
    const {
      showErrorModal = true,
      showLoadingModal = false,
      loadingTitle = "Loading...",
      ...fetchOptions
    } = options;

    // Show loading modal if requested
    if (showLoadingModal && this.modal) {
      this.modal.showLoading(loadingTitle);
    }

    try {
      const response = await fetch(url, {
        ...fetchOptions,
        headers: {
          "Content-Type": "application/json",
          ...fetchOptions.headers,
        },
      });

      // Stop loading modal
      if (showLoadingModal && this.modal) {
        this.modal.stopLoading();
      }

      // Handle non-OK responses
      if (!response.ok) {
        const error = await ErrorHandler.handleFetchError(response);
        
        if (showErrorModal && this.modal) {
          this.modal.showError(error.title, error.message);
        }
        
        throw new Error(error.message);
      }

      // Parse and return response
      const data = await response.json();
      return data as T;
    } catch (error) {
      // Stop loading modal on error
      if (showLoadingModal && this.modal) {
        this.modal.stopLoading();
      }

      // Handle error
      const errorInfo = ErrorHandler.handleApiError(error);
      
      if (showErrorModal && this.modal) {
        this.modal.showError(errorInfo.title, errorInfo.message);
      }

      throw error;
    }
  }

  /**
   * GET request
   */
  async get<T>(url: string, options?: ApiClientOptions): Promise<T> {
    return this.request<T>(url, { ...options, method: "GET" });
  }

  /**
   * POST request
   */
  async post<T>(
    url: string,
    data?: unknown,
    options?: ApiClientOptions
  ): Promise<T> {
    return this.request<T>(url, {
      ...options,
      method: "POST",
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  /**
   * PUT request
   */
  async put<T>(
    url: string,
    data?: unknown,
    options?: ApiClientOptions
  ): Promise<T> {
    return this.request<T>(url, {
      ...options,
      method: "PUT",
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  /**
   * DELETE request
   */
  async delete<T>(url: string, options?: ApiClientOptions): Promise<T> {
    return this.request<T>(url, { ...options, method: "DELETE" });
  }
}

// Export singleton instance
export const apiClient = new ApiClient();

