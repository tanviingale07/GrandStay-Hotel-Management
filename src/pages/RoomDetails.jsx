import { Link, useParams } from "react-router-dom";
import { getRooms, getRoomDisplayStatus } from "../utils/storage";

function RoomDetails() {
  const { id } = useParams();

  const room = getRooms().find(
    (item) => String(item.id) === String(id)
  );

  if (!room) {
    return (
      <div className="container py-5 text-center">
        <h2>Room Not Found</h2>
        <Link to="/rooms" className="btn btn-gold mt-3">
          Back to Rooms
        </Link>
      </div>
    );
  }

  const roomStatus = getRoomDisplayStatus(room);

  return (
    <div className="container room-details-page py-5">
      <div className="mb-4">
        <Link to="/rooms" className="back-link">
          ← Back to Rooms
        </Link>
      </div>

      <div className="row g-5">
        <div className="col-lg-7">
          <img
            src={room.image}
            alt={room.name}
            className="room-details-image"
          />

          <div className="room-details-description mt-4">
            <p className="section-subtitle">ABOUT THIS ROOM</p>

            <h2>{room.name}</h2>
            <p><strong>Status:</strong> {roomStatus}</p>

            <p>{room.description}</p>

            <div className="room-meta mt-3">
              <span>{room.size}</span>
              <span>Maximum {room.capacity} Guests</span>
              <span>{room.location}</span>
            </div>
          </div>

          <div className="amenities-section mt-5">
            <h3>Room Amenities</h3>

            <div className="amenities-grid">
              {(room.amenities || []).map((amenity) => (
                <div className="amenity-item" key={amenity}>
                  <span className="amenity-check">✓</span>
                  {amenity}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="package-panel">
            <p className="section-subtitle">
              CHOOSE YOUR STAY
            </p>

            <h3>Available Packages</h3>

            {(room.packages || []).map((pkg) => (
              <div className="package-card" key={pkg.id}>
                <div className="d-flex justify-content-between gap-2">
                  <h5>{pkg.name}</h5>

                  {pkg.discount && (
                    <span className="discount-label">
                      {pkg.discount}
                    </span>
                  )}
                </div>

                <p className="text-muted mb-2">
                  {pkg.meals}
                </p>

                <div className="package-price">
                  {pkg.originalPrice > pkg.price && (
                    <del>
                      ₹{pkg.originalPrice.toLocaleString("en-IN")}
                    </del>
                  )}

                  <h4>
                    ₹{pkg.price.toLocaleString("en-IN")}
                  </h4>

                  <small>Per room / night</small>
                </div>

                {roomStatus === "Available" ? (
                  <Link to={`/booking/${room.id}?package=${pkg.id}&price=${pkg.price}`} className="btn btn-gold w-100 mt-3">Book This Package</Link>
                ) : (
                  <button className="btn btn-secondary w-100 mt-3" disabled>{roomStatus}</button>
                )}
              </div>
            ))}

            {(!room.packages || room.packages.length === 0) && (
              <p>No packages available for this room.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default RoomDetails;
