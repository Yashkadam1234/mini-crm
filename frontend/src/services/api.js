import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// ➕ Add lead
export const createLead = (data) => API.post("/leads", data);

// 📄 Get leads (with filters)
export const getLeads = (params) => API.get("/leads", { params });

// ✏️ Update status
export const updateLead = (id, data) =>
  API.put(`/leads/${id}`, data);

// ❌ Delete lead
export const deleteLead = (id) =>
  API.delete(`/leads/${id}`);