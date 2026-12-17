
import { useState } from "react";
import { Link } from "react-router-dom";
import { getBookings, saveData } from "../utils/storage";

function MyBookings() {
  const user = JSON.parse(
    localStorage.getItem("currentUser") || "null"
  );

  const [bookings, setBookings] = useState(() => getBookings());

  if (!user) {
    return (
      <div className="container py-5 text-center">
        <h3>Please login to view your bookings.</h3>
      </div>
    );
  }

  const myBookings = bookings.filter(
    (item) => item.email === user.email
  );

  function cancelBooking(id) {
    const updated = bookings.map((item) =>
      String(item.id) === String(id) &&
      item.status === "Pending"
        ? { ...item, status: "Cancelled" }
        : item
    );

    setBookings(updated);
    saveData("bookings", updated);
  }

  function printReceipt(booking) {
    const receipt = window.open("", "_blank");

    if (!receipt) {
      alert("Please allow pop-ups to print the receipt.");
      return;
    }

    receipt.document.write(`
      <html>
        <head><title>GrandStay Receipt</title></head>
        <body style="font-family:Arial;padding:30px">
          <h1>GrandStay Hotel</h1>
          <h2>Booking Receipt</h2>
          <p>Booking ID: ${booking.id}</p>
          <p>Customer: ${booking.customerName}</p>
          <p>Room: ${booking.roomName}</p>
          <p>Check-in: ${booking.checkIn} ${booking.checkInTime || "11:00"}</p>
          <p>Check-out: ${booking.checkOut} ${booking.checkOutTime || "10:00"}</p>
          <p>Actual Check-in: ${booking.actualCheckIn ? new Date(booking.actualCheckIn).toLocaleString("en-IN") : "-"}</p>
          <p>Actual Check-out: ${booking.actualCheckOut ? new Date(booking.actualCheckOut).toLocaleString("en-IN") : "-"}</p>
          <p>Total: ₹${booking.total}</p>
          <p>Status: ${booking.status}</p>
          <p>Payment: ${booking.payment}</p>
          <script>window.print();<\/script>
        </body>
      </html>
    `);

    receipt.document.close();
  }

  function hasCompletedStay(item) {
    return (
      item.status === "Checked-out" &&
      Boolean(item.actualCheckIn) &&
      Boolean(item.actualCheckOut) &&
      new Date(item.actualCheckOut) > new Date(item.actualCheckIn)
    );
  }

  return (
    <div className="container py-5">
      <h2 className="section-title mb-4">My Bookings</h2>

      {myBookings.length === 0 ? (
        <p>You have no bookings yet.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered align-middle">
            <thead className="table-dark">
              <tr>
                <th>Room</th>
                <th>Check-in</th>
                <th>Check-out</th>
                <th>Actual Stay</th>
                <th>Total</th>
                <th>Status</th>
                <th>Payment</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {myBookings.map((item) => (
                <tr key={item.id}>
                  <td>{item.roomName}</td>

                  <td>
                    {item.checkIn}
                    <br />
                    <small>{item.checkInTime || "11:00"}</small>
                  </td>

                  <td>
                    {item.checkOut}
                    <br />
                    <small>{item.checkOutTime || "10:00"}</small>
                  </td>

                  <td>
                    <small>
                      In: {item.actualCheckIn
                        ? new Date(item.actualCheckIn).toLocaleString("en-IN")
                        : "-"}
                    </small>
                    <br />
                    <small>
                      Out: {item.actualCheckOut
                        ? new Date(item.actualCheckOut).toLocaleString("en-IN")
                        : "-"}
                    </small>
                  </td>

                  <td>₹{Number(item.total || 0).toLocaleString("en-IN")}</td>
                  <td>{item.status}</td>
                  <td>{item.payment}</td>

                  <td style={{ minWidth: "150px" }}>
                    <button
                      className="btn btn-sm btn-outline-primary me-2 mb-2"
                      onClick={() => printReceipt(item)}
                    >
                      Receipt
                    </button>

                    {item.status === "Pending" && (
                      <button
                        className="btn btn-sm btn-danger mb-2"
                        onClick={() => cancelBooking(item.id)}
                      >
                        Cancel
                      </button>
                    )}

                    {hasCompletedStay(item) && (
                      <Link
                        to="/reviews"
                        className="btn btn-sm btn-success mb-2"
                      >
                        Write Review
                      </Link>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default MyBookings;
