import { Container } from "@mui/material";
import { BrowserRouter, Route, Routes } from "react-router";
import Login from "./page/Login";
import Register from "./page/Register";
import Dashbaord from "./page/Dashbaord";
import AuthProtector from "./components/AuthProtector";
import Test from "./page/Test";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<AuthProtector />}>
          <Route path="/dashboard" element={<Dashbaord />} />
          <Route path="/test" element={<Test />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
