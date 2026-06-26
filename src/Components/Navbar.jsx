import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        background: "#0d6efd",
        padding: "15px",
        display: "flex",
        gap: "20px",
      }}
    >
      <Link to="/dashboard" style={{ color: "#fff" }}>
        Dashboard
      </Link>

      <Link to="/add" style={{ color: "#fff" }}>
        Add Medicine
      </Link>

      <Link to="/reminder" style={{ color: "#fff" }}>
        Reminders
      </Link>

      <Link to="/emergency" style={{ color: "#fff" }}>
        Emergency
      </Link>

      <Link to="/profile" style={{ color: "#fff" }}>
        Profile
      </Link>
    </nav>
  );
}

export default Navbar;