
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("currentUser") || "null")
  );

  const navigate = useNavigate();

  useEffect(() => {
    const syncUser = () => {
      setUser(
        JSON.parse(localStorage.getItem("currentUser") || "null")
      );
    };

    window.addEventListener("storage", syncUser);
    window.addEventListener("grandstay:auth", syncUser);

    return () => {
      window.removeEventListener("storage", syncUser);
      window.removeEventListener("grandstay:auth", syncUser);
    };
  }, []);

  function logout() {
    localStorage.removeItem("currentUser");
    setUser(null);

    window.dispatchEvent(new Event("grandstay:auth"));
    navigate("/");
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark hotel-navbar sticky-top">
      <div className="container">

        <Link className="navbar-brand fw-bold fs-3" to="/">
          GrandStay
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#hotelNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="hotelNav">

          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">

            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/rooms">Rooms</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contact">Contact</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/reviews">
                Reviews
              </Link>
            </li>

            {!user ? (
              <>
                <li className="nav-item">
                  <Link className="btn btn-outline-light" to="/register">
                    Register
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="btn btn-gold" to="/login">
                    Login
                  </Link>
                </li>
              </>
            ) : (
              <>

                {/* Customer My Bookings */}
                {user.role === "Customer" && (
                  <li className="nav-item">
                    <Link className="nav-link" to="/my-bookings">
                      My Bookings
                    </Link>
                  </li>
                )}

                {/* Admin Dashboard */}
                {user.role === "Admin" && (
                  <li className="nav-item">
                    <Link className="nav-link" to="/admin">
                      Dashboard
                    </Link>
                  </li>
                )}

                {/* Receptionist Dashboard */}
                {user.role === "Receptionist" && (
                  <li className="nav-item">
                    <Link className="nav-link" to="/receptionist">
                      Dashboard
                    </Link>
                  </li>
                )}

                <li className="nav-item">
                  <button
                    className="btn btn-outline-light"
                    onClick={logout}
                  >
                    Logout
                  </button>
                </li>

              </>
            )}

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
