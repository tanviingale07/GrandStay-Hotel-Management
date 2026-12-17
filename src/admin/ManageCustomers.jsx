
import { useState } from "react";

function ManageCustomers() {
  const [customers, setCustomers] = useState(() =>
    JSON.parse(localStorage.getItem("customers") || "[]")
  );

  const [editing, setEditing] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: ""
  });

  function startEdit(customer) {
    setEditing(customer.email);

    setForm({
      name: customer.name || "",
      email: customer.email || "",
      phone: customer.phone || ""
    });
  }

  function save(e) {
    e.preventDefault();

    const name = form.name.trim();
    const phone = form.phone.trim();

    if (!/^[A-Za-z ]{2,50}$/.test(name)) {
      return alert("Enter a valid name.");
    }

    if (!/^[6-9][0-9]{9}$/.test(phone)) {
      return alert("Enter valid 10-digit phone number.");
    }

    const updated = customers.map((c) =>
      c.email === editing
        ? {
            ...c,
            name,
            phone
          }
        : c
    );

    setCustomers(updated);

    localStorage.setItem(
      "customers",
      JSON.stringify(updated)
    );

    // Update current logged-in customer details also
    const currentUser = JSON.parse(
      localStorage.getItem("currentUser") || "null"
    );

    if (currentUser && currentUser.email === editing) {
      localStorage.setItem(
        "currentUser",
        JSON.stringify({
          ...currentUser,
          name,
          phone
        })
      );
    }

    setEditing(null);

    setForm({
      name: "",
      email: "",
      phone: ""
    });

    alert("Customer updated successfully!");
  }

  function remove(email) {
    if (!window.confirm("Are you sure you want to delete this customer?")) {
      return;
    }

    const updated = customers.filter(
      (c) => c.email !== email
    );

    setCustomers(updated);

    localStorage.setItem(
      "customers",
      JSON.stringify(updated)
    );

    if (editing === email) {
      setEditing(null);
    }

    alert("Customer deleted successfully!");
  }

  return (
    <div>
      <h3 className="mb-4">Manage Customers</h3>

      {editing !== null && (
        <div className="card shadow-sm p-4 mb-4">
          <h5 className="mb-3">Edit Customer</h5>

          <form onSubmit={save}>
            <div className="row g-3">

              <div className="col-md-4">
                <label className="form-label">Customer Name</label>

                <input
                  type="text"
                  className="form-control"
                  value={form.name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      name: e.target.value
                    })
                  }
                  minLength="2"
                  maxLength="50"
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Email</label>

                <input
                  type="email"
                  className="form-control"
                  value={form.email}
                  disabled
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Phone Number</label>

                <input
                  type="tel"
                  className="form-control"
                  value={form.phone}
                  maxLength="10"
                  onChange={(e) =>
                    setForm({
                      ...form,
                      phone: e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 10)
                    })
                  }
                  required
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
              <th>Sr.No</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {customers.length > 0 ? (
              customers.map((c, index) => (
                <tr key={c.email || index}>
                  <td>{index + 1}</td>
                  <td>{c.name}</td>
                  <td>{c.email}</td>
                  <td>{c.phone}</td>

                  <td style={{ minWidth: "150px" }}>
                    <button
                      className="btn btn-sm btn-primary me-2"
                      onClick={() => startEdit(c)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => remove(c.email)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center">
                  No customers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManageCustomers;
