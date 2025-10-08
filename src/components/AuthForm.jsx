import {
  Box,
  Button,
  FormHelperText,
  Paper,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Field, Form, Formik } from "formik";
import React from "react";
import * as yup from "yup";
import { authThunk } from "../redux/features/authSlice";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router";

export default function AuthForm({ Type }) {
  const error = useSelector((state) => state.auth.error);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const validationSchema =
    Type == "reg"
      ? yup.object({
          userName: yup
            .string()
            .required("userName is required")
            .min(2, "userName atleas need 2 charecter"),
          email: yup
            .string()
            .required("email is required")
            .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "give a valid email"),
          password: yup
            .string()
            .required("password is required")
            .min(6, "password atleast need 6 charecter"),
        })
      : yup.object({
          email: yup
            .string()
            .required("email is required")
            .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "give a valid email"),
          password: yup
            .string()
            .required("password is required")
            .min(6, "password atleast need 6 charecter"),
        });

  const SubmitHandler = (body) => {
    dispatch(authThunk({ body, path: Type == "reg" ? "/register" : "/login" }))
      .unwrap()
      .then(() => {
        if (Type == "reg") navigate("/");
        else navigate("/dashboard");
      })
      .catch(() => console.log("error occured"));
  };
  return (
    <Box
      display={"flex"}
      justifyContent={"center"}
      alignItems={"center"}
      height={"100vh"}
    >
      <Paper
        elevation={3}
        sx={{
          borderRadius: 2,
          width: "500px",
          maxWidth: "100%",
        }}
      >
        <Typography variant="h4" textAlign={"center"} fontWeight={700} p={2}>
          Sign Up
        </Typography>
        <FormHelperText
          error={error}
          sx={{
            textAlign: "center",
            fontSize: "1rem",
          }}
        >
          {error}
        </FormHelperText>
        <Formik
          initialValues={{
            userName: "",
            email: "",
            password: "",
          }}
          onSubmit={SubmitHandler}
          validationSchema={validationSchema}
        >
          {({ errors, touched }) => (
            <Form>
              <Stack
                gap={1}
                sx={{
                  padding: 3,
                }}
              >
                {Type === "reg" && (
                  <Field
                    as={TextField}
                    name="userName"
                    label={"User Name"}
                    error={touched.userName && errors.userName}
                    helperText={touched.userName ? errors.userName : null}
                  />
                )}{" "}
                <Field
                  as={TextField}
                  name="email"
                  label={"Email"}
                  error={touched.email && errors.email}
                  helperText={touched.email ? errors.email : null}
                />
                <Field
                  as={TextField}
                  name="password"
                  label={"password"}
                  error={touched.password && errors.password}
                  helperText={touched.password ? errors.password : null}
                />
                {Type == "reg" ? (
                  <Typography>
                    Alread have an account ? <Link to="/"> login</Link>
                  </Typography>
                ) : (
                  <Typography>
                    Create new account <Link to="/register">here</Link>
                  </Typography>
                )}{" "}
                <Button variant="contained" type="submit">
                  Submit
                </Button>
              </Stack>
            </Form>
          )}
        </Formik>
      </Paper>
    </Box>
  );
}
