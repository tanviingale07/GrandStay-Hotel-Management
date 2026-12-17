
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import BookingTable from "../components/BookingTable";
import { getCurrentUser } from "../utils/storage";

function ReceptionistDashboard() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  useEffect(() => {
    if (!user || user.role !== "Receptionist") {
      navigate("/login");
    }
  }, [user, navigate]);

  function logout() {
    localStorage.removeItem("currentUser");
    window.dispatchEvent(new Event("grandstay:auth"));
    navigate("/login");
  }

  return (
    <div className="container py-5">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>
          <p className="section-subtitle">
            GRANDSTAY MANAGEMENT
          </p>

          <h2 className="section-title">
            Receptionist Dashboard
          </h2>

          <h5>
            Welcome, {user?.name || "Receptionist"}
          </h5>
        </div>

        <button className="btn btn-danger" onClick={logout}>
          Logout
        </button>

      </div>

      <div className="stat-card mb-4">
        <h5>Welcome to Reception</h5>

        <p className="mb-0">
          View customer bookings and update check-in/check-out status.
        </p>
      </div>

      <BookingTable />

    </div>
  );
}

export default ReceptionistDashboard;
