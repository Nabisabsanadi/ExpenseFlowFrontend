import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Login from "../pages/Login";
import { AuthProvider } from "../context/AuthContext";
test("login form renders", () => {
  render(
    <MemoryRouter>
      <AuthProvider>
        <Login />
      </AuthProvider>
    </MemoryRouter>,
  );
  expect(screen.getByRole("button", { name: "Login" })).toBeInTheDocument();
  expect(screen.getByLabelText("Email")).toBeInTheDocument();
});
