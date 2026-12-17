
import { useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { getRooms, getBookings, saveData } from "../utils/storage";

function Booking() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const room = getRooms().find(
    (item) => String(item.id) === String(id)
  );

  const selectedPackage = room?.packages?.find(
    (item) => String(item.id) === String(searchParams.get("package"))
  );

  const price = Number(
    selectedPackage?.price ||
    searchParams.get("price") ||
    room?.price ||
    0
  );

  const today = new Date();
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    checkIn: "",
    checkInTime: "11:00",
    checkOut: "",
    checkOutTime: "10:00",
    guests: 1,
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const currentUser = JSON.parse(
      localStorage.getItem("currentUser") || "null"
    );

    if (!currentUser || currentUser.role !== "Customer") {
      alert("Please login as a customer before booking.");
      navigate("/login");
      return;
    }

    if (!room) {
      setError("Room not found.");
      return;
    }

    if (!form.name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^[0-9]{10}$/.test(form.phone)) {
      setError("Please enter a valid 10 digit phone number.");
      return;
    }

    if (
      !form.checkIn ||
      !form.checkOut ||
      !form.checkInTime ||
      !form.checkOutTime
    ) {
      setError("Please select check-in and check-out date and time.");
      return;
    }

    // Check-in date should not be in the past
    if (form.checkIn < todayString) {
      setError("Check-in date cannot be in the past.");
      return;
    }

    // Combine date and time
    const checkInDateTime = new Date(
      `${form.checkIn}T${form.checkInTime}:00`
    );

    const checkOutDateTime = new Date(
      `${form.checkOut}T${form.checkOutTime}:00`
    );

    // Check-out must be after check-in
    // Same date is allowed only when check-out time is later.
    if (checkOutDateTime <= checkInDateTime) {
      setError(
        "Check-out date and time must be after check-in date and time."
      );
      return;
    }

    const guests = Number(form.guests);

    if (!Number.isInteger(guests) || guests < 1) {
      setError("Please enter a valid number of guests.");
      return;
    }

    if (guests > Number(room.capacity || 1)) {
      setError(`Maximum ${room.capacity} guests allowed for this room.`);
      return;
    }

    if (!Number.isFinite(price) || price <= 0) {
      setError("Invalid room price.");
      return;
    }

    // Calculate nights using date difference.
    // Same-day booking is counted as 1 night to retain per-night pricing.
    const startDate = new Date(`${form.checkIn}T00:00:00`);
    const endDate = new Date(`${form.checkOut}T00:00:00`);

    const dateDifference = Math.ceil(
      (endDate - startDate) / (1000 * 60 * 60 * 24)
    );

    const nights = Math.max(1, dateDifference);

    // Check room availability using date AND time
    const bookings = getBookings();

    const conflictingBooking = bookings.some((booking) => {
      if (String(booking.roomId) !== String(room.id)) {
        return false;
      }

      if (["Cancelled", "Checked-out"].includes(booking.status)) {
        return false;
      }

      if (!booking.checkIn || !booking.checkOut) {
        return false;
      }

      // Old bookings without time use default hotel timings
      const existingCheckInTime = booking.checkInTime || "11:00";
      const existingCheckOutTime = booking.checkOutTime || "10:00";

      const existingCheckIn = new Date(
        `${booking.checkIn}T${existingCheckInTime}:00`
      );

      const existingCheckOut = new Date(
        `${booking.checkOut}T${existingCheckOutTime}:00`
      );

      // Two bookings conflict only if their time periods overlap
      return (
        checkInDateTime < existingCheckOut &&
        checkOutDateTime > existingCheckIn
      );
    });

    if (conflictingBooking) {
      setError(
        "This room is already booked for the selected date and time."
      );
      return;
    }

    const booking = {
      id: Date.now().toString(),

      roomId: room.id,
      roomName: room.name,

      packageName: selectedPackage?.name || "Standard Room",

      customerName: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),

      checkIn: form.checkIn,
      checkInTime: form.checkInTime,

      checkOut: form.checkOut,
      checkOutTime: form.checkOutTime,

      guests,
      nights,

      pricePerNight: price,
      total: nights * price,

      status: "Pending",
      payment: "Pending",
    };

    saveData("bookings", [...bookings, booking]);

    alert("Booking created successfully!");

    navigate(`/payment/${booking.id}`);
  };

  if (!room) {
    return (
      <div className="container py-5 text-center">
        <h3>Room Not Found</h3>

        <button
          className="btn btn-primary mt-3"
          onClick={() => navigate("/rooms")}
        >
          Back to Rooms
        </button>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">

          <div className="card shadow border-0 p-4">

            <h2 className="text-center mb-4">
              Book Your Room
            </h2>

            <div className="mb-4">
              <h5>{room.name}</h5>

              <p className="mb-1">
                Package: {selectedPackage?.name || "Standard Room"}
              </p>

              <h5 className="text-success">
                ₹{price} / night
              </h5>
            </div>

            {error && (
              <div className="alert alert-danger">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>

              <div className="mb-3">
                <label className="form-label">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  className="form-control"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter email"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  className="form-control"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="10 digit phone number"
                  pattern="[0-9]{10}"
                  maxLength="10"
                  required
                />
              </div>

              <div className="row">

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Check-in Date
                  </label>

                  <input
                    type="date"
                    name="checkIn"
                    className="form-control"
                    value={form.checkIn}
                    min={todayString}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Check-in Time
                  </label>

                  <input
                    type="time"
                    name="checkInTime"
                    className="form-control"
                    value={form.checkInTime}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Check-out Date
                  </label>

                  <input
                    type="date"
                    name="checkOut"
                    className="form-control"
                    value={form.checkOut}
                    min={form.checkIn || todayString}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Check-out Time
                  </label>

                  <input
                    type="time"
                    name="checkOutTime"
                    className="form-control"
                    value={form.checkOutTime}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>

              <div className="mb-3">
                <label className="form-label">
                  Number of Guests
                </label>

                <input
                  type="number"
                  name="guests"
                  className="form-control"
                  min="1"
                  max={room.capacity || 1}
                  value={form.guests}
                  onChange={handleChange}
                  required
                />

                <small className="text-muted">
                  Maximum capacity: {room.capacity || 1} guests
                </small>
              </div>

              <div className="alert alert-light border">

                <strong>Total Nights:</strong>{" "}
                {form.checkIn &&
                form.checkOut &&
                new Date(`${form.checkOut}T00:00:00`) >=
                  new Date(`${form.checkIn}T00:00:00`)
                  ? Math.max(
                      1,
                      Math.ceil(
                        (
                          new Date(`${form.checkOut}T00:00:00`) -
                          new Date(`${form.checkIn}T00:00:00`)
                        ) /
                          (1000 * 60 * 60 * 24)
                      )
                    )
                  : 0}

                <br />

                <strong>Total Amount:</strong>{" "}
                ₹
                {form.checkIn &&
                form.checkOut &&
                new Date(`${form.checkOut}T00:00:00`) >=
                  new Date(`${form.checkIn}T00:00:00`)
                  ? Math.max(
                      1,
                      Math.ceil(
                        (
                          new Date(`${form.checkOut}T00:00:00`) -
                          new Date(`${form.checkIn}T00:00:00`)
                        ) /
                          (1000 * 60 * 60 * 24)
                      )
                    ) * price
                  : 0}

              </div>

              <button
                type="submit"
                className="btn btn-warning w-100"
              >
                Confirm Booking
              </button>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Booking;
