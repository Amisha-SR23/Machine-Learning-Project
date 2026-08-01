import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("edugenie_user")) || null
  );

  const login = (username, password) => {
    // Hardcoded users — add more if needed
    const users = [
      { username: "amisha", password: "amisha123" },
      { username: "admin", password: "admin123" }
    ];

    const found = users.find(
      u => u.username === username && u.password === password
    );

    if (found) {
      setUser({ username: found.username });
      localStorage.setItem("edugenie_user", JSON.stringify({ username: found.username }));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("edugenie_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}