import { configureStore } from "@reduxjs/toolkit";
import { authReducer } from "./features/authSlice";
import { bloodGroupReducer } from "./features/bloodGroupsSlice";
import { studentsReducer } from "./features/studentSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    bloodGroups: bloodGroupReducer,
    lead: studentsReducer,
  },
});
