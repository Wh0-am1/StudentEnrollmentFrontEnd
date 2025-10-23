import React from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    Autocomplete,
} from "@mui/material";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { enqueueSnackbar } from "notistack";
import { getAllCourseThunk } from "../redux/features/courseSlice";
import { getAllStudentsThunk } from "../redux/features/studentSlice";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import {
    addEnrollmentThunk,
    getAllEnrollmentThunk,
} from "../redux/features/enrollmentSlice";

// Validation schema with Yup
const CourseSchema = Yup.object().shape({
    studentId: Yup.number().required("Student is Required"),
    courseId: Yup.number().required("Courses Is Required"),
    no_of_sessions: Yup.number()
        .min(1, "must be greater than 0")
        .required("No.Session is Required"),
});

const AddEnrollmentModal = ({ open = true, setOpen, update, initVal }) => {
    const dispatch = useDispatch();
    const title = update ? "Update Enrollment" : "Add New Enrollment";
    const students = useSelector((state) => state.lead.students);
    const courses = useSelector((state) => state.courses.courses);
    const onClose = () => {
        setOpen(false);
    };
    useEffect(() => {
        dispatch(getAllCourseThunk());
        dispatch(getAllStudentsThunk());
    }, []);

    return (
        <Dialog
            open={open}
            onClose={onClose}
            slotProps={{
                paper: {
                    sx: {
                        borderRadius: 5,
                    },
                },
            }}
        >
            <DialogTitle>{title}</DialogTitle>
            <Formik
                initialValues={
                    update
                        ? initVal
                        : {
                            studentId: "",
                            no_of_sessions: "",
                            courseId: "",
                        }
                }
                validationSchema={CourseSchema}
                onSubmit={(values) => {
                    if (update) {
                        dispatch(
                            addEnrollmentThunk({
                                method: "patch",
                                data: {
                                    studentId: values.studentId,
                                    courseId: values.courseId,
                                    no_of_sessions: values.no_of_sessions,
                                },
                                id: values.id,
                            }),
                        )
                            .unwrap()
                            .then((e) => {
                                enqueueSnackbar("course updated successFully", {
                                    variant: "success",
                                });
                                dispatch(getAllEnrollmentThunk());
                                onClose();
                            });
                    } else {
                        dispatch(addEnrollmentThunk({ method: "post", data: values }))
                            .unwrap()
                            .then((e) => {
                                enqueueSnackbar("coures Added successFully", {
                                    variant: "success",
                                });
                                dispatch(getAllEnrollmentThunk());
                                onClose();
                            });
                    }
                }}
            >
                {({ errors, touched, setFieldValue, values }) => (
                    <Form>
                        <DialogContent
                            sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}
                        >
                            <Autocomplete
                                getOptionLabel={(option) => option.name}
                                options={students}
                                value={students.find((e) => e.id == values.studentId) || null}
                                onChange={(_, e) => {
                                    setFieldValue("studentId", e.id);
                                }}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        helperText={touched.studentId && errors.studentId}
                                        error={touched.studentId && errors.studentId}
                                    />
                                )}
                            />
                            <Autocomplete
                                getOptionLabel={(option) => option.course_name}
                                options={courses}
                                value={courses.find((e) => e.id == values.courseId) || null}
                                onChange={(_, e) => setFieldValue("courseId", e.id)}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        helperText={touched.courseId && errors.courseId}
                                        error={touched.courseId && errors.courseId}
                                    />
                                )}
                            />

                            <Field
                                as={TextField}
                                label="No.Sessions"
                                name="no_of_sessions"
                                type="number"
                                error={touched.no_of_sessions && Boolean(errors.no_of_sessions)}
                                helperText={touched.no_of_sessions && errors.no_of_sessions}
                                fullWidth
                            />
                        </DialogContent>
                        <DialogActions>
                            <Button onClick={onClose} color="secondary">
                                Cancel
                            </Button>
                            <Button type="submit" variant="contained" color="primary">
                                {update ? "Update" : "Add"}
                            </Button>
                        </DialogActions>
                    </Form>
                )}
            </Formik>
        </Dialog>
    );
};

export default AddEnrollmentModal;
