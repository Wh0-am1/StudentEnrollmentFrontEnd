import * as React from "react";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import InboxIcon from "@mui/icons-material/MoveToInbox";
import SchoolIcon from "@mui/icons-material/School";
import { Button, Divider, Drawer, useMediaQuery } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LocalLibraryIcon from "@mui/icons-material/LocalLibrary";
import AddBusinessIcon from "@mui/icons-material/AddBusiness";
import DashboardIcon from "@mui/icons-material/Dashboard";
import { useNavigate } from "react-router";
export default function SideBar() {
    const NavList = [
        {
            text: "Dashboard",
            icon: <DashboardIcon />,
        },
        {
            text: "students",
            icon: <SchoolIcon />,
            path: "/students",
        },
        { text: "Courses", icon: <LocalLibraryIcon />, path: "/courses" },
        { text: "Enrollment", icon: <AddBusinessIcon />, path: "/enrollment" },
        {
            text: "Profile",
            icon: <AccountCircleIcon />,
            path: "/profile",
        },
    ];

    const [open, setOpen] = React.useState(false);
    const isSmall = useMediaQuery((theme) => theme.breakpoints.down("sm"));
    const navigate = useNavigate();

    const toggleDrawer = (newOpen) => () => {
        setOpen(newOpen);
    };

    const DrawerList = (
        <Box
            sx={{ display: "flex", gap: 3 }}
            onClick={isSmall ? toggleDrawer(false) : undefined}
        >
            <List
                sx={{
                    px: 2,
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                {NavList.map(({ text, icon, path }) => (
                    <ListItem key={text} disablePadding>
                        <ListItemButton onClick={() => navigate(path ?? "/dashboard")}>
                            <ListItemIcon>{icon ?? <InboxIcon />}</ListItemIcon>
                            <ListItemText primary={text} />
                        </ListItemButton>
                    </ListItem>
                ))}
                <Button
                    variant="outlined"
                    sx={{
                        mt: 4,
                    }}
                    onClick={() => {
                        localStorage.removeItem("userCredential");
                        navigate("/");
                    }}
                >
                    Logout
                </Button>
            </List>
            <Divider
                orientation="vertical"
                sx={{
                    height: "100vh",
                    maxHeight: "100%",
                }}
            />
        </Box>
    );

    return (
        <Box>
            {isSmall ? (
                <Box>
                    <Button onClick={toggleDrawer(true)}>
                        <MenuIcon />
                    </Button>
                    <Drawer open={open} onClose={toggleDrawer(false)}>
                        {DrawerList}
                    </Drawer>
                </Box>
            ) : (
                DrawerList
            )}
        </Box>
    );
}
