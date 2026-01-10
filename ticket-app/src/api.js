import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
});

// Login
export const login = (username, password) =>
  api.post("login/", { username, password }).then((r) => r.data);

// Token beállítása
export const setAuthToken = (token) => {
  api.defaults.headers.common["Authorization"] = `Token ${token}`;
};

// Ticket műveletek
export const createTicket = (service) =>
  api.post("tickets/create/", { service }).then((r) => r.data);

export const checkTicket = (service) =>
  api.get(`tickets/check/?service=${service}`).then((r) => r.data);

export const nextTicket = (service) =>
  api.post("tickets/next/", { service }).then((r) => r.data);

export const getTickets = () =>
  api.get("tickets/").then((r) => r.data);

export const deleteTicket = (id) =>
  api.delete(`tickets/${id}/`).then((r) => r.data);

export const updateTicket = (id, status) =>
  api.patch(`tickets/${id}/update/`, { status }).then(r => r.data);

export const updateTicketStatus = (id, status) =>
  api.post(`tickets/${id}/status/`, { status }).then(r => r.data);



export default api;
