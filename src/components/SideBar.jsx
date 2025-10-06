import * as React from "react";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import InboxIcon from "@mui/icons-material/MoveToInbox";
import MailIcon from "@mui/icons-material/Mail";
import { Button, Divider, Drawer, useMediaQuery } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

export default function SideBar() {
  const NavList = ["Inbox", "Starred", "Send email", "Drafts"];

  const [open, setOpen] = React.useState(false);
  const isSmall = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  const DrawerList = (
    <Box
      sx={{ display: "flex", gap: 3 }}
      onClick={isSmall ? toggleDrawer(false) : undefined}
    >
      <List>
        {NavList.map((text, index) => (
          <ListItem key={text} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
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
