import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import themeReducer from "./slices/themeSlice";
import screeningReducer from "./slices/screeningSlice";
import diabetesReducer from "./slices/diabetesSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    theme: themeReducer,
    screening: screeningReducer,
    diabetes: diabetesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;
