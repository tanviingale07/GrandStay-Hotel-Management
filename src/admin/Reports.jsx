
function Reports() {
  const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");

  const confirmed = bookings.filter(
    item => ["Confirmed", "Checked-in", "Checked-out"].includes(item.status)
  );

  const revenue = confirmed.reduce(
    (sum, item) => sum + (item.payment === "Paid" ? item.total : 0), 0
  );

  return (
    <>
      <h3 className="mb-4">Hotel Reports</h3>
      <div className="row g-3">
        <div className="col-md-4">
          <div className="stat-card">
            <h6>Total Bookings</h6>
            <h2>{bookings.length}</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stat-card">
            <h6>Confirmed Bookings</h6>
            <h2>{confirmed.length}</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stat-card">
            <h6>Recorded Paid Revenue</h6>
            <h2>₹{revenue}</h2>
          </div>
        </div>
      </div>

      <button className="btn btn-gold mt-4"
        onClick={() => window.print()}>
        Print Report
      </button>
    </>
  );
}

export default Reports;
