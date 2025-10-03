import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { screeningService } from "../../services/screeningService";

export const fetchScreenings = createAsyncThunk(
  "screening/fetchScreenings",
  async () => {
    return await screeningService.getScreenings();
  }
);

export const createScreening = createAsyncThunk(
  "screening/create",
  async (screeningData) => {
    return await screeningService.createScreening(screeningData);
  }
);

const screeningSlice = createSlice({
  name: "screening",
  initialState: {
    screenings: [],
    currentScreening: null,
    loading: false,
    error: null,
  },
  reducers: {
    setCurrentScreening: (state, action) => {
      state.currentScreening = action.payload;
    },
    clearCurrentScreening: (state) => {
      state.currentScreening = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchScreenings.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchScreenings.fulfilled, (state, action) => {
        state.loading = false;
        state.screenings = action.payload;
      })
      .addCase(fetchScreenings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(createScreening.fulfilled, (state, action) => {
        state.screenings.unshift(action.payload);
        state.currentScreening = action.payload;
      });
  },
});

export const { setCurrentScreening, clearCurrentScreening } =
  screeningSlice.actions;
export default screeningSlice.reducer;
