
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import ManageRooms from "./ManageRooms";
import ManageCustomers from "./ManageCustomers";
import ManageBookings from "./ManageBookings";
import ManageStaff from "./ManageStaff";
import PaymentManagement from "./PaymentManagement";
import CheckInOut from "./CheckInOut";
import Reports from "./Reports";

import {
  getBookings,
  getRooms,
  readData
} from "../utils/storage";

function AdminDashboard() {
  const [active, setActive] = useState("Dashboard");

  const [counts, setCounts] = useState({
    rooms: getRooms().length,
    bookings: getBookings().length,
    customers: readData("customers", []).length,
    available: 0,
    booked: 0
  });

  const user = readData("currentUser", null);
  const navigate = useNavigate();

  useEffect(() => {
    const refresh = () => {
      const rooms = getRooms();
      const bookings = getBookings();

      const today = new Date();
      const todayString = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
      ].join("-");

      const bookedRooms = rooms.filter((room) => {
        const alreadyBooked = bookings.some((booking) =>
          String(booking.roomId) === String(room.id) &&
          String(booking.status).toLowerCase() !== "cancelled" &&
          booking.checkIn <= todayString &&
          booking.checkOut > todayString
        );

        return (
          alreadyBooked ||
          String(room.status).toLowerCase() === "booked"
        );
      });

      const unavailableRooms = rooms.filter((room) =>
        ["maintenance", "not available"].includes(
          String(room.status).toLowerCase()
        )
      );

      const availableRooms =
        rooms.length - bookedRooms.length -
        unavailableRooms.filter((room) =>
          !bookedRooms.some(
            (booked) => String(booked.id) === String(room.id)
          )
        ).length;

      setCounts({
        rooms: rooms.length,
        bookings: bookings.length,
        customers: readData("customers", []).length,
        available: availableRooms,
        booked: bookedRooms.length
      });
    };

    refresh();

    window.addEventListener("grandstay:data", refresh);
    window.addEventListener("storage", refresh);

    return () => {
      window.removeEventListener("grandstay:data", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  useEffect(() => {
    if (!user || user.role !== "Admin") {
      navigate("/login");
    }
  }, [user, navigate]);

  function logout() {
    localStorage.removeItem("currentUser");
    window.dispatchEvent(new Event("grandstay:auth"));
    navigate("/login");
  }

  const menu = [
    "Dashboard",
    "Manage Rooms",
    "Manage Customers",
    "Manage Bookings",
    "Manage Staff",
    "Payments",
    "Check-in / Check-out",
    "Reports"
  ];

  return (
    <div className="container-fluid py-4">

      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">

        <div>
          <p className="section-subtitle mb-1">
            GRANDSTAY MANAGEMENT
          </p>

          <h2 className="section-title">Admin Panel</h2>

          <h5 className="mb-0">
            Welcome, {user?.name || "Admin"}
          </h5>
        </div>

        <button className="btn btn-danger" onClick={logout}>
          Logout
        </button>

      </div>

      <div className="row g-3">

        <div className="col-lg-3">
          <div className="admin-sidebar">

            <h5 className="mb-3">Menu</h5>

            {menu.map((item) => (
              <button
                key={item}
                onClick={() => setActive(item)}
                className={`admin-menu ${
                  active === item ? "active" : ""
                }`}
              >
                {item}
              </button>
            ))}

          </div>
        </div>

        <div className="col-lg-9">

          <div className="admin-content">

            {active === "Dashboard" && (
              <>
                <h3 className="mb-4">Dashboard Overview</h3>

                <div className="row g-3">

                  {[
                    ["Total Rooms", counts.rooms],
                    ["Total Bookings", counts.bookings],
                    ["Total Customers", counts.customers]
                  ].map(([label, value]) => (
                    <div className="col-md-4" key={label}>
                      <div className="stat-card">
                        <h6>{label}</h6>
                        <h2>{value}</h2>
                      </div>
                    </div>
                  ))}

                </div>

                {/* Room Availability */}
                <div className="mt-4">
                  <h5>Room Availability Today</h5>

                  <p className="text-success mb-2">
                    Available Rooms: {counts.available}
                  </p>

                  <p className="text-danger mb-2">
                    Booked Rooms: {counts.booked}
                  </p>
                </div>

                <p className="text-muted mt-4">
                  Use the menu to add, edit and delete hotel
                  records, manage bookings, staff, payments
                  and reports.
                </p>
              </>
            )}

            {active === "Manage Rooms" && <ManageRooms />}
            {active === "Manage Customers" && <ManageCustomers />}
            {active === "Manage Bookings" && <ManageBookings />}
            {active === "Manage Staff" && <ManageStaff />}
            {active === "Payments" && <PaymentManagement />}
            {active === "Check-in / Check-out" && <CheckInOut />}
            {active === "Reports" && <Reports />}

          </div>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;
