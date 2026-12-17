
import { useEffect, useMemo, useState } from "react";
import RoomCard from "../components/RoomCard";
import { getRooms, getBookings } from "../utils/storage";

function Rooms() {
  const [search, setSearch] = useState("");
  const [roomType, setRoomType] = useState("All");
  const [rooms, setRooms] = useState(getRooms());
  const [bookings, setBookings] = useState(getBookings());

  useEffect(() => {
    const refresh = () => {
      setRooms(getRooms());
      setBookings(getBookings());
    };

    window.addEventListener("grandstay:data", refresh);
    window.addEventListener("storage", refresh);

    return () => {
      window.removeEventListener("grandstay:data", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  // Today's date
  const today = new Date();
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");

  // Check room availability for today
  const isRoomBooked = (roomId) => {
    return bookings.some((booking) =>
      String(booking.roomId) === String(roomId) &&
      String(booking.status).toLowerCase() !== "cancelled" &&
      booking.checkIn <= todayString &&
      booking.checkOut > todayString
    );
  };

  const roomTypes = [
    "All",
    ...new Set(rooms.map((r) => r.type).filter(Boolean))
  ];

  const filtered = useMemo(
    () =>
      rooms
        .filter(
          (r) =>
            (r.name || "").toLowerCase().includes(search.toLowerCase()) ||
            (r.type || "").toLowerCase().includes(search.toLowerCase())
        )
        .filter(
          (r) => roomType === "All" || r.type === roomType
        ),
    [rooms, search, roomType]
  );

  return (
    <div className="rooms-page">

      <section className="rooms-banner">
        <div className="container text-center">
          <p className="rooms-subtitle">GRANDSTAY HOTEL</p>
          <h1>Explore Our Rooms</h1>
          <p>Find the perfect room for your comfortable stay.</p>
          <div className="rooms-banner-location">
            Pune, Maharashtra
          </div>
        </div>
      </section>

      <section className="container py-5">

        <div className="rooms-heading">
          <div>
            <p className="section-subtitle">COMFORT MEETS LUXURY</p>
            <h2 className="section-title">Our Rooms</h2>
            <p className="text-muted">
              Choose your room and explore available packages.
            </p>
          </div>

          <div className="rooms-count">
            {filtered.length} Rooms
          </div>
        </div>

        <div className="rooms-filter">
          <div className="row g-3">

            <div className="col-md-7">
              <input
                className="form-control"
                placeholder="Search by room name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="col-md-5">
              <select
                className="form-select"
                value={roomType}
                onChange={(e) => setRoomType(e.target.value)}
              >
                {roomTypes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>

          </div>
        </div>

        <div className="row g-4 mt-2">

          {filtered.length ? (
            filtered.map((room) => (
              <div
                className="col-lg-4 col-md-6"
                key={room.id}
              >
                <RoomCard
                  room={room}
                  isBooked={isRoomBooked(room.id)}
                />
              </div>
            ))
          ) : (
            <div className="col-12">
              <div className="no-rooms">
                <h4>No rooms found</h4>
              </div>
            </div>
          )}

        </div>

      </section>
    </div>
  );
}

export default Rooms;
