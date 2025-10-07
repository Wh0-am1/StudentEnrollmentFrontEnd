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

export default function Profile() {
  const navigate = useNavigate();
  const user = {
    name: "John Doe",
    email: "johndoe@example.com",
    phone: "9876543210",
    gender: "Male",
    bloodGroup: "O+",
    dob: "1998-07-15",
    avatar: "https://i.pravatar.cc/150?img=3",
  };

  return (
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
        <Typography color="error" fontWeight={600}>
          Incompleted
        </Typography>
        <Box sx={{ textAlign: "center", mb: 3 }}>
          <Avatar
            src={user.avatar}
            alt={user.name}
            sx={{ width: 100, height: 100, mx: "auto", mb: 2 }}
          />
          <Typography variant="h6">{user.name}</Typography>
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
          <Grid item xs={6}>
            <Typography variant="subtitle2" color="text.secondary">
              Phone
            </Typography>
            <Typography>{user.phone}</Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography variant="subtitle2" color="text.secondary">
              Gender
            </Typography>
            <Typography>{user.gender}</Typography>
          </Grid>

          <Grid item xs={6}>
            <Typography variant="subtitle2" color="text.secondary">
              Blood Group
            </Typography>
            <Typography>{user.bloodGroup}</Typography>
          </Grid>
          <Grid item xs={6}>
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
            navigate("editProfile");
          }}
        >
          Edit Profile
        </Button>
      </Paper>
    </Box>
  );
}
