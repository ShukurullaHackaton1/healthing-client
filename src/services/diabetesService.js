import api from "./api";

export const diabetesService = {
  createEntry: async (entryData) => {
    const response = await api.post("/diabetes", entryData);
    return response.data;
  },

  getEntries: async (params) => {
    const response = await api.get("/diabetes", { params });
    return response.data;
  },

  getEntryById: async (id) => {
    const response = await api.get(`/diabetes/${id}`);
    return response.data;
  },

  updateEntry: async (id, entryData) => {
    const response = await api.put(`/diabetes/${id}`, entryData);
    return response.data;
  },

  deleteEntry: async (id) => {
    const response = await api.delete(`/diabetes/${id}`);
    return response.data;
  },

  getStatistics: async (days = 30) => {
    const response = await api.get("/diabetes/statistics", {
      params: { days },
    });
    return response.data;
  },

  generateReport: async (startDate, endDate) => {
    const response = await api.get("/diabetes/report", {
      params: { startDate, endDate },
    });
    return response.data;
  },
};
