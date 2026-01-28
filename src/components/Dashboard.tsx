import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Card from "./Card";
import LoginForm from "./LoginForm";

const Dashboard = () => {
  const auth = useContext(AuthContext);

  if (!auth) return null;

  const { user } = auth;

  if (!user) {
    return <p style={{ padding: "20px" }}>Please login to view dashboard</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Dashboard</h2>

      <div style={{ display: "flex", gap: "10px" }}>
        <Card title="Projects" value={3} />
        <Card title="Tasks" value={12} />
        <Card title="Notifications" value={5} />
      </div>

      <div style={{ padding: "20px" }}>
        <h2>Login</h2>
        <LoginForm />
      </div>
    </div>
  );
};

export default Dashboard;
