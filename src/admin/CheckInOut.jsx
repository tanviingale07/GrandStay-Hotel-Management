
import { useState } from "react";
import { getBookings, saveData } from "../utils/storage";

function CheckInOut() {
  const [bookings, setBookings] = useState(() => getBookings());
  const [editing, setEditing] = useState(null);

  const [form, setForm] = useState({
    status: "Confirmed",
    actualCheckIn: "",
    actualCheckOut: ""
  });

  function toDateTimeLocal(value) {
    if (!value) return "";

    const date = new Date(value);

    if (isNaN(date.getTime())) return "";

    const offset = date.getTimezoneOffset();

    return new Date(date.getTime() - offset * 60000)
      .toISOString()
      .slice(0, 16);
  }

  function startEdit(booking) {
    setEditing(booking.id);

    setForm({
      status: booking.status || "Pending",
      actualCheckIn: toDateTimeLocal(booking.actualCheckIn),
      actualCheckOut: toDateTimeLocal(booking.actualCheckOut)
    });
  }

  function saveStay(e) {
    e.preventDefault();

    const current = bookings.find(
      (b) => String(b.id) === String(editing)
    );

    if (!current) {
      return alert("Booking not found.");
    }

    if (form.status === "Checked-in" && !form.actualCheckIn) {
      return alert("Please enter actual check-in date and time.");
    }

    if (
      form.status === "Checked-out" &&
      (!form.actualCheckIn || !form.actualCheckOut)
    ) {
      return alert("Please enter both check-in and check-out times.");
    }

    if (form.actualCheckIn && form.actualCheckOut) {
      const actualIn = new Date(form.actualCheckIn);
      const actualOut = new Date(form.actualCheckOut);

      if (
        isNaN(actualIn.getTime()) ||
        isNaN(actualOut.getTime()) ||
        actualOut <= actualIn
      ) {
        return alert("Check-out time must be after check-in time.");
      }
    }

    const updated = bookings.map((b) =>
      String(b.id) === String(editing)
        ? {
            ...b,
            status: form.status,
            actualCheckIn: form.actualCheckIn
              ? new Date(form.actualCheckIn).toISOString()
              : "",
            actualCheckOut: form.actualCheckOut
              ? new Date(form.actualCheckOut).toISOString()
              : ""
          }
        : b
    );

    setBookings(updated);
    saveData("bookings", updated);

    setEditing(null);

    alert("Stay details updated successfully!");
  }

  function checkIn(booking) {
    if (!window.confirm(`Check-in ${booking.customerName}?`)) {
      return;
    }

    if (booking.status !== "Confirmed") {
      return alert("Only confirmed bookings can be checked in.");
    }

    const updated = bookings.map((b) =>
      String(b.id) === String(booking.id)
        ? {
            ...b,
            status: "Checked-in",
            actualCheckIn: new Date().toISOString(),
            actualCheckOut: ""
          }
        : b
    );

    setBookings(updated);
    saveData("bookings", updated);

    alert("Customer checked-in successfully!");
  }

  function checkOut(booking) {
    if (!window.confirm(`Check-out ${booking.customerName}?`)) {
      return;
    }

    if (booking.status !== "Checked-in") {
      return alert("Customer must be checked-in first.");
    }

    const actualCheckOut = new Date();

    if (
      booking.actualCheckIn &&
      actualCheckOut <= new Date(booking.actualCheckIn)
    ) {
      return alert("Check-out time must be after check-in time.");
    }

    const updated = bookings.map((b) =>
      String(b.id) === String(booking.id)
        ? {
            ...b,
            status: "Checked-out",
            actualCheckOut: actualCheckOut.toISOString()
          }
        : b
    );

    setBookings(updated);
    saveData("bookings", updated);

    alert("Customer checked-out successfully! Customer can now submit a review.");
  }

  function formatDate(value) {
    if (!value) return "-";

    const date = new Date(value);

    if (isNaN(date.getTime())) return value;

    return date.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short"
    });
  }

  return (
    <div>
      <h3 className="mb-4">Check-in / Check-out Management</h3>

      {editing !== null && (
        <div className="card shadow-sm p-4 mb-4">
          <h5 className="mb-3">Edit Stay Details</h5>

          <form onSubmit={saveStay}>
            <div className="row g-3">
              <div className="col-md-4">
                <label className="form-label">Stay Status</label>

                <select
                  className="form-select"
                  value={form.status}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      status: e.target.value
                    })
                  }
                >
                  <option>Pending</option>
                  <option>Confirmed</option>
                  <option>Checked-in</option>
                  <option>Checked-out</option>
                  <option>Cancelled</option>
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label">Actual Check-in</label>

                <input
                  type="datetime-local"
                  className="form-control"
                  value={form.actualCheckIn}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      actualCheckIn: e.target.value
                    })
                  }
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Actual Check-out</label>

                <input
                  type="datetime-local"
                  className="form-control"
                  value={form.actualCheckOut}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      actualCheckOut: e.target.value
                    })
                  }
                />
              </div>
            </div>

            <div className="mt-3">
              <button className="btn btn-success me-2" type="submit">
                Save Changes
              </button>

              <button
                className="btn btn-secondary"
                type="button"
                onClick={() => setEditing(null)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>Booking ID</th>
              <th>Customer</th>
              <th>Room</th>
              <th>Booked Check-in</th>
              <th>Booked Check-out</th>
              <th>Actual Check-in</th>
              <th>Actual Check-out</th>
              <th>Stay Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {bookings.length > 0 ? (
              bookings.map((b) => (
                <tr key={b.id}>
                  <td>{b.id}</td>
                  <td>{b.customerName}</td>
                  <td>{b.roomName}</td>

                  <td>
                    {b.checkIn || "-"}
                    <br />
                    <small>{b.checkInTime || "11:00"}</small>
                  </td>

                  <td>
                    {b.checkOut || "-"}
                    <br />
                    <small>{b.checkOutTime || "10:00"}</small>
                  </td>

                  <td>{formatDate(b.actualCheckIn)}</td>
                  <td>{formatDate(b.actualCheckOut)}</td>

                  <td>
                    <span
                      className={`badge ${
                        b.status === "Checked-in"
                          ? "bg-success"
                          : b.status === "Checked-out"
                          ? "bg-secondary"
                          : b.status === "Cancelled"
                          ? "bg-danger"
                          : "bg-warning text-dark"
                      }`}
                    >
                      {b.status || "Pending"}
                    </span>
                  </td>

                  <td style={{ minWidth: "190px" }}>
                    {b.status === "Confirmed" && (
                      <button
                        className="btn btn-sm btn-success me-1 mb-1"
                        onClick={() => checkIn(b)}
                      >
                        Check-in
                      </button>
                    )}

                    {b.status === "Checked-in" && (
                      <button
                        className="btn btn-sm btn-warning me-1 mb-1"
                        onClick={() => checkOut(b)}
                      >
                        Check-out
                      </button>
                    )}

                    <button
                      className="btn btn-sm btn-primary mb-1"
                      onClick={() => startEdit(b)}
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="text-center">
                  No booking records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CheckInOut;
