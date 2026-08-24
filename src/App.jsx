import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./routes/ProtectedRoute";
import Layout from "./components/Layout";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Analytics from "./pages/Analytics";
import Accounts from "./pages/Accounts";
import Budgets from "./pages/Budgets";
import Goals from "./pages/Goals";

import "./styles.css";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <Routes>

          {/* ================= PUBLIC ROUTES ================= */}

          {/* Landing Page */}
          <Route path="/" element={<Home />} />

          {/* Authentication */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />


          {/* ================= PROTECTED ROUTES ================= */}

          <Route
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >

            {/* Dashboard */}
            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

            {/* Transactions */}
            <Route
              path="/transactions"
              element={<Transactions />}
            />

            {/* Analytics */}
            <Route
              path="/analytics"
              element={<Analytics />}
            />

            {/* Accounts */}
            <Route
              path="/accounts"
              element={<Accounts />}
            />

            {/* Budgets */}
            <Route
              path="/budgets"
              element={<Budgets />}
            />

            {/* Savings Goals */}
            <Route
              path="/goals"
              element={<Goals />}
            />

          </Route>

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}