import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="container">
      <h1>Medi Alert Dashboard</h1>

      <div className="cards">

        <Link to="/add" className="card">
          <h2>💊</h2>
          <h3>Add Medicine</h3>
        </Link>

        <Link to="/reminder" className="card">
          <h2>⏰</h2>
          <h3>Reminders</h3>
        </Link>

        <Link to="/emergency" className="card">
          <h2>🚨</h2>
          <h3>Emergency</h3>
        </Link>

        <Link to="/profile" className="card">
          <h2>👤</h2>
          <h3>Profile</h3>
        </Link>

      </div>
    </div>
  );
}

export default Dashboard;