import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useTheme } from "../hooks/useTheme";

const Navbar = () => {

  const auth = useContext(AuthContext);
  const themeContext = useTheme();

  if (!auth || !themeContext) return null;

  const { user, login, logout } = auth;
  const { theme, toggleTheme } = themeContext;

  return (
    <nav style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
      <span>React PoC</span>

      <button onClick={toggleTheme} style={{ marginLeft: "10px" }}>
        {theme === "light" ? "dark" : "light"} mode
      </button>

      <span style={{ float: "right" }}>
        {user ? (
          <>
            Hi, {user.name}{" "}
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <button onClick={login}>Login</button>
        )}
      </span>
    </nav>
  );
};

export default Navbar;
