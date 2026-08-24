import React from "react";
import {
  NavLink,
  Outlet,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  const links = [
    ["/dashboard", "Dashboard"],
    ["/transactions", "Transactions"],
    ["/analytics", "Analytics"],
    ["/accounts", "Accounts"],
    ["/budgets", "Budgets"],
    ["/goals", "Savings Goals"],
  ];

  const handleLogout = () => {
    logout();
    nav("/");
  };

  return (
    <div className="app">

      {/* Sidebar */}
      <aside>

        <h2>
          Expense<span>Flow</span>
        </h2>

        <nav>
          {links.map(([path, title]) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/dashboard"}
            >
              {title}
            </NavLink>
          ))}
        </nav>

        <button
          className="logout"
          onClick={handleLogout}
        >
          Logout
        </button>

      </aside>

      {/* Main Content */}
      <main>

        <header>
          <div>
            <b>Expense Manager</b>

            <small>
              {user?.name || "User"}
            </small>
          </div>

          <button
            onClick={() =>
              nav("/transactions?add=1")
            }
          >
            + Add Transaction
          </button>
        </header>

        <Outlet />

      </main>

    </div>
  );
}