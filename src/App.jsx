import { BrowserRouter, Route, Routes } from "react-router";
import Login from "./page/Login";
import Register from "./page/Register";
import Dashbaord from "./page/Dashbaord";
import AuthProtector from "./components/AuthProtector";
import Profile from "./page/Profile";
import EditProfile from "./page/EditProfile";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<AuthProtector />}>
          <Route path="/dashboard" element={<Dashbaord />} />
          <Route path="/profile">
            <Route index element={<Profile />} />
            <Route path="editProfile" element={<EditProfile />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
