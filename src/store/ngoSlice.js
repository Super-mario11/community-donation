// src/store/ngoSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import ngoService from "../services/ngoService";

// Fetch donation requests for NGO
export const fetchNGORequests = createAsyncThunk(
  "ngo/fetchRequests",
  async () => {
    const response = await ngoService.getRequests();
    return response.data;
  }
);

// Fetch NGO wishlist
export const fetchNGOWishlist = createAsyncThunk(
  "ngo/fetchWishlist",
  async () => {
    const response = await ngoService.getWishlist();
    return response.data;
  }
);

const ngoSlice = createSlice({
  name: "ngo",
  initialState: {
    requests: [],
    wishlist: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Requests
      .addCase(fetchNGORequests.pending, (state) => { state.status = "loading"; })
      .addCase(fetchNGORequests.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.requests = action.payload;
      })
      .addCase(fetchNGORequests.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      // Wishlist
      .addCase(fetchNGOWishlist.fulfilled, (state, action) => {
        state.wishlist = action.payload;
      });
  },
});

export default ngoSlice.reducer;
