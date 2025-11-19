import { useState } from "react";
import Signup from "./Signup";
import Login from "./Login";

export default function App() {
  const [page, setPage] = useState("signup");

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Code Academy Gatekeeper Portal</h1>

      <button onClick={() => setPage("signup")}>Signup</button>
      <button onClick={() => setPage("login")}>Login</button>

      {page === "signup" ? <Signup /> : <Login />}
    </div>
  );
}
