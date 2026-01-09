import { useState } from "react";
import api, { setAuthToken } from "./api";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    const res = await api.post("login/", { username, password });
    setAuthToken(res.data.token);
    onLogin();
  };

  return (
    <form onSubmit={submit}>
      <input placeholder="Felhasználónév" onChange={e => setUsername(e.target.value)} />
      <input type="password" placeholder="Jelszó" onChange={e => setPassword(e.target.value)} />
      <button>Belépés</button>
    </form>
  );
}

export default Login;
