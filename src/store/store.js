import { configureStore } from "@reduxjs/toolkit";
import donorReducer from "./donorSlice";
import ngoReducer from "./ngoSlice";
import adminReducer from "./adminSlice";

export const store = configureStore({
  reducer: {
    donor: donorReducer,
    ngo: ngoReducer,
    admin: adminReducer,
  },
});
