// src/store/adminSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import adminService from "../services/adminService";

// Fetch all users
export const fetchUsers = createAsyncThunk("admin/fetchUsers", async () => {
  const response = await adminService.getUsers();
  return response.data;
});

// Fetch all NGOs
export const fetchAllNGOs = createAsyncThunk("admin/fetchAllNGOs", async () => {
  const response = await adminService.getNGOs();
  return response.data;
});

// Fetch all donations
export const fetchAllDonations = createAsyncThunk("admin/fetchAllDonations", async () => {
  const response = await adminService.getDonations();
  return response.data;
});

const adminSlice = createSlice({
  name: "admin",
  initialState: {
    users: [],
    ngos: [],
    donations: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.fulfilled, (state, action) => { state.users = action.payload; })
      .addCase(fetchAllNGOs.fulfilled, (state, action) => { state.ngos = action.payload; })
      .addCase(fetchAllDonations.fulfilled, (state, action) => { state.donations = action.payload; });
  },
});

export default adminSlice.reducer;
