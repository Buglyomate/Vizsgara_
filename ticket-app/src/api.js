import axios from "axios";

const BASE = "http://127.0.0.1:8000/api/tickets";

export const createTicket = (service) =>
  axios.post(`${BASE}/create/`, { service }).then(r => r.data);

export const checkTicket = (service) =>
  axios.get(`${BASE}/check/?service=${service}`).then(r => r.data);

export const nextTicket = (service) =>
  axios.post(`${BASE}/next/`, { service }).then(r => r.data);
