import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import { authorization } from "../authToken";
import axios from "axios";
import { enqueueSnackbar } from "notistack";

export const authThunk = createAsyncThunk(
  "auth/authThunk",
  async ({ body, path }, ThunkAPI) => {
    try {
      const response = await axios.post(
        `http://localhost:3001/api/auth${path}`,
        body,
      );
      enqueueSnackbar(response.data.message, {
        variant: "success",
      });
      return response.data;
    } catch (e) {
      return ThunkAPI.rejectWithValue(e.response);
    }
  },
);
export const updateUserThunk = createAsyncThunk(
  "auth/updateUser",
  async (data, ThunkAPI) => {
    console.log(data);
    try {
      const response = await axios.put(
        "http://localhost:3001/api/user/updateUserData",
        {
          userName: data.name,
          bloodGpId: data.bloodGroup,
          dob: data.dob,
          email: data.email,
          gender: data.gender,
          ph: data.phone,
        },
        {
          headers: authorization,
        },
      );
      return response.data;
    } catch (e) {
      console.log(e);
      return ThunkAPI.rejectWithValue(e.response);
    }
  },
);
export const getUserThunk = createAsyncThunk(
  "auth/getUser",
  async (_, ThunkAPI) => {
    try {
      const response = await axios.get(
        "http://localhost:3001/api/user/getAllData",
        {
          headers: authorization,
        },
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
    gender: "",
    ph: null,
    email: "",
    dob: "",
    bloodGpId: null,
    loading: false,
    complete: false,
    error: null,
    bloodGp: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(authThunk.fulfilled, (state, action) => {
      const data = action?.payload?.data;
      if (data) {
        state.userName = data.userName;
        state.error = null;
        localStorage.setItem("userCredential", data.token);
      }
      state.loading = false;
    });
    builder.addCase(authThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload.data.message;
    });
    builder.addCase(getUserThunk.pending, (state, action) => {
      state.loading = true;
    });
    builder.addCase(getUserThunk.fulfilled, (state, action) => {
      const data = action?.payload?.data;
      state.ph = data.ph;
      state.dob = data.dob.split("T")[0];

      state.gender = data.gender;
      state.userName = data.userName;
      state.bloodGpId = data.bloodGpId;
      state.email = data.email;
      state.bloodGp = data["blood_gp.name"];
      state.complete = data.complete;

      state.loading = false;
    });
    builder.addCase(getUserThunk.rejected, (state, action) => {
      state.loading = false;
    });
    builder.addCase(updateUserThunk.pending, (state, action) => {
      state.loading = true;
    });
    builder.addCase(updateUserThunk.fulfilled, (state, action) => {
      const data = action?.payload?.data;
      console.log(data);

      state.loading = false;
    });
    builder.addCase(updateUserThunk.rejected, (state, action) => {
      state.loading = false;
    });
  },
});

export const authReducer = authSlice.reducer;
