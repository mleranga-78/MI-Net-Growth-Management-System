import axios from "axios";

const API_URL =
  "http://127.0.0.1:8000/api/mi-net-growth-levels/";

// Get all growth levels
export const getAllGrowthLevels = () => {
  return axios.get(API_URL);
};

// Get a single growth level
export const getGrowthLevel = (id) => {
  return axios.get(`${API_URL}${id}/`);
};

// Create a growth level
export const createGrowthLevel = (data) => {
  return axios.post(API_URL, data);
};

// Update a growth level
export const updateGrowthLevel = (id, data) => {
  return axios.put(`${API_URL}${id}/`, data);
};

// Partially update a growth level
export const partialUpdateGrowthLevel = (id, data) => {
  return axios.patch(`${API_URL}${id}/`, data);
};

// Delete a growth level
export const deleteGrowthLevel = (id) => {
  return axios.delete(`${API_URL}${id}/`);
};