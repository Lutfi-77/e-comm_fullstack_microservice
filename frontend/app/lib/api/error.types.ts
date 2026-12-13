export interface ZodFieldError {
  field: string;
  message: string;
}

export interface BackendErrorResponse {
  success: boolean;
  message: string;
  errors?: ZodFieldError[]; // Field error validation message
}

export interface AppApiError {
  message: string;
  status?: number;
  fieldErrors: Record<string, string>;
}
