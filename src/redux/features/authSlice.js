import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import { AxiosFetch } from "../commonAxios";
import { enqueueSnackbar } from "notistack";

export const authThunk = createAsyncThunk(
    "auth/authThunk",
    async ({ body, path }, ThunkAPI) => {
        try {
            const response = await AxiosFetch("post", `auth${path}`, body);
            enqueueSnackbar(response.data.message, {
                variant: "success",
            });
            return response.data;
        } catch (e) {
            return ThunkAPI.rejectWithValue(e.response.data);
        }
    },
);
export const updateUserThunk = createAsyncThunk(
    "auth/updateUser",
    async (data, ThunkAPI) => {
        const body = {
            userName: data.name,
            bloodGpId: data.bloodGroup,
            dob: data.dob,
            email: data.email,
            gender: data.gender,
            ph: data.phone,
        };
        try {
            const response = await AxiosFetch("put", "user/updateUserData", body);
            return response.data;
        } catch (e) {
            return ThunkAPI.rejectWithValue(e.response);
        }
    },
);
export const getUserThunk = createAsyncThunk(
    "auth/getUser",
    async (_, ThunkAPI) => {
        try {
            const response = await AxiosFetch("get", "user/getAllData");

            return response.data;
        } catch (e) {
            console.log();
            // if (e.response?.data?.message.startsWith("token")) {
            //     enqueueSnackbar("token expired", { variant: "error" });
            // }

            return ThunkAPI.rejectWithValue(e.response.data);
        }
    },
);

const authSlice = createSlice({
    name: "auth",
    initialState: {
        id: null,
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
                if (data.token) localStorage.setItem("userCredential", data.token);
            }
            state.loading = false;
        });
        builder.addCase(authThunk.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload.message;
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
            state.id = data.id;

            state.loading = false;
        });
        builder.addCase(getUserThunk.rejected, (state, action) => {
            state.loading = false;
        });
        builder.addCase(updateUserThunk.pending, (state, action) => {
            state.loading = true;
        });
        builder.addCase(updateUserThunk.fulfilled, (state, action) => {
            state.loading = false;
        });
        builder.addCase(updateUserThunk.rejected, (state, action) => {
            state.loading = false;
        });
    },
});

export const authReducer = authSlice.reducer;
