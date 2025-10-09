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
import { updateUserThunk } from "../redux/features/authSlice";
import * as yup from "yup";
import { enqueueSnackbar } from "notistack";
import { useState } from "react";
import { fileUpload } from "../redux/uploadFilie";

export default function EditProfile({ setEditProfile, user }) {
  const dispatch = useDispatch();
  const { loading, bloodGroups } = useSelector((state) => state.bloodGroups);
  const [dp, setDp] = useState(null);
  const [img, setImge] = useState("");

  const ChagneProfile = (e) => {
    const files = e.target.files;
    setImge(URL.createObjectURL(files[0]));
    setDp(files);
  };

  const validationSchema = yup.object({
    name: yup
      .string()
      .required("name is require")
      .min(2, "length must be greater than 2"),
    email: yup
      .string()
      .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "give a valid email")
      .required("email is required"),
    phone: yup.number("phone must be number").required("phone is required"),
    gender: yup.string().required("gender is required"),
    bloodGroup: yup.number().required("bloodGroup is required"),
    dob: yup.string().required("Date of birth is required"),
  });

  useEffect(() => {
    dispatch(bloodGroupThunk());
  }, []);
  const genders = [
    { op: "Male", ch: "M" },
    { op: "Female", ch: "F" },
    { op: "Other", ch: "O" },
  ];

  const handleSubmit = (user) => {
    fileUpload(dp);
    dispatch(updateUserThunk(user))
      .unwrap()
      .then((e) => {
        enqueueSnackbar("updation successfully", {
          variant: "success",
        });
        setImge("");
        setEditProfile(false);
      });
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
      {loading && <CircularProgress />}{" "}
      {user.userName && (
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
            <input
              type="file"
              accept=".jpg,.jpeg,.png"
              id="profile-upload"
              style={{
                display: "none",
              }}
              onChange={ChagneProfile}
            />
            <label htmlFor="profile-upload">
              <Avatar
                src={
                  img
                    ? img
                    : `http://localhost:3001/uploads/${user.id}_profile.jpg`
                }
                sx={{ width: 100, height: 100, mx: "auto", mb: 2 }}
              />
            </label>
            <Typography variant="h6">Edit Profile</Typography>
          </Box>
          <Formik
            initialValues={{
              name: user.userName,
              email: user.email,
              phone: user.ph,
              gender: user.gender,
              bloodGroup: user.bloodGpId,
              dob: user.dob,
            }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ errors, touched }) => (
              <Form>
                <Grid
                  container
                  spacing={2}
                  sx={{
                    justifyContent: { sm: "center", md: "left" },
                  }}
                >
                  <Grid size={{ xs: 12 }}>
                    <Field
                      as={TextField}
                      fullWidth
                      label="Name"
                      name="name"
                      helperText={touched.name && errors.name}
                      error={touched.name && errors.name}
                    />
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    <Field
                      as={TextField}
                      fullWidth
                      label="Email"
                      name="email"
                      helperText={touched.email && errors.email}
                      error={touched.email && errors.email}
                    />
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    <Field
                      as={TextField}
                      fullWidth
                      label="Phone"
                      name="phone"
                      helperText={touched.phone && errors.phone}
                      error={touched.phone && errors.phone}
                    />
                  </Grid>

                  <Grid size={{ xs: 6 }}>
                    <Field
                      as={TextField}
                      select
                      fullWidth
                      label="Gender"
                      name="gender"
                      helperText={touched.gender && errors.gender}
                      error={touched.gender && errors.gender}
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
                        helperText={touched.bloodGroup && errors.bloodGroup}
                        error={touched.bloodGroup && errors.bloodGroup}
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
                      helperText={touched.dob && errors.dob}
                      error={touched.dob && errors.dob}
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
            )}
          </Formik>
        </Paper>
      )}{" "}
    </Box>
  );
}
