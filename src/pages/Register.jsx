import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [f, setF] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [err, setErr] = useState("");

  const { register } = useAuth();
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    try {
      await register(f);

      // Registration ke baad Dashboard
      nav("/dashboard");
    } catch (x) {
      setErr(
        x.response?.data?.message ||
        "Registration failed"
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

        <h1>Create account</h1>

        {err && (
          <div className="error">
            {err}
          </div>
        )}

        <input
          aria-label="Name"
          placeholder="Name"
          required
          value={f.name}
          onChange={(e) =>
            setF({
              ...f,
              name: e.target.value,
            })
          }
        />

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
          minLength="6"
          value={f.password}
          onChange={(e) =>
            setF({
              ...f,
              password: e.target.value,
            })
          }
        />

        <button type="submit">
          Register
        </button>

        <p>
          Already have an account?{" "}
          <Link to="/login">
            Login
          </Link>
        </p>

      </form>

    </div>
  );
}