import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const authThunk = createAsyncThunk(
  "auth/authThunk",
  async ({ body, path }, ThunkAPI) => {
    try {
      const response = await axios.post(
        `http://localhost:3001/api/auth${path}`,
        body,
      );
      return response.data;
    } catch (e) {
      return ThunkAPI.rejectWithValue(e.response);
    }
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    userName: "",
    token: "",
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(authThunk.fulfilled, (state, action) => {
      const data = action?.payload?.data;
      if (data) {
        console.log(data);
        state.userName = data.userName;
        state.token = data.token;
        state.error = null;
        localStorage.setItem("userCredential", data.token);
      }
      state.loading = false;
    });
    builder.addCase(authThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload.data.message;
    });
  },
});

export const authReducer = authSlice.reducer;
