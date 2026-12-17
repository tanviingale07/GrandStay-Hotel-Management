
import initialRooms from "../data/initialRooms";

export function readData(key, fallback = []) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));

  window.dispatchEvent(
    new CustomEvent("grandstay:data", { detail: { key } })
  );
}

export function getRooms() {
  const saved = readData("rooms", null);
  return saved || initialRooms;
}

export function getBookings() {
  return readData("bookings", []);
}

export function getCurrentUser() {
  return readData("currentUser", null);
}

// Check whether a room is booked on a particular date
export function isRoomBooked(roomId, date = new Date().toISOString().split("T")[0]) {
  return getBookings().some((booking) => {
    const status = String(booking.status || "").toLowerCase();

    return (
      String(booking.roomId) === String(roomId) &&
      !["cancelled", "checked-out"].includes(status) &&
      booking.checkIn <= date &&
      booking.checkOut > date
    );
  });
}

// Get room status for today's date
export function getRoomDisplayStatus(room) {
  const roomStatus = String(room.status || "").toLowerCase();

  if (
    roomStatus === "not available" ||
    roomStatus === "maintenance"
  ) {
    return "Not Available";
  }

  if (isRoomBooked(room.id)) {
    return "Booked";
  }

  return "Available";
}
