// app/lib/api/errorHandler.ts
import axios from 'axios';
import type { BackendErrorResponse, AppApiError } from './error.types';

export function handleApiError(error: unknown): AppApiError {
  if (!axios.isAxiosError(error)) {
    return {
      message:
        error instanceof Error ? error.message : 'Terjadi kesalahan internal.',
      fieldErrors: {},
    };
  }

  if (!error.response) {
    if (error.code === 'ECONNABORTED') {
      return {
        message:
          'Koneksi waktu habis (timeout). Server terlalu lambat merespon.',
        fieldErrors: {},
      };
    }
    return {
      message:
        'Tidak dapat terhubung ke server. Periksa koneksi internet atau status backend Anda.',
      fieldErrors: {},
    };
  }

  const { status, data } = error.response;
  const backendData = data as BackendErrorResponse;
  const fieldErrors: Record<string, string> = {};

  if (backendData?.errors && Array.isArray(backendData.errors)) {
    backendData.errors.forEach((item) => {
      fieldErrors[item.field] = item.message;
    });

    return {
      status,
      message: backendData.message || 'Validasi data gagal.',
      fieldErrors,
    };
  }

  //Crash Error (500, 502, 503)
  if (status >= 500) {
    return {
      status,
      message:
        'Server sedang mengalami gangguan teknis. Silakan coba beberapa saat lagi.',
      fieldErrors: {},
    };
  }

  return {
    status,
    message:
      backendData?.message || error.message || 'Gagal memproses permintaan.',
    fieldErrors: {},
  };
}
