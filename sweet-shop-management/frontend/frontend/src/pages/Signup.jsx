import { useState } from "react";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:5000/api";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "USER"
  });

  const navigate = useNavigate();

  const handleSignup = async () => {
    await fetch(`${API}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    alert("Account created successfully");
    navigate("/");
  };

  return (
    <div style={styles.center}>
      <div style={styles.card}>
        <h2>Create Account ✨</h2>

        <input placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
        <input type="password" placeholder="Password" onChange={e => setForm({ ...form, password: e.target.value })} />

        <select onChange={e => setForm({ ...form, role: e.target.value })}>
          <option value="USER">User</option>
          <option value="ADMIN">Admin</option>
        </select>

        <button onClick={handleSignup} style={{ width: "100%" }}>
          Sign Up
        </button>
      </div>
    </div>
  );
}

const styles = {
  center: {
    display: "flex",
    height: "100vh",
    justifyContent: "center",
    alignItems: "center"
  },
  card: {
    background: "white",
    padding: 30,
    width: 350,
    borderRadius: 10,
    boxShadow: "0 10px 20px rgba(0,0,0,0.1)"
  }
};
