import axios from "axios";
const API_BASE = "http://localhost:4000/api";

export const connectCluster = (data) => axios.post(`${API_BASE}/clusters/connect`, data);
export const listIndices = (data) => axios.post(`${API_BASE}/indices/list`, data);
export const listFields = (data) => axios.post(`${API_BASE}/fields/`, data);
export const exportCSV = (data) => axios.post(`${API_BASE}/export/toCSV`, data, { responseType: 'blob' });