import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { diabetesService } from "../../services/diabetesService";

export const fetchEntries = createAsyncThunk(
  "diabetes/fetchEntries",
  async (params) => {
    return await diabetesService.getEntries(params);
  }
);

export const createEntry = createAsyncThunk(
  "diabetes/create",
  async (entryData) => {
    return await diabetesService.createEntry(entryData);
  }
);

export const updateEntry = createAsyncThunk(
  "diabetes/update",
  async ({ id, data }) => {
    return await diabetesService.updateEntry(id, data);
  }
);

export const deleteEntry = createAsyncThunk("diabetes/delete", async (id) => {
  await diabetesService.deleteEntry(id);
  return id;
});

export const fetchStatistics = createAsyncThunk(
  "diabetes/fetchStatistics",
  async (days) => {
    return await diabetesService.getStatistics(days);
  }
);

const diabetesSlice = createSlice({
  name: "diabetes",
  initialState: {
    entries: [],
    statistics: null,
    currentEntry: null,
    loading: false,
    error: null,
  },
  reducers: {
    setCurrentEntry: (state, action) => {
      state.currentEntry = action.payload;
    },
    clearCurrentEntry: (state) => {
      state.currentEntry = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEntries.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchEntries.fulfilled, (state, action) => {
        state.loading = false;
        state.entries = action.payload;
      })
      .addCase(fetchEntries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(createEntry.fulfilled, (state, action) => {
        state.entries.unshift(action.payload);
      })
      .addCase(updateEntry.fulfilled, (state, action) => {
        const index = state.entries.findIndex(
          (e) => e._id === action.payload._id
        );
        if (index !== -1) {
          state.entries[index] = action.payload;
        }
      })
      .addCase(deleteEntry.fulfilled, (state, action) => {
        state.entries = state.entries.filter((e) => e._id !== action.payload);
      })
      .addCase(fetchStatistics.fulfilled, (state, action) => {
        state.statistics = action.payload;
      });
  },
});

export const { setCurrentEntry, clearCurrentEntry } = diabetesSlice.actions;
export default diabetesSlice.reducer;
