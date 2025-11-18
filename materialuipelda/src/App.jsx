import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Button from "@mui/material/Button";
import Badge from "@mui/material/Badge";
import MailIcon from "@mui/icons-material/Mail";
import Stack from "@mui/material/Stack";
import CircularProgress from "@mui/material/CircularProgress";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Button variant="contained">Hello world</Button>

      <Badge badgeContent={4} color="primary">
        <MailIcon color="action" />
      </Badge>
      <Stack sx={{ color: "grey.500" }} spacing={2} direction="row">
        <CircularProgress color="secondary" />
        <CircularProgress color="success" />
        <CircularProgress color="inherit" />
      </Stack>
    </>
  );
}

export default App;
