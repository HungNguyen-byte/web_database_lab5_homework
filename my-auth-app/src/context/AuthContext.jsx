import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      // Giả lập decode token
      const email = localStorage.getItem("email");
      setUser({ email });
    }
  }, []);

  const login = async (email, password) => {
    // Giả lập backend login
    if (email && password) {
      const token = "fake-jwt-token";
      localStorage.setItem("token", token);
      localStorage.setItem("email", email);
      setUser({ email });
      return true;
    }
    return false;
  };

  const register = async (email, password) => {
    // Giả lập backend register
    if (email && password) {
      const token = "fake-jwt-token";
      localStorage.setItem("token", token);
      localStorage.setItem("email", email);
      setUser({ email });
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
