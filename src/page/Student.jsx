import React from "react";
import {
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Button,
  Paper,
  TableContainer,
} from "@mui/material";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  deleteStudentThunk,
  getAllStudentsThunk,
} from "../redux/features/studentSlice";
import { useSelector } from "react-redux";
import AddStudentModal from "../components/AddStudentModal";
import { useState } from "react";
import { useNavigate } from "react-router";
import { enqueueSnackbar } from "notistack";

const Student = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const students = useSelector((state) => state.lead.students);
  const [open, setOpen] = useState(false);
  const [update, setUpdate] = useState(false);
  const [init, setInit] = useState(null);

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
    <Container sx={{ py: 5 }}>
      <AddStudentModal open={open} setOpen={setOpen} />
      <AddStudentModal
        open={update}
        setOpen={setUpdate}
        update
        initVal={init}
      />
      <Typography variant="h4" gutterBottom>
        Student List
      </Typography>

      <Button
        variant="contained"
        color="primary"
        sx={{ mb: 2 }}
        onClick={() => setOpen(true)}
      >
        Add Student
      </Button>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Phone</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {students.map((student) => (
              <TableRow key={student.id}>
                <TableCell>{student.id}</TableCell>
                <TableCell>{student.name}</TableCell>
                <TableCell>{student.email}</TableCell>
                <TableCell>{student.phone}</TableCell>
                <TableCell>
                  <Button
                    variant="outlined"
                    color="primary"
                    size="small"
                    sx={{ mr: 1 }}
                    onClick={() => {
                      setUpdate(true);
                      setInit({
                        name: student.name,
                        email: student.email,
                        phone: student.phone,
                        id: student.id,
                      });
                    }}
                  >
                    Update
                  </Button>
                  <Button
                    variant="outlined"
                    color="error"
                    size="small"
                    onClick={() => deleteStudent(student.id, student.name)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default Student;
