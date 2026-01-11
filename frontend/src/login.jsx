import { useState } from "react";
import api, { setAuthToken } from "./api";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("login/", { username, password });
      setAuthToken(res.data.token);
      onLogin();
    } catch (error) {
      console.error("Hibás felhasználónév vagy jelszó");
      alert("Hibás felhasználónév vagy jelszó");
    }
  };

  return (
    <form onSubmit={submit}>
      <input
        placeholder="Felhasználónév"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Jelszó"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button>Belépés</button>
    </form>
  );
}

export default Login;
