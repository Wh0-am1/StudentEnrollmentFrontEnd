import React from "react";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { enqueueSnackbar } from "notistack";
import CrudTable from "../components/CrudTable";
import AddCourseModal from "../components/AddCourseModal";
import {
    deleteCourseThunk,
    getAllCourseThunk,
} from "../redux/features/courseSlice";

const Course = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const courses = useSelector((state) => state.courses.courses);

    const TableHeadRow = ["ID", "Course Name", "Duration"];
    const obj = ["id", "course_name", "duration"];
    const deleteCourse = (id, name) => {
        if (confirm(`Are you sure to delete ${name}`))
            dispatch(deleteCourseThunk(id))
                .unwrap()
                .then((e) => dispatch(getAllCourseThunk()));
    };
    useEffect(() => {
        dispatch(getAllCourseThunk())
            .unwrap()
            .catch((e) => {
                console.log(e);
                if (e.message.startsWith("token")) {
                    enqueueSnackbar(e.message, { variant: "error" });
                    localStorage.removeItem("userCredential");
                    navigate("/");
                }
            });
    }, []);
    return (
        <CrudTable
            title={"Courses"}
            TableHeadRow={TableHeadRow}
            deleteRow={deleteCourse}
            List={courses}
            ListModal={AddCourseModal}
            obj={obj}
        />
    );
};

export default Course;
