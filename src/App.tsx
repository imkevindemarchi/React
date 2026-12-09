import { useState } from "react";
import "./App.css";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { Snackbar } from "@mui/material";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [inputError, setInputError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [snackbar, setSnackbar] = useState(false);

  function login() {
    try {
      // loading la pagina
      // logiche del caso...

      openSnackbar();

      // await fetch("auth/login")
    } catch (error) {}

    // spengi il loading
  }

  function openSnackbar() {
    setSnackbar(true);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <TextField
        id="outlined-basic"
        label="username"
        variant="filled"
        autoFocus
        error={inputError}
        value={username}
        onChange={(event) => setUsername(event.target.value)}
      />
      <TextField
        id="outlined-basic"
        label="password"
        variant="filled"
        autoFocus
        error={passwordError}
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      <Button variant="contained" onClick={login}>
        Login
      </Button>
      <Snackbar
        open={snackbar}
        autoHideDuration={6000}
        onClose={() => setSnackbar(false)}
        message="Note archived"
      />
    </div>
  );
}

export default App;
