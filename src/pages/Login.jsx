
import { useState } from "react";
import {
  Link,
  useNavigate,
  useLocation
} from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

const STAFF = {
  admin: {
    email: "admin@gmail.com",
    password: "Admin@123",
    name: "GrandStay Admin",
    role: "Admin"
  },
  receptionist: {
    email: "reception@gmail.com",
    password: "Reception@123",
    name: "GrandStay Receptionist",
    role: "Receptionist"
  }
};

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "Customer"
  });

  const [clickCount, setClickCount] = useState(0);
  const [showPassword, setShowPassword] = useState(false);

  function revealStaff() {
    setClickCount((prev) => prev + 1);
  }

  function handleLogin(e) {
    e.preventDefault();

    const email = form.email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return alert("Enter a valid email.");
    }

    if (form.password.length < 6) {
      return alert("Password must contain at least 6 characters.");
    }

    if (form.role !== "Customer") {
      const staff =
        form.role === "Admin"
          ? STAFF.admin
          : STAFF.receptionist;

      if (
        email !== staff.email ||
        form.password !== staff.password
      ) {
        return alert("Invalid username or password.");
      }

      localStorage.setItem(
        "currentUser",
        JSON.stringify(staff)
      );

      window.dispatchEvent(new Event("grandstay:auth"));

      navigate(
        form.role === "Admin" ? "/admin" : "/receptionist",
        { replace: true }
      );

      return;
    }

    const customers = JSON.parse(
      localStorage.getItem("customers") || "[]"
    );

    const customer = customers.find(
      (u) =>
        u.email.toLowerCase() === email &&
        u.password === form.password
    );

    if (!customer) {
      return alert("Please register first or check your login details.");
    }

    const logged = {
      name: customer.name,
      email: customer.email,
      phone: customer.phone || "",
      role: "Customer"
    };

    localStorage.setItem(
      "currentUser",
      JSON.stringify(logged)
    );

    window.dispatchEvent(new Event("grandstay:auth"));

    alert("Customer login successful!");

    const redirectTo = location.state?.from || "/";

    navigate(redirectTo, { replace: true });
  }

  return (
    <div className="container py-5">
      <div className="form-card mx-auto auth-card">

        <h2
          className="section-title text-center"
          onClick={revealStaff}
          style={{ cursor: "pointer" }}
        >
          Welcome Back
        </h2>

        <p className="text-muted text-center">
          Login to GrandStay Hotel
        </p>

        <form onSubmit={handleLogin}>

          <div className="mb-3">
            <label className="form-label">Login As</label>

            <select
              className="form-select"
              value={form.role}
              onChange={(e) =>
                setForm({
                  ...form,
                  role: e.target.value
                })
              }
            >
              <option>Customer</option>

              {clickCount >= 3 && (
                <option>Receptionist</option>
              )}

              {clickCount >= 5 && (
                <option>Admin</option>
              )}
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">
              Email / Username
            </label>

            <input
              type="email"
              className="form-control"
              required
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value
                })
              }
            />
          </div>

          <div className="mb-4">
            <label className="form-label">Password</label>

            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                className="form-control"
                minLength="6"
                required
                value={form.password}
                onChange={(e) =>
                  setForm({
                    ...form,
                    password: e.target.value
                  })
                }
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
            Login
          </button>

        </form>

        <p className="text-center mt-4">
          New customer?{" "}
          <Link to="/register">Register here</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
