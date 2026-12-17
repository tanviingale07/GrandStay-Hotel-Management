
import { useState } from "react";
import { getBookings, getRooms, saveData } from "../utils/storage";

function ManageBookings() {
  const [bookings, setBookings] = useState(() => getBookings());
  const [editing, setEditing] = useState(null);

  const [form, setForm] = useState({
    customerName: "",
    email: "",
    phone: "",
    checkIn: "",
    checkInTime: "11:00",
    checkOut: "",
    checkOutTime: "10:00",
    guests: 1,
    status: "Pending"
  });

  function startEdit(booking) {
    setEditing(booking.id);

    setForm({
      customerName: booking.customerName || "",
      email: booking.email || "",
      phone: booking.phone || "",
      checkIn: booking.checkIn || "",
      checkInTime: booking.checkInTime || "11:00",
      checkOut: booking.checkOut || "",
      checkOutTime: booking.checkOutTime || "10:00",
      guests: booking.guests || 1,
      status: booking.status || "Pending"
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  function saveBooking(e) {
    e.preventDefault();

    const name = form.customerName.trim();
    const email = form.email.trim().toLowerCase();
    const phone = form.phone.trim();

    if (!/^[A-Za-z ]{2,50}$/.test(name)) {
      return alert("Enter a valid customer name.");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return alert("Enter a valid email address.");
    }

    if (!/^[6-9][0-9]{9}$/.test(phone)) {
      return alert("Enter valid 10-digit mobile number.");
    }

    if (
      !form.checkIn ||
      !form.checkOut ||
      !form.checkInTime ||
      !form.checkOutTime
    ) {
      return alert("Please select booking dates and times.");
    }

    if (form.checkOut <= form.checkIn) {
      return alert("Check-out must be after check-in.");
    }

    const checkInDateTime = new Date(
      `${form.checkIn}T${form.checkInTime}`
    );

    const checkOutDateTime = new Date(
      `${form.checkOut}T${form.checkOutTime}`
    );

    if (
      isNaN(checkInDateTime.getTime()) ||
      isNaN(checkOutDateTime.getTime()) ||
      checkOutDateTime <= checkInDateTime
    ) {
      return alert("Please enter valid check-in and check-out times.");
    }

    const current = bookings.find(
      (b) => String(b.id) === String(editing)
    );

    if (!current) {
      return alert("Booking not found.");
    }

    const room = getRooms().find(
      (r) => String(r.id) === String(current.roomId)
    );

    if (!room) {
      return alert("Room not found.");
    }

    const guests = Number(form.guests);
    const capacity = Number(room.capacity);

    if (!Number.isInteger(guests) || guests < 1 || guests > capacity) {
      return alert(`Guests must be between 1 and ${capacity}.`);
    }

    const conflict = bookings.some((b) => {
      if (String(b.id) === String(editing)) return false;

      const status = String(b.status || "").toLowerCase();

      if (["cancelled", "checked-out"].includes(status)) {
        return false;
      }

      return (
        String(b.roomId) === String(current.roomId) &&
        form.checkIn < b.checkOut &&
        form.checkOut > b.checkIn
      );
    });

    if (conflict) {
      return alert("This room is already booked for these dates.");
    }

    const start = new Date(form.checkIn + "T00:00:00");
    const end = new Date(form.checkOut + "T00:00:00");

    const nights = Math.round(
      (end - start) / (1000 * 60 * 60 * 24)
    );

    const updated = bookings.map((b) =>
      String(b.id) === String(editing)
        ? {
            ...b,
            customerName: name,
            email,
            phone,
            checkIn: form.checkIn,
            checkInTime: form.checkInTime,
            checkOut: form.checkOut,
            checkOutTime: form.checkOutTime,
            guests,
            nights,
            total: nights * Number(b.pricePerNight || 0),
            status: form.status
          }
        : b
    );

    setBookings(updated);
    saveData("bookings", updated);

    setEditing(null);

    alert("Booking updated successfully!");

    setForm({
      customerName: "",
      email: "",
      phone: "",
      checkIn: "",
      checkInTime: "11:00",
      checkOut: "",
      checkOutTime: "10:00",
      guests: 1,
      status: "Pending"
    });
  }

  function deleteBooking(id) {
    if (!window.confirm("Are you sure you want to delete this booking?")) {
      return;
    }

    const updated = bookings.filter(
      (b) => String(b.id) !== String(id)
    );

    setBookings(updated);
    saveData("bookings", updated);

    if (String(editing) === String(id)) {
      setEditing(null);
    }
  }

  function cancelEdit() {
    setEditing(null);
  }

  return (
    <div>
      <h3 className="mb-4">Manage Bookings</h3>

      {editing !== null && (
        <div className="card shadow-sm p-4 mb-4">
          <h5 className="mb-3">Edit Booking</h5>

          <form onSubmit={saveBooking}>
            <div className="row g-3">
              <div className="col-md-4">
                <label className="form-label">Customer Name</label>
                <input
                  className="form-control"
                  name="customerName"
                  value={form.customerName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Phone</label>
                <input
                  className="form-control"
                  name="phone"
                  value={form.phone}
                  maxLength="10"
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      phone: e.target.value.replace(/\D/g, "").slice(0, 10)
                    }))
                  }
                  required
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Check-in Date</label>
                <input
                  type="date"
                  className="form-control"
                  name="checkIn"
                  value={form.checkIn}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Check-in Time</label>
                <input
                  type="time"
                  className="form-control"
                  name="checkInTime"
                  value={form.checkInTime}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Check-out Date</label>
                <input
                  type="date"
                  className="form-control"
                  name="checkOut"
                  min={form.checkIn}
                  value={form.checkOut}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Check-out Time</label>
                <input
                  type="time"
                  className="form-control"
                  name="checkOutTime"
                  value={form.checkOutTime}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Guests</label>
                <input
                  type="number"
                  className="form-control"
                  name="guests"
                  min="1"
                  value={form.guests}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Booking Status</label>
                <select
                  className="form-select"
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option>Pending</option>
                  <option>Confirmed</option>
                  <option>Checked-in</option>
                  <option>Checked-out</option>
                  <option>Cancelled</option>
                </select>
              </div>
            </div>

            <div className="mt-4">
              <button className="btn btn-success me-2" type="submit">
                Save Changes
              </button>

              <button
                className="btn btn-secondary"
                type="button"
                onClick={cancelEdit}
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
              <th>Check-in</th>
              <th>Check-out</th>
              <th>Guests</th>
              <th>Total</th>
              <th>Status</th>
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
                    {b.checkIn}
                    <br />
                    <small>{b.checkInTime || "11:00"}</small>
                  </td>
                  <td>
                    {b.checkOut}
                    <br />
                    <small>{b.checkOutTime || "10:00"}</small>
                  </td>
                  <td>{b.guests}</td>
                  <td>₹{Number(b.total || 0).toLocaleString("en-IN")}</td>
                  <td>{b.status}</td>

                  <td style={{ minWidth: "150px" }}>
                    <button
                      className="btn btn-sm btn-primary me-2 mb-1"
                      onClick={() => startEdit(b)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-sm btn-danger mb-1"
                      onClick={() => deleteBooking(b.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="text-center">
                  No bookings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManageBookings;
