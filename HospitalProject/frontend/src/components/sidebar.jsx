import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">

      <h2>MediCare</h2>

      <div className="sidebar-links">
        <Link to="/">Dashboard</Link>

        <Link to="/appointments">Appointments</Link>

        <Link to="/doctors">Doctors</Link>

        <Link to="/queue">Queue Status</Link>

        <Link to="/login">Logout</Link>
      </div>

    </div>
  );
}

export default Sidebar;