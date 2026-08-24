import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [f, setF] = useState({
    email: "",
    password: "",
  });

  const [err, setErr] = useState("");

  const { login } = useAuth();
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    try {
      await login(f);

      // Login ke baad Dashboard
      nav("/dashboard");
    } catch (x) {
      setErr(
        x.response?.data?.message || "Login failed"
      );
    }
  };

  return (
    <div className="auth">

      <form onSubmit={submit} className="card form">

        {/* Back to Home */}
        <Link to="/" className="back-home">
          ← Back to Home
        </Link>

        <h1>Welcome back</h1>

        {err && (
          <div className="error">
            {err}
          </div>
        )}

        <input
          aria-label="Email"
          type="email"
          placeholder="Email"
          required
          value={f.email}
          onChange={(e) =>
            setF({
              ...f,
              email: e.target.value,
            })
          }
        />

        <input
          aria-label="Password"
          type="password"
          placeholder="Password"
          required
          value={f.password}
          onChange={(e) =>
            setF({
              ...f,
              password: e.target.value,
            })
          }
        />

        <button type="submit">
          Login
        </button>

        <p>
          New here?{" "}
          <Link to="/register">
            Create account
          </Link>
        </p>

      </form>

    </div>
  );
}