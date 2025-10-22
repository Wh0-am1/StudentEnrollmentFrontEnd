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
import {
    addStudentThunk,
    getAllStudentsThunk,
} from "../redux/features/studentSlice";
import { enqueueSnackbar } from "notistack";

// Validation schema with Yup
const StudentSchema = Yup.object().shape({
    name: Yup.string().min(2, "Too short").required("Required"),
    email: Yup.string().email("Invalid email").required("Required"),
    phone: Yup.string()
        .matches(/^[6-9]\d{9}$/, "Invalid Indian phone number")
        .required("Required"),
});

const AddStudentModal = ({ open = true, setOpen, update, initVal }) => {
    const title = update ? "Update Student" : "Add New Student";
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
                initialValues={update ? initVal : { name: "", email: "", phone: "" }}
                validationSchema={StudentSchema}
                onSubmit={(values) => {
                    if (update) {
                        dispatch(
                            addStudentThunk({ method: "patch", data: values, id: values.id }),
                        )
                            .unwrap()
                            .then(
                                (e) =>
                                    enqueueSnackbar("student updated successFully", {
                                        variant: "success",
                                    }),
                                dispatch(getAllStudentsThunk()),
                                onClose(),
                            );
                    } else {
                        dispatch(addStudentThunk({ method: "post", data: values }))
                            .unwrap()
                            .then(
                                (e) =>
                                    enqueueSnackbar("student Added successFully", {
                                        variant: "success",
                                    }),
                                dispatch(getAllStudentsThunk()),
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
                                label="Name"
                                name="name"
                                error={touched.name && Boolean(errors.name)}
                                helperText={touched.name && errors.name}
                                fullWidth
                            />
                            <Field
                                as={TextField}
                                label="Email"
                                name="email"
                                type="email"
                                error={touched.email && Boolean(errors.email)}
                                helperText={touched.email && errors.email}
                                fullWidth
                            />
                            <Field
                                as={TextField}
                                label="Phone"
                                name="phone"
                                error={touched.phone && Boolean(errors.phone)}
                                helperText={touched.phone && errors.phone}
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

export default AddStudentModal;
