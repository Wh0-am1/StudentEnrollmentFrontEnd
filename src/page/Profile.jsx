import React from "react";
import {
    Box,
    Avatar,
    Typography,
    Paper,
    Button,
    Divider,
    Grid,
} from "@mui/material";
import { useNavigate } from "react-router";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { getUserThunk } from "../redux/features/authSlice";
import { enqueueSnackbar } from "notistack";
import { useDispatch } from "react-redux";
import { useState } from "react";
import EditProfile from "./EditProfile";

export default function Profile() {
    const dispatch = useDispatch();
    const [editProfile, setEditProfile] = useState(false);
    const user = useSelector((state) => state.auth);
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(getUserThunk())
            .unwrap()
            .then()
            .catch((e) => {
                if (e.message.startsWith("token")) {
                    enqueueSnackbar(e.message, { variant: "error" });
                    localStorage.removeItem("userCredential");
                    navigate("/");
                }
            });
    }, [editProfile]);

    return !editProfile ? (
        <Box
            sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: "100vh",
            }}
        >
            <Paper
                elevation={3}
                sx={{
                    p: 4,
                    borderRadius: 3,
                    maxWidth: 500,
                    width: "100%",
                }}
            >
                {!user.complete && (
                    <Typography color="error" fontWeight={600}>
                        Incompleted
                    </Typography>
                )}{" "}
                <Box sx={{ textAlign: "center", mb: 3 }}>
                    <Avatar
                        src={`http://localhost:3001/uploads/${user.id}_profile.jpg`}
                        sx={{ width: 100, height: 100, mx: "auto", mb: 2 }}
                    />
                    <Typography variant="h6">{user.userName}</Typography>
                    <Typography variant="body2" color="text.secondary">
                        {user.email}
                    </Typography>
                </Box>
                <Divider sx={{ mb: 3 }} />
                <Grid
                    container
                    spacing={2}
                    sx={{
                        justifyContent: "center",
                    }}
                >
                    <Grid>
                        <Typography variant="subtitle2" color="text.secondary">
                            Phone
                        </Typography>
                        <Typography>{user.ph}</Typography>
                    </Grid>
                    <Grid>
                        <Typography variant="subtitle2" color="text.secondary">
                            Gender
                        </Typography>
                        <Typography>{user.gender}</Typography>
                    </Grid>

                    <Grid>
                        <Typography variant="subtitle2" color="text.secondary">
                            Blood Group
                        </Typography>
                        <Typography>{user.bloodGp}</Typography>
                    </Grid>
                    <Grid>
                        <Typography variant="subtitle2" color="text.secondary">
                            Date of Birth
                        </Typography>
                        <Typography>{user.dob}</Typography>
                    </Grid>
                </Grid>
                <Divider sx={{ my: 3 }} />
                <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    onClick={() => {
                        setEditProfile(true);
                    }}
                >
                    Edit Profile
                </Button>
            </Paper>
        </Box>
    ) : (
        <EditProfile setEditProfile={setEditProfile} user={user} />
    );
}
