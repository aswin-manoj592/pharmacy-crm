import axios from "axios";

const API_URL = "http://localhost:3000/medicines";

export const getMedicines = () => axios.get(API_URL);

export const addMedicine = (data) =>
  axios.post(API_URL, data, {
    headers: { "Content-Type": "application/json" },
  });

export const updateMedicine = (id, data) =>
  axios.put(`${API_URL}/${id}`, data, {
    headers: { "Content-Type": "application/json" },
  });

export const deleteMedicine = (id) =>
  axios.delete(`${API_URL}/${id}`);
