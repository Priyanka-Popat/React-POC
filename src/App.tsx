import { useTheme } from "./hooks/useTheme";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";

const App = () => {
  const { theme } = useTheme();
  return (
    <div
      style={{
       
        backgroundColor: theme === "light" ? "#ffffff" : "#121212",
        color: theme === "light" ? "#000000" : "#ffffff",
      }}
    >
      <Navbar />
      <Dashboard />
    </div>
  );
};

export default App;
//  minHeight: "100vh",