
import { useState } from "react";
import { getBookings, saveData } from "../utils/storage";
function PaymentManagement() {
  const [bookings, setBookings] = useState(() => getBookings());

  const [editing, setEditing] = useState(null);

  const [form, setForm] = useState({
    payment: "Pending",
    paymentMethod: "UPI",
    transactionId: ""
  });

  function startEdit(booking) {
    setEditing(booking.id);

    setForm({
      payment: booking.payment || "Pending",
      paymentMethod: booking.paymentMethod || "UPI",
      transactionId: booking.transactionId || ""
    });
  }

  function savePayment(e) {
    e.preventDefault();

    if (
      form.payment === "Paid" &&
      !form.transactionId.trim()
    ) {
      return alert("Enter transaction ID for verified payment.");
    }

    const updated = bookings.map((b) =>
      String(b.id) === String(editing)
        ? {
            ...b,
            payment: form.payment,
            paymentMethod: form.paymentMethod,
            transactionId: form.transactionId.trim()
          }
        : b
    );

    setBookings(updated);
    saveData("bookings", updated);

    setEditing(null);

    alert("Payment details updated successfully!");
  }

  return (
    <div>
      <h3 className="mb-4">Payment Management</h3>

      {editing !== null && (
        <div className="card shadow-sm p-4 mb-4">
          <h5 className="mb-3">Edit Payment Details</h5>

          <form onSubmit={savePayment}>
            <div className="row g-3">

              <div className="col-md-4">
                <label className="form-label">Payment Status</label>

                <select
                  className="form-select"
                  value={form.payment}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      payment: e.target.value
                    })
                  }
                >
                  <option>Pending</option>
                  <option>Verification Pending</option>
                  <option>Paid</option>
                  <option>Failed</option>
                  <option>Refunded</option>
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label">Payment Method</label>

                <select
                  className="form-select"
                  value={form.paymentMethod}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      paymentMethod: e.target.value
                    })
                  }
                >
                  <option>UPI</option>
                  <option>Cash</option>
                  <option>Credit Card</option>
                  <option>Debit Card</option>
                  <option>Net Banking</option>
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label">Transaction ID</label>

                <input
                  type="text"
                  className="form-control"
                  value={form.transactionId}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      transactionId: e.target.value
                    })
                  }
                  placeholder="Enter transaction ID"
                />
              </div>

            </div>

            <div className="mt-3">
              <button type="submit" className="btn btn-success me-2">
                Save Changes
              </button>

              <button
                type="button"
                className="btn btn-secondary"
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
              <th>Amount</th>
              <th>Payment Method</th>
              <th>Transaction ID</th>
              <th>Payment Status</th>
              <th>Action</th>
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
                    ₹{Number(b.total || 0).toLocaleString("en-IN")}
                  </td>

                  <td>{b.paymentMethod || "UPI"}</td>

                  <td>{b.transactionId || "-"}</td>

                  <td>
                    <span
                      className={`badge ${
                        b.payment === "Paid"
                          ? "bg-success"
                          : b.payment === "Failed"
                          ? "bg-danger"
                          : b.payment === "Refunded"
                          ? "bg-secondary"
                          : "bg-warning text-dark"
                      }`}
                    >
                      {b.payment || "Pending"}
                    </span>
                  </td>

                  <td>
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => startEdit(b)}
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="text-center">
                  No payment records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="text-muted small mt-3">
        Note: Update payment as Paid only after verifying the actual transaction.
      </p>
    </div>
  );
}

export default PaymentManagement;
