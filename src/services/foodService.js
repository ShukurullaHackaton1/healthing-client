import api from "./api";

export const foodService = {
  uploadFood: async (formData) => {
    const response = await api.post("/food/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  getFoodLogs: async (params) => {
    const response = await api.get("/food", { params });
    return response.data;
  },

  getFoodLogById: async (id) => {
    const response = await api.get(`/food/${id}`);
    return response.data;
  },

  updateFoodLog: async (id, data) => {
    const response = await api.put(`/food/${id}`, data);
    return response.data;
  },

  deleteFoodLog: async (id) => {
    const response = await api.delete(`/food/${id}`);
    return response.data;
  },
};
