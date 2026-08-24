import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import api from "../services/api";

const C = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      api
        .get("/auth/me")
        .then((r) => {
          setUser(r.data.user);
        })
        .catch(() => {
          localStorage.removeItem("token");
          setUser(null);
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (d) => {
    const r = await api.post("/auth/login", d);

    localStorage.setItem("token", r.data.token);
    setUser(r.data.user);

    return r.data;
  };

  const register = async (d) => {
    const r = await api.post("/auth/register", d);

    localStorage.setItem("token", r.data.token);
    setUser(r.data.user);

    return r.data;
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <C.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </C.Provider>
  );
}

export const useAuth = () => useContext(C);