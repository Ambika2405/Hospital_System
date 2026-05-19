import Sidebar from "../components/Sidebar";

function Dashboard() {
  return (
    <div className="dashboard-container">

      <Sidebar />

      <div className="dashboard-content">

        <h1>Patient Dashboard</h1>

        <div className="dashboard-cards">

          <div className="dashboard-card">
            <h2>12</h2>
            <p>Total Appointments</p>
          </div>

          <div className="dashboard-card">
            <h2>03</h2>
            <p>Upcoming Appointments</p>
          </div>

          <div className="dashboard-card">
            <h2>05</h2>
            <p>Queue Position</p>
          </div>

          <div className="dashboard-card">
            <h2>04</h2>
            <p>Doctors Available</p>
          </div>

        </div>

        <div className="appointment-section">

          <h2>Today's Appointments</h2>

          <div className="appointment-table">

            <div className="appointment-row">
              <span>Dr. Sharma</span>
              <span>Cardiologist</span>
              <span>10:30 AM</span>
              <span>Confirmed</span>
            </div>

            <div className="appointment-row">
              <span>Dr. Priya</span>
              <span>Dermatologist</span>
              <span>12:00 PM</span>
              <span>Pending</span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;