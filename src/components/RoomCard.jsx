
import { Link } from "react-router-dom";
import { getRoomDisplayStatus } from "../utils/storage";

function RoomCard({ room, isBooked }) {
  const startingPrice = room.packages?.length
    ? Math.min(
        ...room.packages.map(
          (p) => Number(p.price) || Infinity
        )
      )
    : room.price;

  // Use date-based availability from Rooms.jsx
  const originalStatus = getRoomDisplayStatus(room);

  const status = isBooked
    ? "Booked"
    : originalStatus === "Maintenance" ||
      originalStatus === "Not Available"
    ? originalStatus
    : "Available";

  return (
    <div className="card room-card h-100">

      <div className="room-card-image-wrapper">

        <img
          src={
            room.image ||
            "https://images.unsplash.com/photo-1611892440504-42a792e24d32"
          }
          className="room-image"
          alt={room.name}
        />

        <span className="room-status">
          {status}
        </span>

      </div>

      <div className="card-body d-flex flex-column">

        <p className="room-location">
          {room.location || "Pune, Maharashtra"}
        </p>

        <h4 className="room-card-title">
          {room.name}
        </h4>

        <div className="room-meta">
          <span>{room.size || "Comfortable room"}</span>
          <span>Up to {room.capacity} Guests</span>
        </div>

        <p className="room-description">
          {room.description}
        </p>

        <div className="room-amenities">
          {(room.amenities || []).slice(0, 4).map((a) => (
            <span key={a} className="amenity-tag">
              {a}
            </span>
          ))}
        </div>

        <div className="room-card-bottom mt-auto">

          <div>
            <small className="text-muted">
              Starting from
            </small>

            <h4 className="room-price">
              ₹
              {Number.isFinite(startingPrice)
                ? startingPrice.toLocaleString("en-IN")
                : "-"}
            </h4>

            <small className="text-muted">
              Per room / night
            </small>
          </div>

          {status === "Available" ? (
            <Link
              to={`/rooms/${room.id}`}
              className="btn btn-gold"
            >
              View Details
            </Link>
          ) : (
            <button
              className="btn btn-secondary"
              disabled
            >
              {status}
            </button>
          )}

        </div>
      </div>
    </div>
  );
}

export default RoomCard;
