
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { getBookings, saveData } from "../utils/storage";

function Payment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const bookings = getBookings();

  const booking = bookings.find(
    (item) => String(item.id) === String(id)
  );

  if (!booking) {
    return (
      <div className="container py-5 text-center">
        <h3>Booking Not Found</h3>

        <button
          className="btn btn-gold mt-3"
          onClick={() => navigate("/Rooms")}
        >
          Back to My Bookings
        </button>
      </div>
    );
  }

  function submitPayment() {
    const currentBookings = getBookings();

    const currentBooking = currentBookings.find(
      item => String(item.id) === String(id)
    );

    if (!currentBooking) {
      alert("Booking not found.");
      return;
    }

    if (
      !Number.isFinite(Number(currentBooking.total)) ||
      Number(currentBooking.total) <= 0
    ) {
      alert("Invalid payment amount.");
      return;
    }

    if (currentBooking.status === "Cancelled") {
      alert("This booking has been cancelled.");
      return;
    }

    if (
      currentBooking.payment === "Verification Pending" ||
      currentBooking.payment === "Paid"
    ) {
      alert("Payment has already been submitted.");
      return;
    }

    const updated = currentBookings.map((item) =>
      String(item.id) === String(id)
        ? { ...item, payment: "Verification Pending" }
        : item
    );

    saveData("bookings", updated);

    // Show success message without redirecting
    setPaymentSuccess(true);
  }

  // Replace with your actual UPI ID
  const upiId = "YOUR_UPI_ID";

  const upiLink = `upi://pay?pa=${encodeURIComponent(
    upiId
  )}&pn=${encodeURIComponent(
    "GrandStay"
  )}&am=${encodeURIComponent(
    booking.total
  )}&cu=INR&tn=${encodeURIComponent(
    "Booking " + booking.id
  )}`;

  // PAYMENT SUCCESS SCREEN
  if (paymentSuccess) {
    return (
      <div className="container py-5">
        <div className="form-card mx-auto text-center payment-card">

          <div
            className="rounded-circle bg-success text-white mx-auto mb-3 d-flex align-items-center justify-content-center"
            style={{
              width: "75px",
              height: "75px",
              fontSize: "40px"
            }}
          >
            ✓
          </div>

          <h2 className="text-success">
            Payment Submitted Successfully!
          </h2>

          <p className="text-muted mt-3">
            Your payment details have been submitted successfully.
            Verification is pending.
          </p>

          <div className="booking-payment-details my-4">

            <p>
              <strong>Room:</strong> {booking.roomName}
            </p>

            <p>
              <strong>Booking ID:</strong> {booking.id}
            </p>

            <p>
              <strong>Amount:</strong>{" "}
              ₹{Number(booking.total).toLocaleString("en-IN")}
            </p>

            <p>
              <strong>Payment Status:</strong>{" "}
              <span className="text-warning">
                Verification Pending
              </span>
            </p>

          </div>

          <button
            className="btn btn-gold btn-lg w-100"
            onClick={() => navigate("/")}
          >
            Back to Home
          </button>

        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="form-card mx-auto text-center payment-card">

        <p className="section-subtitle">
          SECURE PAYMENT
        </p>

        <h2 className="section-title">
          Complete Your Payment
        </h2>

        <h3 className="gold-text my-3">
          Total Amount: ₹
          {Number(booking.total).toLocaleString("en-IN")}
        </h3>

        <div className="booking-payment-details my-3">

          <p>
            <strong>Room:</strong> {booking.roomName}
          </p>

          <p>
            <strong>Booking ID:</strong> {booking.id}
          </p>

          <p>
            <strong>Payment Status:</strong>{" "}
            {booking.payment || "Pending"}
          </p>

        </div>

        <div className="my-4 d-flex justify-content-center">
          <div className="p-3 bg-white rounded shadow-sm">

            <QRCodeSVG
              value={upiLink}
              size={200}
              level="H"
              includeMargin={true}
            />

          </div>
        </div>

        <p className="text-muted">
          Scan this QR code using Google Pay,
          PhonePe or Paytm.
        </p>

        <button
          className="btn btn-gold btn-lg w-100 mt-3"
          onClick={submitPayment}
          disabled={
            booking.payment === "Verification Pending" ||
            booking.payment === "Paid" ||
            booking.status === "Cancelled"
          }
        >
          I Have Made the Payment
        </button>

        <button
          className="btn btn-outline-secondary w-100 mt-2"
          onClick={() => navigate("/Rooms")}
        >
          Cancel Payment
        </button>
      </div>
    </div>
  );
}

export default Payment;

