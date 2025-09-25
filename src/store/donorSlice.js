// src/store/donorSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import donorService from "../services/donorService";

// Fetch NGOs for donors to browse
export const fetchNGOs = createAsyncThunk("donor/fetchNGOs", async () => {
  const response = await donorService.getNGOs();
  return response.data;
});

// Submit a new donation
export const addDonation = createAsyncThunk(
  "donor/addDonation",
  async (donation) => {
    const response = await donorService.createDonation(donation);
    return response.data;
  }
);

const donorSlice = createSlice({
  name: "donor",
  initialState: {
    ngos: [],
    donations: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch NGOs
      .addCase(fetchNGOs.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchNGOs.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.ngos = action.payload;
      })
      .addCase(fetchNGOs.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })

      // Add donation
      .addCase(addDonation.fulfilled, (state, action) => {
        state.donations.push(action.payload);
      });
  },
});

export default donorSlice.reducer;
