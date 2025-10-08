import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const bloodGroupThunk = createAsyncThunk(
  "bloodGroups/bloodGroupThunk",
  async (_, ThunkAPI) => {
    try {
      const response = await axios.get(
        "http://localhost:3001/api/getAllGroups",
      );
      return response.data;
    } catch (e) {
      // console.log(e);
      return ThunkAPI.rejectWithValue();
    }
  },
);

const bloodGroupSlice = createSlice({
  name: "bloodGroups",
  initialState: {
    bloodGroups: [],
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(bloodGroupThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.bloodGroups = action.payload.data;
    });
    builder.addCase(bloodGroupThunk.pending, (state, action) => {
      state.loading = true;
    });
    builder.addCase(bloodGroupThunk.rejected, (state, action) => {
      state.loading = true;
    });
  },
});

export const bloodGroupReducer = bloodGroupSlice.reducer;
