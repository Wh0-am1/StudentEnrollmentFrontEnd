import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import { AxiosFetch } from "../commonAxios";
import { enqueueSnackbar } from "notistack";

export const getAllCourseThunk = createAsyncThunk(
    "course/getAllCourseThunk",
    async (_, ThunkAPI) => {
        try {
            const response = await AxiosFetch("get", "courses");
            return response.data;
        } catch (e) {
            console.log(e.response.data);
            return ThunkAPI.rejectWithValue(e.response.data);
        }
    },
);
export const addCourseThunk = createAsyncThunk(
    "course/addCourseThunk",
    async ({ method, data, id }, ThunkAPI) => {
        try {
            const response = await AxiosFetch(
                method,
                id ? `courses/${id}` : "courses",
                data,
            );
            return response.data;
        } catch (e) {
            console.log(e);
            return ThunkAPI.rejectWithValue(e.response.data);
        }
    },
);
export const deleteCourseThunk = createAsyncThunk(
    "courses/deleteCourseThunk",
    async (id, ThunkAPI) => {
        try {
            const response = await AxiosFetch("delete", `courses/${id}`);
            enqueueSnackbar("coures Deleted successfully", { variant: "success" });
            return response.data;
        } catch (e) {
            console.log(e.response.data);
            return ThunkAPI.rejectWithValue(e.response.data);
        }
    },
);

const coursesSlice = createSlice({
    name: "course",
    initialState: {
        courses: [],
        loading: false,
    },
    reducers: {},
    extraReducers: (builder) => {
        //getAllCourse---------------------------------------------------
        builder.addCase(getAllCourseThunk.fulfilled, (state, action) => {
            state.loading = false;
            state.courses = action.payload.data;
        });
        builder.addCase(getAllCourseThunk.pending, (state, action) => {
            state.loading = true;
        });
        builder.addCase(getAllCourseThunk.rejected, (state, action) => {
            state.loading = true;
        });

        //AddCourse-------------------------------------------------------
        builder.addCase(addCourseThunk.fulfilled, (state, action) => {
            state.loading = false;
        });
        builder.addCase(addCourseThunk.pending, (state, action) => {
            state.loading = true;
        });
        builder.addCase(addCourseThunk.rejected, (state, action) => {
            state.loading = true;
        });

        //DeleteCourse-------------------------------------------------------
        builder.addCase(deleteCourseThunk.fulfilled, (state, action) => {
            state.loading = false;
        });
        builder.addCase(deleteCourseThunk.pending, (state, action) => {
            state.loading = true;
        });
        builder.addCase(deleteCourseThunk.rejected, (state, action) => {
            state.loading = true;
        });
    },
});

export const courseReducer = coursesSlice.reducer;
