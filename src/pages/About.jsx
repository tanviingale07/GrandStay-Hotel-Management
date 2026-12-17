
import { Link } from "react-router-dom";

function About() {
  return (
    <div className="container py-5">
      <div className="row align-items-center g-5">
        <div className="col-md-6">
          <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945"
            className="img-fluid rounded-4 shadow"
            alt="GrandStay Hotel"
          />
        </div>

        <div className="col-md-6">
          <p className="section-subtitle">ABOUT OUR HOTEL</p>
          <h1 className="section-title">Welcome to GrandStay</h1>

          <p className="text-muted">
            GrandStay Hotel offers a perfect combination of luxury,
            comfort and excellent hospitality.
          </p>

          <p className="text-muted">
            Our hotel provides beautifully designed rooms, friendly
            staff, delicious food and a relaxing atmosphere.
            We aim to make every guest feel special.
          </p>

          <div className="row mt-4">
            <div className="col-6">
              <h3 className="gold-text">24/7</h3>
              <p>Guest Support</p>
            </div>
            <div className="col-6">
              <h3 className="gold-text">100%</h3>
              <p>Guest Comfort</p>
            </div>
          </div>

          <Link to="/rooms" className="btn btn-gold mt-3">
            Explore Our Rooms
          </Link>
        </div>
      </div>
    </div>
  );
}

export default About;
