/* eslint-disable @typescript-eslint/no-explicit-any */
// Centralized API helper for communicating with the backend.

const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

/**
 * Internal generic request helper.
 */
async function apiRequest<T>(path: string, options: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    credentials: 'include', // always send cookies (JWT)
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || res.statusText);
  }

  return res.json() as Promise<T>;
}

/**
 * Convenience wrappers for REST methods.
 */
async function apiGet<T>(path: string): Promise<T> {
  return apiRequest<T>(path, { method: 'GET' });
}

async function apiPost<T>(path: string, body: any): Promise<T> {
  return apiRequest<T>(path, { method: 'POST', body: JSON.stringify(body) });
}

async function apiPut<T>(path: string, body: any): Promise<T> {
  return apiRequest<T>(path, { method: 'PUT', body: JSON.stringify(body) });
}

async function apiPatch<T>(path: string, body?: any): Promise<T> {
  return apiRequest<T>(path, {
    method: 'PATCH',
    body: body ? JSON.stringify(body) : undefined,
  });
}

async function apiDelete<T>(path: string): Promise<T> {
  return apiRequest<T>(path, { method: 'DELETE' });
}

/**
 * Predefined, typed API calls used throughout the app.
 */
export const api = {
  // ---------- AUTH / USER ----------
  /**
   * Get the currently authenticated user (from JWT cookie).
   * Backend: GET /api/auth/me
   */
  getCurrentUser: () =>
    apiGet<{
      user: {
        id: number;
        username: string;
        email: string | null;
        firstName: string | null;
        lastName: string | null;
        role: string;
      };
    }>('/api/auth/me'),

  /**
   * Verify the current user's password before allowing sensitive changes.
   * Backend: POST /api/auth/verify-password
   * Body: { password: string }
   */
  verifyPassword: (password: string) =>
    apiPost<{ ok: boolean }>('/api/auth/verify-password', { password }),

  /**
   * Update the current user's profile fields.
   * Backend: PATCH /api/auth/me
   */
  updateCurrentUser: (payload: {
    username?: string;
    email?: string;
    firstName?: string;
    lastName?: string;
  }) =>
    apiPatch<{
      message: string;
      user: {
        id: number;
        username: string;
        email: string | null;
        firstName: string | null;
        lastName: string | null;
        role: string;
      };
    }>('/api/auth/me', payload),

  // ---------- READ ----------
  getResources: () => apiGet<{ resources: any[] }>('/api/resources'),

  getBookings: () => apiGet<{ bookings: any[] }>('/api/bookings'),

  getResourceDetails: (id: number) =>
    apiGet<{ resource: any; unavailability: any[] }>(`/api/resources/${id}`),

  getStatsSummary: () =>
    apiGet<{
      total_users: number;
      total_resources: number;
      total_bookings: number;
      pending_bookings: number;
      approved_bookings: number;
      rejected_bookings: number;
    }>('/api/stats/summary'),

  getBookingsByResource: () =>
    apiGet<{
      resources: {
        resource_id: number;
        resource_title: string;
        booking_count: number;
      }[];
    }>('/api/stats/bookings-by-resource'),

  // ---------- RESOURCES (admin) ----------
  createResource: (payload: {
    title: string;
    category: string;
    tags: string[];
    capacity: number;
    imageUrl?: string;
    location: string;
    description?: string;
    isAvailable: boolean;
  }) => apiPost<{ id: number; message: string }>('/api/resources', payload),

  updateResource: (
    id: number,
    payload: {
      title: string;
      category: string;
      tags: string[];
      capacity: number;
      imageUrl?: string;
      location: string;
      description?: string;
      isAvailable: boolean;
    }
  ) => apiPut<{ message: string; changes: number }>(`/api/resources/${id}`, payload),

  deleteResource: (id: number) =>
    apiDelete<{ message: string; deleted: number }>(`/api/resources/${id}`),

  // NEW: add unavailability for a resource (admin)
  addResourceUnavailability: (
    resourceId: number,
    payload: { date: string; startTime?: string; endTime?: string; reason?: string }
  ) =>
    apiPost<{ message: string; id: number }>(`/api/resources/${resourceId}/unavailability`, {
      date: payload.date,
      start_time: payload.startTime ?? null,
      end_time: payload.endTime ?? null,
      reason: payload.reason ?? '',
    }),

  // NEW: delete a specific unavailability row by id (admin)
  deleteResourceUnavailability: (resourceId: number, unavailId: number) =>
    apiDelete<{ message: string; removed: number }>(
      `/api/resources/${resourceId}/unavailability/${unavailId}`
    ),

  // ---------- BOOKINGS ----------
  createBooking: (payload: { resource_id: number; date: string; time: string; purpose?: string }) =>
    apiPost<{ id: number; message: string }>('/api/bookings', payload),

  updateBooking: (id: number, payload: { date?: string; time?: string; purpose?: string }) =>
    apiPut<{ message: string; changes: number }>(`/api/bookings/${id}`, payload),

  cancelBooking: (id: number) =>
    apiDelete<{ message: string; deleted: number }>(`/api/bookings/${id}`),

  approveBooking: (id: number) => apiPatch<{ message: string }>(`/api/bookings/${id}/approve`),

  rejectBooking: (id: number) => apiPatch<{ message: string }>(`/api/bookings/${id}/reject`),
};

export { API_BASE_URL };
