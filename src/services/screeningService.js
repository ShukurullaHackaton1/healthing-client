import api from "./api";

export const screeningService = {
  createScreening: async (screeningData) => {
    const response = await api.post("/screening", screeningData);
    return response.data;
  },

  getScreenings: async () => {
    const response = await api.get("/screening");
    return response.data;
  },

  getScreeningById: async (id) => {
    const response = await api.get(`/screening/${id}`);
    return response.data;
  },

  getScreeningsByType: async (type) => {
    const response = await api.get(`/screening/type/${type}`);
    return response.data;
  },
};
