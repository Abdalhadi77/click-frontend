import { http } from "./http";

/**
 * Put your backend endpoints here.
 * Replace paths when your DRF routes are ready.
 */

// ---------- AUTH ----------
export const AuthAPI = {
  login: (payload) => http.post("/auth/login/", payload),         // {email/username, password}
  register: (payload) => http.post("/auth/register/", payload),   // provider signup
  refresh: (payload) => http.post("/auth/refresh/", payload),     // {refresh}
  me: () => http.get("/auth/me/"),
};

// ---------- PUBLIC BOOKING ----------
export const PublicAPI = {
  providerPublic: (slug) => http.get(`/public/providers/${slug}/`),
  services: (slug) => http.get(`/public/providers/${slug}/services/`),
  slots: (slug, params) => http.get(`/public/providers/${slug}/slots/`, { params }), 
  createAppointment: (payload) => http.post(`/public/appointments/`, payload),
  confirmAppointment: (uuid, payload) => http.post(`/public/appointments/${uuid}/confirm/`, payload),
  cancelAppointment: (uuid, payload) => http.post(`/public/appointments/${uuid}/cancel/`, payload),
};

// ---------- DASHBOARD (PROVIDER) ----------
export const ProviderAPI = {
  // services
  listServices: () => http.get("/provider/services/"),
  createService: (payload) => http.post("/provider/services/", payload),
  updateService: (id, payload) => http.patch(`/provider/services/${id}/`, payload),
  deleteService: (id) => http.delete(`/provider/services/${id}/`),

  // availability
  listAvailability: () => http.get("/provider/availability/"),
  upsertAvailability: (payload) => http.post("/provider/availability/", payload), // or PUT
  listBreaks: (availabilityId) => http.get(`/provider/availability/${availabilityId}/breaks/`),
  createBreak: (availabilityId, payload) => http.post(`/provider/availability/${availabilityId}/breaks/`, payload),
  deleteBreak: (availabilityId, breakId) => http.delete(`/provider/availability/${availabilityId}/breaks/${breakId}/`),

  // closures
  listClosures: () => http.get("/provider/closures/"),
  createClosure: (payload) => http.post("/provider/closures/", payload),
  deleteClosure: (id) => http.delete(`/provider/closures/${id}/`),

  // appointments
  listAppointments: (params) => http.get("/provider/appointments/", { params }),
  updateAppointmentStatus: (id, payload) => http.patch(`/provider/appointments/${id}/`, payload),

  // blocklist
  listBlocklist: () => http.get("/provider/blocklist/"),
  blockNumber: (payload) => http.post("/provider/blocklist/", payload),
  unblockNumber: (id) => http.patch(`/provider/blocklist/${id}/`, { is_active: false }),

  // subscription
  plans: () => http.get("/plans/"),
  mySubscription: () => http.get("/provider/subscription/"),
  startSubscription: (payload) => http.post("/provider/subscription/start/", payload),
};
