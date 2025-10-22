import React from "react";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { enqueueSnackbar } from "notistack";
import CrudTable from "../components/CrudTable";
import { deleteCourseThunk } from "../redux/features/courseSlice";
import { getAllEnrollmentThunk } from "../redux/features/enrollmentSlice";
import AddEnrollmentModal from "../components/AddEnrollment";

const Enrollment = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const enrollments = useSelector((state) => state.enrollments.enrollments);

    const TableHeadRow = [
        "ID",
        "Name",
        "Email",
        "Course Name",
        "Duration",
        "No.Sessions",
    ];
    const obj = [
        "id",
        "student.name",
        "student.email",
        "course.course_name",
        "course.duration",
        "no_of_sessions",
        ["studentId"],
        ["courseId"],
    ];
    const deleteCourse = (id, name) => {
        if (confirm(`Are you sure to delete ${name}`))
            dispatch(deleteCourseThunk(id))
                .unwrap()
                .then((e) => dispatch(getAllEnrollmentThunk()));
    };
    useEffect(() => {
        dispatch(getAllEnrollmentThunk())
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
            title={"Enrollment"}
            TableHeadRow={TableHeadRow}
            deleteRow={deleteCourse}
            List={enrollments}
            ListModal={AddEnrollmentModal}
            obj={obj}
        />
    );
};

export default Enrollment;
