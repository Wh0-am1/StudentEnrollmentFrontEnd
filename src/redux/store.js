import { configureStore } from "@reduxjs/toolkit";
import { authReducer } from "./features/authSlice";
import { bloodGroupReducer } from "./features/bloodGroupsSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    bloodGroups: bloodGroupReducer,
  },
});
