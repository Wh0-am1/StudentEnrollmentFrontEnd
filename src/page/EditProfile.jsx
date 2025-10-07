import React from "react";
import {
  Box,
  Avatar,
  Typography,
  Paper,
  Button,
  Grid,
  TextField,
  MenuItem,
  CircularProgress,
  Skeleton,
} from "@mui/material";
import { Field, Form, Formik } from "formik";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { bloodGroupThunk } from "../redux/features/bloodGroupsSlice";
import { useSelector } from "react-redux";

export default function EditProfile() {
  const dispatch = useDispatch();
  const { loading, bloodGroups } = useSelector((state) => state.bloodGroups);

  useEffect(() => {
    dispatch(bloodGroupThunk());
  }, []);
  const genders = [
    { op: "Male", ch: "M" },
    { op: "Female", ch: "F" },
    { op: "Other", ch: "O" },
  ];

  const handleSubmit = (user) => {
    console.log("Updated User:", user);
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
        <Box sx={{ textAlign: "center", mb: 3 }}>
          <Avatar
            src={"https://i.pravatar.cc/150?img=3"}
            sx={{ width: 100, height: 100, mx: "auto", mb: 2 }}
          />
          <Typography variant="h6">Edit Profile</Typography>
        </Box>
        <Formik
          initialValues={{
            name: "John Doe",
            email: "johndoe@example.com",
            phone: "+91 9876543210",
            gender: "M",
            bloodGroup: 7,
            dob: "1998-07-15",
            avatar: "https://i.pravatar.cc/150?img=3",
          }}
          onSubmit={handleSubmit}
        >
          <Form>
            <Grid
              container
              spacing={2}
              sx={{
                justifyContent: { sm: "center", md: "left" },
              }}
            >
              <Grid size={{ xs: 12 }}>
                <Field as={TextField} fullWidth label="Name" name="name" />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Field as={TextField} fullWidth label="Email" name="email" />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Field as={TextField} fullWidth label="Phone" name="phone" />
              </Grid>

              <Grid size={{ xs: 6 }}>
                <Field
                  as={TextField}
                  select
                  fullWidth
                  label="Gender"
                  name="gender"
                >
                  {genders.map(({ op, ch }) => (
                    <MenuItem key={ch} value={ch}>
                      {op}
                    </MenuItem>
                  ))}
                </Field>
              </Grid>
              <Grid size={{ xs: 6 }}>
                {bloodGroups.length ? (
                  <Field
                    as={TextField}
                    select
                    fullWidth
                    label="Blood Group"
                    name="bloodGroup"
                  >
                    {bloodGroups.map(({ name, id }) => (
                      <MenuItem key={id} value={id}>
                        {name}
                      </MenuItem>
                    ))}
                  </Field>
                ) : (
                  <Skeleton
                    sx={{ bgcolor: "gray.300" }}
                    variant="rectangular"
                    fullWidth
                    height={55}
                  />
                )}
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Field
                  as={TextField}
                  fullWidth
                  type="date"
                  label="Date of Birth"
                  name="dob"
                />
              </Grid>
            </Grid>

            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 3 }}
            >
              Save Changes
            </Button>
          </Form>
        </Formik>
      </Paper>
    </Box>
  );
}
