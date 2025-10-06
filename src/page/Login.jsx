import React from "react";
import AuthForm from "../components/AuthForm";
import { Navigate } from "react-router";

export default function Login() {
  if (localStorage.getItem("userCredential")) {
    return <Navigate to={"/dashboard"} />;
  }
  return <AuthForm />;
}
