import { Box } from "@mui/material";
import React from "react";
import { Navigate, Outlet } from "react-router";
import SideBar from "./SideBar";

export default function AuthProtector({ children }) {
  //set if the localstorage have token to the redux
  if (localStorage.getItem("userCredential"))
    return (
      <Box
        sx={{
          display: "flex",
          gap: 4,
          justifyContent: "space-between",
        }}
      >
        <SideBar />
        <Box
          sx={{
            flexGrow: 1,
          }}
        >
          <Outlet />
        </Box>
      </Box>
    );
  else return <Navigate to={"/"} />;
}
