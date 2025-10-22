import {
    Container,
    Typography,
    Table,
    TableHead,
    TableBody,
    TableCell,
    TableRow,
    Button,
    Paper,
    TableContainer,
} from "@mui/material";

import { useState } from "react";

export default function CrudTable({
    title,
    TableHeadRow,
    List,
    obj,
    deleteRow,
    ListModal,
}) {
    const [open, setOpen] = useState(false);
    const [update, setUpdate] = useState(false);
    const [init, setInit] = useState(null);

    return (
        <Container sx={{ py: 5 }}>
            <ListModal open={open} setOpen={setOpen} />
            <ListModal open={update} setOpen={setUpdate} update initVal={init} />
            <Typography variant="h4" gutterBottom>
                {`${title} List`}
            </Typography>

            <Button
                variant="contained"
                color="primary"
                sx={{ mb: 2 }}
                onClick={() => setOpen(true)}
            >
                {`Add ${title}`}
            </Button>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            {TableHeadRow.map((e, index) => (
                                <TableCell key={index}>{e}</TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {List.map((element) => (
                            <TableRow key={element.id}>
                                {obj.map((item, index) =>
                                    typeof item == "string" ? (
                                        <TableCell key={index}>{element[item]}</TableCell>
                                    ) : null,
                                )}
                                <TableCell>
                                    <Button
                                        variant="outlined"
                                        color="primary"
                                        size="small"
                                        sx={{ mr: 1 }}
                                        onClick={() => {
                                            setUpdate(true);
                                            const data = obj.reduce((acc, cur) => {
                                                acc[cur] = element[cur];
                                                return acc;
                                            }, {});
                                            setInit(data);
                                        }}
                                    >
                                        Update
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        color="error"
                                        size="small"
                                        onClick={() => deleteRow(element.id, element[obj[1]])}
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
}
