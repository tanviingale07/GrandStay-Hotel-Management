
import { useState } from "react";
import { getRooms, saveData } from "../utils/storage";

const roomTypes = [
  "Standard", "Deluxe", "Grande", "Premium",
  "Luxury", "Suite", "Family"
];

const amenitiesList = [
  "Dinner", "Breakfast", "Free Wi-Fi",
  "TV", "AC", "Private Bathroom"
];

// Create a new package
function blankPackage() {
  return {
    id: `pkg-${Date.now()}-${Math.random()}`,
    name: "Room Only",
    originalPrice: "",
    price: "",
    meals: "No meals included"
  };
}

// Create a new room
function blankRoom() {
  return {
    name: "",
    type: "Standard",
    size: "",
    price: "",
    capacity: 2,
    status: "Available",
    location: "Pune, Maharashtra",
    image: "",
    description: "",
    amenities: [
      "Free Wi-Fi",
      "TV",
      "AC",
      "Private Bathroom"
    ],
    packages: [
      {
        ...blankPackage(),
        name: "Room Only",
        meals: "Normal room stay"
      },
      {
        ...blankPackage(),
        name: "Breakfast & Dinner Package",
        meals: "Dinner, breakfast, free Wi-Fi, TV, AC"
      }
    ]
  };
}

function ManageRooms() {
  const [rooms, setRooms] = useState(getRooms());
  const [form, setForm] = useState(blankRoom());
  const [editId, setEditId] = useState(null);

  // Update room form fields
  function change(key, value) {
    setForm({
      ...form,
      [key]: value
    });
  }

  // Add or remove room facilities
  function updateAmenity(value) {
    const updatedAmenities = form.amenities.includes(value)
      ? form.amenities.filter(item => item !== value)
      : [...form.amenities, value];

    change("amenities", updatedAmenities);
  }

  // Update package fields
  function updatePackage(index, key, value) {
    const updatedPackages = [...form.packages];

    updatedPackages[index] = {
      ...updatedPackages[index],
      [key]: value
    };

    change("packages", updatedPackages);
  }

  // Reset form
  function resetForm() {
    setForm(blankRoom());
    setEditId(null);
  }

  // Save room
  function saveRoom(e) {
    e.preventDefault();

    if (
      !form.name.trim() ||
      Number(form.price) <= 0 ||
      !Number.isInteger(Number(form.capacity)) ||
      Number(form.capacity) < 1 ||
      Number(form.capacity) > 20
    ) {
      alert("Enter valid room details.");
      return;
    }

    if (form.packages.length === 0) {
      alert("Add at least one package.");
      return;
    }

    const invalidPackage = form.packages.some(pkg =>
      !pkg.name.trim() ||
      Number(pkg.price) <= 0 ||
      Number(pkg.originalPrice) <= 0 ||
      Number(pkg.price) > Number(pkg.originalPrice)
    );

    if (invalidPackage) {
      alert("Please enter valid package prices.");
      return;
    }

    const roomData = {
      ...form,
      name: form.name.trim(),
      price: Number(form.price),
      capacity: Number(form.capacity),
      location: "Pune, Maharashtra",

      packages: form.packages.map(pkg => ({
        ...pkg,
        originalPrice: Number(pkg.originalPrice),
        price: Number(pkg.price)
      })),

      id: editId || String(Date.now())
    };

    let updatedRooms;

    if (editId) {
      updatedRooms = rooms.map(room =>
        String(room.id) === String(editId)
          ? roomData
          : room
      );
    } else {
      updatedRooms = [...rooms, roomData];
    }

    setRooms(updatedRooms);
    saveData("rooms", updatedRooms);

    alert(editId ? "Room updated successfully!" : "Room added successfully!");

    resetForm();
  }

  // Edit room
  function editRoom(room) {
    setForm({
      ...blankRoom(),
      ...room,
      amenities: room.amenities || [],
      packages: room.packages?.length
        ? room.packages.map(pkg => ({ ...pkg }))
        : [blankPackage()]
    });

    setEditId(room.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  // Delete room
  function deleteRoom(id) {
    if (!window.confirm("Are you sure you want to delete this room?")) {
      return;
    }

    const updatedRooms = rooms.filter(
      room => String(room.id) !== String(id)
    );

    setRooms(updatedRooms);
    saveData("rooms", updatedRooms);

    if (String(editId) === String(id)) {
      resetForm();
    }
  }

  return (
    <div>
      <h3>Manage Rooms</h3>

      <form onSubmit={saveRoom} className="row g-3 my-3">

        {/* Room Information */}
        <div className="col-12">
          <h5 className="gold-text">Room Information</h5>
        </div>

        <div className="col-md-6">
          <label className="form-label">Room Name</label>
          <input
            className="form-control"
            value={form.name}
            maxLength="60"
            required
            onChange={e => change("name", e.target.value)}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Room Type</label>
          <select
            className="form-select"
            value={form.type}
            onChange={e => change("type", e.target.value)}
          >
            {roomTypes.map(type => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </div>

        <div className="col-md-3">
          <label className="form-label">Base Price (₹)</label>
          <input
            type="number"
            min="1"
            required
            className="form-control"
            value={form.price}
            onChange={e => change("price", e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <label className="form-label">Guest Capacity</label>
          <input
            type="number"
            min="1"
            max="20"
            required
            className="form-control"
            value={form.capacity}
            onChange={e => change("capacity", e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <label className="form-label">Room Size</label>
          <input
            className="form-control"
            placeholder="300 sq ft"
            value={form.size}
            onChange={e => change("size", e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <label className="form-label">Room Status</label>
          <select
            className="form-select"
            value={form.status}
            onChange={e => change("status", e.target.value)}
          >
            <option>Available</option>
            <option>Not Available</option>
            <option>Booked</option>
          </select>
        </div>

        <div className="col-12">
          <label className="form-label">Image URL</label>
          <input
            type="url"
            className="form-control"
            placeholder="https://..."
            value={form.image}
            onChange={e => change("image", e.target.value)}
          />
        </div>

        <div className="col-12">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            rows="3"
            maxLength="500"
            value={form.description}
            onChange={e => change("description", e.target.value)}
          />
        </div>

        {/* Room Facilities */}
        <div className="col-12">
          <h5 className="gold-text">Room Facilities</h5>

          <div className="d-flex flex-wrap gap-3">
            {amenitiesList.map(item => (
              <label key={item} className="form-check">
                <input
                  type="checkbox"
                  className="form-check-input me-1"
                  checked={form.amenities.includes(item)}
                  onChange={() => updateAmenity(item)}
                />
                {item}
              </label>
            ))}
          </div>
        </div>

        {/* Room Packages */}
        <div className="col-12 d-flex justify-content-between align-items-center">
          <h5 className="gold-text">Room Packages</h5>

          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={() =>
              change("packages", [...form.packages, blankPackage()])
            }
          >
            + Add Package
          </button>
        </div>

        {form.packages.map((pkg, index) => (
          <div className="col-12" key={pkg.id || index}>
            <div className="card shadow-sm">
              <div className="card-body">

                <div className="d-flex justify-content-between mb-3">
                  <h6>Package {index + 1}</h6>

                  <button
                    type="button"
                    className="btn btn-sm btn-danger"
                    disabled={form.packages.length === 1}
                    onClick={() =>
                      change(
                        "packages",
                        form.packages.filter((_, i) => i !== index)
                      )
                    }
                  >
                    Remove
                  </button>
                </div>

                <div className="row g-3">

                  <div className="col-md-4">
                    <label className="form-label">Package Name</label>
                    <input
                      className="form-control"
                      required
                      value={pkg.name}
                      onChange={e =>
                        updatePackage(index, "name", e.target.value)
                      }
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Original Price</label>
                    <input
                      type="number"
                      min="1"
                      required
                      className="form-control"
                      value={pkg.originalPrice}
                      onChange={e =>
                        updatePackage(index, "originalPrice", e.target.value)
                      }
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Offer Price</label>
                    <input
                      type="number"
                      min="1"
                      required
                      className="form-control"
                      value={pkg.price}
                      onChange={e =>
                        updatePackage(index, "price", e.target.value)
                      }
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label">Package Includes</label>
                    <input
                      className="form-control"
                      placeholder="Breakfast, dinner, Wi-Fi, TV, AC"
                      value={pkg.meals}
                      onChange={e =>
                        updatePackage(index, "meals", e.target.value)
                      }
                    />
                  </div>

                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Save Button */}
        <div className="col-12">
          <button type="submit" className="btn btn-gold btn-lg">
            {editId ? "Update Room" : "Add Room"}
          </button>

          {editId && (
            <button
              type="button"
              className="btn btn-secondary ms-2"
              onClick={resetForm}
            >
              Cancel Edit
            </button>
          )}
        </div>

      </form>

      <hr />

      {/* All Rooms Table */}
      <h5>All Rooms ({rooms.length})</h5>

      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">

          <thead className="table-dark">
            <tr>
              <th>Room</th>
              <th>Type</th>
              <th>Price</th>
              <th>Packages</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {rooms.map(room => (
              <tr key={room.id}>
                <td>{room.name}</td>
                <td>{room.type}</td>
                <td>₹{room.price}</td>
                <td>{room.packages?.length || 0}</td>
                <td>{room.status}</td>

                <td>
                  <button
                    className="btn btn-sm btn-primary me-2"
                    onClick={() => editRoom(room)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => deleteRoom(room.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {rooms.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center">
                  No rooms available.
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
}

export default ManageRooms;
