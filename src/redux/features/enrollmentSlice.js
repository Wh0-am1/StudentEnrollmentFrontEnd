import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import { AxiosFetch } from "../commonAxios";
import { enqueueSnackbar } from "notistack";

export const getAllEnrollmentThunk = createAsyncThunk(
    "enrollments/getAllEnrollmentThunk",
    async (_, ThunkAPI) => {
        try {
            const response = await AxiosFetch("get", "enrollments");
            return response.data;
        } catch (e) {
            console.log(e.response.data);
            return ThunkAPI.rejectWithValue(e.response.data);
        }
    },
);
export const addEnrollmentThunk = createAsyncThunk(
    "enrollments/addEnrollmentThunk",
    async ({ method, data, id }, ThunkAPI) => {
        try {
            const response = await AxiosFetch(
                method,
                id ? `enrollments/${id}` : "enrollments",
                data,
            );
            return response.data;
        } catch (e) {
            console.log(e);
            return ThunkAPI.rejectWithValue(e.response.data);
        }
    },
);
export const deleteEnrollmentThunk = createAsyncThunk(
    "enrollments/deleteEnrollmentThunk",
    async (id, ThunkAPI) => {
        try {
            const response = await AxiosFetch("delete", `enrollments/${id}`);
            enqueueSnackbar("coures Deleted successfully", { variant: "success" });
            return response.data;
        } catch (e) {
            console.log(e.response.data);
            return ThunkAPI.rejectWithValue(e.response.data);
        }
    },
);

const enrollmentsSlice = createSlice({
    name: "enrollments",
    initialState: {
        enrollments: [],
        loading: false,
    },
    reducers: {},
    extraReducers: (builder) => {
        //getAllEnrollment---------------------------------------------------
        builder.addCase(getAllEnrollmentThunk.fulfilled, (state, action) => {
            state.loading = false;
            state.enrollments = action.payload.data;
        });
        builder.addCase(getAllEnrollmentThunk.pending, (state, action) => {
            state.loading = true;
        });
        builder.addCase(getAllEnrollmentThunk.rejected, (state, action) => {
            state.loading = true;
        });

        //AddEnrollment-------------------------------------------------------
        builder.addCase(addEnrollmentThunk.fulfilled, (state, action) => {
            state.loading = false;
        });
        builder.addCase(addEnrollmentThunk.pending, (state, action) => {
            state.loading = true;
        });
        builder.addCase(addEnrollmentThunk.rejected, (state, action) => {
            state.loading = true;
        });

        //DeleteEnrollment-------------------------------------------------------
        builder.addCase(deleteEnrollmentThunk.fulfilled, (state, action) => {
            state.loading = false;
        });
        builder.addCase(deleteEnrollmentThunk.pending, (state, action) => {
            state.loading = true;
        });
        builder.addCase(deleteEnrollmentThunk.rejected, (state, action) => {
            state.loading = true;
        });
    },
});

export const enrollmentReducer = enrollmentsSlice.reducer;
