import apiClient from "./client";

export async function fetchEvents() {
  const response = await apiClient.get("/events");
  return response.data.data;
}

export async function fetchEventById(id) {
  const response = await apiClient.get(`/events/${id}`);
  return response.data.data;
}

export async function createEvent(payload) {
  const response = await apiClient.post("/events", payload);
  return response.data.data;
}

export async function updateEvent(id, payload) {
  const response = await apiClient.put(`/events/${id}`, payload);
  return response.data.data;
}

export async function deleteEvent(id) {
  const response = await apiClient.delete(`/events/${id}`);
  return response.data;
}

export async function fetchParticipants(eventId) {
  const response = await apiClient.get(`/events/${eventId}/participants`);
  return response.data.data;
}

export async function registerParticipant(eventId, payload) {
  const response = await apiClient.post(`/events/${eventId}/register`, payload);
  return response.data;
}
