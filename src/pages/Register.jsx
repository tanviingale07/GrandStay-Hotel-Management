
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  });

  function handleRegister(e) {
    e.preventDefault();

    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();
    const phone = form.phone.trim();
    const password = form.password;

    if (!/^[a-zA-Z ]{2,50}$/.test(name)) {
      alert("Enter a valid name. Numbers are not allowed.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      alert("Enter a valid email address.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      alert("Enter a valid 10-digit mobile number.");
      return;
    }

    if (password.length < 8) {
      alert("Password must contain at least 8 characters.");
      return;
    }

    const customers = JSON.parse(
      localStorage.getItem("customers") || "[]"
    );

    const exists = customers.some(
      user => user.email.toLowerCase() === email
    );

    if (exists) {
      alert("Email is already registered.");
      return;
    }

    const newCustomer = {
      name,
      email,
      phone,
      password
    };

    localStorage.setItem(
      "customers",
      JSON.stringify([...customers, newCustomer])
    );

    alert("Registration successful. Please login.");

    navigate("/login");
  }

  return (
    <div className="container py-5">
      <div className="form-card mx-auto auth-card">

        <h2 className="section-title text-center">
          Create Account
        </h2>

        <p className="text-muted text-center">
          Join GrandStay Hotel
        </p>

        <form onSubmit={handleRegister}>

          <div className="mb-3">
            <label className="form-label">Full Name</label>

            <input
              type="text"
              className="form-control"
              required
              autoComplete="name"
              value={form.name}
              onChange={e =>
                setForm({ ...form, name: e.target.value })
              }
              minLength="2"
              maxLength="50"
              pattern="[A-Za-z ]+"
              title="Only letters and spaces are allowed."
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>

            <input
              type="email"
              className="form-control"
              required
              autoComplete="email"
              value={form.email}
              onChange={e =>
                setForm({ ...form, email: e.target.value })
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Phone</label>

            <input
              type="tel"
              className="form-control"
              required
              autoComplete="tel"
              pattern="[6-9][0-9]{9}"
              maxLength="10"
              value={form.phone}
              onChange={e =>
                setForm({
                  ...form,
                  phone: e.target.value.replace(/\D/g, "").slice(0, 10)
                })
              }
              title="Enter a valid 10-digit mobile number."
            />
          </div>

          <div className="mb-4">
            <label className="form-label">Password</label>

            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                className="form-control"
                required
                autoComplete="new-password"
                minLength="8"
                maxLength="30"
                value={form.password}
                onChange={e =>
                  setForm({ ...form, password: e.target.value })
                }
                title="Password must contain at least 8 characters."
              />

              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-gold w-100 btn-lg"
          >
            Register
          </button>

        </form>

        <p className="text-center mt-4">
          Already registered? <Link to="/login">Login</Link>
        </p>

      </div>
    </div>
  );
}

export default Register;
