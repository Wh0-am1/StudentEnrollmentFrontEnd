import { BrowserRouter, Route, Routes } from "react-router";
import Login from "./page/Login";
import Register from "./page/Register";
import Dashbaord from "./page/Dashbaord";
import AuthProtector from "./components/AuthProtector";
import Profile from "./page/Profile";
import Student from "./page/Student";
import NotFound from "./page/NotFound";
import Course from "./page/Course";
import Enrollment from "./page/Enrollment";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route element={<AuthProtector />}>
                    <Route path="/dashboard" element={<Dashbaord />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/students" element={<Student />} />
                    <Route path="/courses" element={<Course />} />
                    <Route path="/enrollment" element={<Enrollment />} />
                </Route>
                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
