import React from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
} from "@mui/material";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { enqueueSnackbar } from "notistack";
import {
    addCourseThunk,
    getAllCourseThunk,
} from "../redux/features/courseSlice";

// Validation schema with Yup
const CourseSchema = Yup.object().shape({
    course_name: Yup.string().min(2, "Too short").required("Required"),
    duration: Yup.number().min(1, "must be greater than 0").required("Required"),
});

const AddCourseModal = ({ open = true, setOpen, update, initVal }) => {
    const title = update ? "Update Course" : "Add New Course";
    const dispatch = useDispatch();
    const onClose = () => {
        setOpen(false);
    };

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
                initialValues={update ? initVal : { course_name: "", duration: "" }}
                validationSchema={CourseSchema}
                onSubmit={(values) => {
                    if (update) {
                        dispatch(
                            addCourseThunk({ method: "patch", data: values, id: values.id }),
                        )
                            .unwrap()
                            .then(
                                (e) =>
                                    enqueueSnackbar("course updated successFully", {
                                        variant: "success",
                                    }),
                                dispatch(getAllCourseThunk()),
                                onClose(),
                            );
                    } else {
                        dispatch(addCourseThunk({ method: "post", data: values }))
                            .unwrap()
                            .then(
                                (e) =>
                                    enqueueSnackbar("coures Added successFully", {
                                        variant: "success",
                                    }),
                                dispatch(getAllCourseThunk()),
                                onClose(),
                            );
                    }
                }}
            >
                {({ errors, touched }) => (
                    <Form>
                        <DialogContent
                            sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}
                        >
                            <Field
                                as={TextField}
                                label="Course Name"
                                name="course_name"
                                error={touched.course_name && Boolean(errors.course_name)}
                                helperText={touched.course_name && errors.course_name}
                                fullWidth
                            />
                            <Field
                                as={TextField}
                                label="Duration"
                                name="duration"
                                type="number"
                                error={touched.duration && Boolean(errors.duration)}
                                helperText={touched.duration && errors.duration}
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

export default AddCourseModal;
