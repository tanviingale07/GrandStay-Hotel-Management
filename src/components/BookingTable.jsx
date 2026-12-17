
import { useState } from "react";
import { getBookings, saveData } from "../utils/storage";

function BookingTable() {
  const [bookings, setBookings] = useState(getBookings());

  function updateStatus(id, status) {
    const updated = bookings.map(item =>
      item.id === id ? { ...item, status } : item
    );
    setBookings(updated);
    saveData("bookings", updated);
  }

  return (
    <div className="table-responsive">
      <table className="table table-bordered align-middle">
        <thead><tr>
          <th>Customer</th><th>Room</th><th>Dates</th>
          <th>Total</th><th>Status</th><th>Update</th>
        </tr></thead>
        <tbody>
          {bookings.map(item => (
            <tr key={item.id}>
              <td>{item.customerName}<br />{item.email}</td>
              <td>{item.roomName}</td>
              <td>{item.checkIn} to {item.checkOut}</td>
              <td>₹{item.total}</td>
              <td>{item.status}</td>
              <td>
                <select className="form-select form-select-sm"
                  value={item.status}
                  onChange={e => updateStatus(item.id, e.target.value)}>
                  <option>Pending</option>
                  <option>Confirmed</option>
                  <option>Checked-in</option>
                  <option>Checked-out</option>
                  <option>Cancelled</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BookingTable;
