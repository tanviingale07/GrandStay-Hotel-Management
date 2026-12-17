
import { useState } from "react";

function ManageStaff() {
  const [staff, setStaff] = useState(() =>
    JSON.parse(localStorage.getItem("staff") || "[]")
  );

  const [name, setName] = useState("");
  const [role, setRole] = useState("Receptionist");
  const [editId, setEditId] = useState(null);

  // Save or update staff
  function saveStaff(e) {
    e.preventDefault();

    if (name.trim().length < 2) {
      alert("Enter a valid staff name.");
      return;
    }

    let updatedStaff;

    if (editId) {
      updatedStaff = staff.map(item =>
        item.id === editId
          ? { ...item, name: name.trim(), role }
          : item
      );
    } else {
      const newStaff = {
        id: Date.now(),
        name: name.trim(),
        role: role
      };

      updatedStaff = [...staff, newStaff];
    }

    setStaff(updatedStaff);
    localStorage.setItem("staff", JSON.stringify(updatedStaff));

    resetForm();
    alert(editId ? "Staff updated successfully!" : "Staff added successfully!");
  }

  // Edit staff
  function editStaff(item) {
    setEditId(item.id);
    setName(item.name);
    setRole(item.role);
  }

  // Delete staff
  function deleteStaff(id) {
    if (!window.confirm("Remove this staff member?")) {
      return;
    }

    const updatedStaff = staff.filter(
      item => item.id !== id
    );

    setStaff(updatedStaff);
    localStorage.setItem("staff", JSON.stringify(updatedStaff));

    if (editId === id) {
      resetForm();
    }
  }

  // Reset form
  function resetForm() {
    setName("");
    setRole("Receptionist");
    setEditId(null);
  }

  return (
    <div>
      <h3>Manage Staff</h3>

      {/* Staff Form */}
      <form onSubmit={saveStaff} className="row g-3 my-3">

        <div className="col-md-6">
          <label className="form-label">Staff Name</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter staff name"
            value={name}
            minLength="2"
            required
            onChange={e => setName(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <label className="form-label">Staff Role</label>
          <select
            className="form-select"
            value={role}
            onChange={e => setRole(e.target.value)}
          >
            <option>Receptionist</option>
            <option>Manager</option>
            <option>Housekeeping</option>
          </select>
        </div>

        <div className="col-md-2">
          <label className="form-label">&nbsp;</label>
          <button type="submit" className="btn btn-gold w-100">
            {editId ? "Update" : "Add Staff"}
          </button>
        </div>

        {editId && (
          <div className="col-12">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={resetForm}
            >
              Cancel Edit
            </button>
          </div>
        )}

      </form>

      <hr />

      {/* Staff List */}
      <h5>All Staff ({staff.length})</h5>

      {staff.length === 0 ? (
        <p className="text-muted">No staff members added yet.</p>
      ) : (
        staff.map(item => (
          <div
            key={item.id}
            className="d-flex justify-content-between align-items-center border rounded p-3 mb-2"
          >
            <div>
              <strong>{item.name}</strong>
              <p className="mb-0 text-muted">{item.role}</p>
            </div>

            <div>
              <button
                className="btn btn-sm btn-primary me-2"
                onClick={() => editStaff(item)}
              >
                Edit
              </button>

              <button
                className="btn btn-sm btn-danger"
                onClick={() => deleteStaff(item.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default ManageStaff;
