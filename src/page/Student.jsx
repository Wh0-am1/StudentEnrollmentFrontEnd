import React from "react";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import {
    deleteStudentThunk,
    getAllStudentsThunk,
} from "../redux/features/studentSlice";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { enqueueSnackbar } from "notistack";
import CrudTable from "../components/CrudTable";
import AddStudentModal from "../components/AddStudentModal";

const Student = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const students = useSelector((state) => state.lead.students);

    const TableHead = ["ID", "Name", "Email", "Phone"];
    const obj = ["id", "name", "email", "phone"];
    const deleteStudent = (id, name) => {
        if (confirm(`Are you sure to delete ${name}`))
            dispatch(deleteStudentThunk(id))
                .unwrap()
                .then((e) => dispatch(getAllStudentsThunk()));
    };
    useEffect(() => {
        dispatch(getAllStudentsThunk())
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
            title={"Student"}
            TableHeadRow={TableHead}
            deleteRow={deleteStudent}
            List={students}
            ListModal={AddStudentModal}
            obj={obj}
        />
    );
};

export default Student;
