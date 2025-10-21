import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import { AxiosFetch } from "../commonAxios";
import { enqueueSnackbar } from "notistack";

export const getAllStudentsThunk = createAsyncThunk(
  "students/getAllStudentsThunk",
  async (_, ThunkAPI) => {
    try {
      const response = await AxiosFetch("get", "students");
      return response.data;
    } catch (e) {
      console.log(e.response.data);
      return ThunkAPI.rejectWithValue(e.response.data);
    }
  },
);
export const addStudentThunk = createAsyncThunk(
  "students/addStudentThunk",
  async ({ method, data, id }, ThunkAPI) => {
    console.log(`students/${id}`);
    try {
      const response = await AxiosFetch(
        method,
        id ? `students/${id}` : "students",
        data,
      );
      return response.data;
    } catch (e) {
      console.log(e);
      return ThunkAPI.rejectWithValue(e.response.data);
    }
  },
);
export const deleteStudentThunk = createAsyncThunk(
  "students/deleteStudentThunk",
  async (id, ThunkAPI) => {
    try {
      const response = await AxiosFetch("delete", `students/${id}`);
      enqueueSnackbar("student Deleted successfully", { variant: "success" });
      return response.data;
    } catch (e) {
      console.log(e.response.data);
      return ThunkAPI.rejectWithValue(e.response.data);
    }
  },
);

const studentsSlice = createSlice({
  name: "students",
  initialState: {
    students: [],
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    //getAllStudents---------------------------------------------------
    builder.addCase(getAllStudentsThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.students = action.payload.data;
    });
    builder.addCase(getAllStudentsThunk.pending, (state, action) => {
      state.loading = true;
    });
    builder.addCase(getAllStudentsThunk.rejected, (state, action) => {
      state.loading = true;
    });

    //AddStudent-------------------------------------------------------
    builder.addCase(addStudentThunk.fulfilled, (state, action) => {
      state.loading = false;
    });
    builder.addCase(addStudentThunk.pending, (state, action) => {
      state.loading = true;
    });
    builder.addCase(addStudentThunk.rejected, (state, action) => {
      state.loading = true;
    });

    //DeleteStudent-------------------------------------------------------
    builder.addCase(deleteStudentThunk.fulfilled, (state, action) => {
      state.loading = false;
    });
    builder.addCase(deleteStudentThunk.pending, (state, action) => {
      state.loading = true;
    });
    builder.addCase(deleteStudentThunk.rejected, (state, action) => {
      state.loading = true;
    });
  },
});

export const studentsReducer = studentsSlice.reducer;
