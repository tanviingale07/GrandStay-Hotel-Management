
import { Link } from "react-router-dom";
import { getRooms } from "../utils/storage";
import RoomCard from "../components/RoomCard";

function Home() {
  const rooms = getRooms().slice(0, 3);

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1800",
      title: "Welcome to GrandStay Hotel",
      subtitle: "Luxury, comfort and unforgettable experiences."
    },
    {
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1800",
      title: "Relax in Luxury",
      subtitle: "Enjoy beautiful rooms and world-class hospitality."
    },
    {
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1800",
      title: "Your Perfect Getaway",
      subtitle: "Make every stay a memorable one."
    }
  ];


const gallery = [
  {
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900",
    title: "Luxury Bedroom",
    category: "Rooms"
  },

  {
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900",
    title: "Fine Dining",
    category: "Restaurant"
  },

  {
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=900",
    title: "Premium Suite",
    category: "Rooms"
  },

 
  {
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900",
    title: "Restaurant Interior",
    category: "Restaurant"
  },
  {
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=900",
    title: "Elegant Room",
    category: "Rooms"
  },
  {
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900",
    title: "Infinity Pool",
    category: "Facilities"
  },
  {
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900",
    title: "Dining Experience",
    category: "Restaurant"
  },
  {
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900",
    title: "GrandStay Experience",
    category: "Hotel"
  }
];


  const facilities = [
    { icon: "🏊", title: "Swimming Pool", desc: "Relax and enjoy our refreshing pool." },
    { icon: "💆", title: "Luxury Spa", desc: "Experience complete relaxation." },
    { icon: "🏋️", title: "Fitness Center", desc: "Stay active during your stay." },
    { icon: "📶", title: "Free Wi-Fi", desc: "Stay connected everywhere." },
    { icon: "🍽️", title: "Restaurant", desc: "Enjoy delicious dining experiences." },
    { icon: "🚗", title: "Free Parking", desc: "Convenient and secure parking." }
  ];

  return (
    <>
      {/* HERO CAROUSEL */}
      <div id="hotelCarousel" className="carousel slide" data-bs-ride="carousel">

        <div className="carousel-indicators">
          {slides.map((slide, index) => (
            <button
              key={index}
              type="button"
              data-bs-target="#hotelCarousel"
              data-bs-slide-to={index}
              className={index === 0 ? "active" : ""}
            />
          ))}
        </div>

        <div className="carousel-inner">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`carousel-item ${index === 0 ? "active" : ""}`}
            >
              <img
                src={slide.image}
                className="hero-image"
                alt={slide.title}
              />

              <div className="carousel-caption">
                <h1>{slide.title}</h1>
                <p>{slide.subtitle}</p>

                <Link to="/rooms" className="btn btn-gold btn-lg">
                  Book Now
                </Link>
              </div>
            </div>
          ))}
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#hotelCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" />
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#hotelCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" />
        </button>
      </div>

      {/* ABOUT SECTION */}
      <section className="container py-5 text-center">
        <p className="section-subtitle">WELCOME TO GRANDSTAY</p>

        <h2 className="section-title">
          A Perfect Place to Stay
        </h2>

        <p className="text-muted mx-auto home-description">
          Discover elegant rooms, excellent service and a peaceful
          atmosphere for your perfect holiday.
        </p>

        <Link to="/about" className="btn btn-outline-gold mt-3">
          Discover More
        </Link>
      </section>

      {/* FEATURED ROOMS */}
      <section className="container pb-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <p className="section-subtitle">OUR ACCOMMODATION</p>
            <h2 className="section-title">Featured Rooms</h2>
          </div>

          <Link to="/rooms" className="text-decoration-none gold-text">
            View All Rooms →
          </Link>
        </div>

        <div className="row g-4">
          {rooms.map(room => (
            <div className="col-md-4" key={room.id}>
              <RoomCard room={room} />
            </div>
          ))}
        </div>
      </section>

      {/* HOTEL GALLERY */}
      <section className="hotel-gallery-section py-5">
        <div className="container">
          <div className="text-center mb-5">
            <p className="section-subtitle">EXPLORE OUR HOTEL</p>
            <h2 className="section-title">Our Beautiful Gallery</h2>
            <p className="text-muted">
              Discover the beauty and elegance of GrandStay Hotel.
            </p>
          </div>

          <div className="row g-4">
            {gallery.map((item, index) => (
              <div className="col-md-6 col-lg-3" key={index}>
                <div className="gallery-card">
                  <img src={item.image} alt={item.title} />
                  <div className="gallery-overlay">
                    <h5>{item.title}</h5>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FACILITIES */}
      <section className="container py-5">
        <div className="text-center mb-5">
          <p className="section-subtitle">OUR SERVICES</p>
          <h2 className="section-title">Hotel Facilities</h2>
          <p className="text-muted">
            Everything you need for a comfortable stay.
          </p>
        </div>

        <div className="row g-4">
          {facilities.map((facility, index) => (
            <div className="col-md-4 col-lg-4" key={index}>
              <div className="facility-card text-center">
                <div className="facility-icon">
                  {facility.icon}
                </div>

                <h5>{facility.title}</h5>
                <p>{facility.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GOOGLE MAPS */}
      <section className="hotel-location-section py-5">
        <div className="container">
          <div className="text-center mb-4">
            <p className="section-subtitle">FIND US</p>
            <h2 className="section-title">Our Hotel Location</h2>
            <p className="text-muted">
              Visit GrandStay Hotel and experience luxury hospitality.
            </p>
          </div>

          <div className="hotel-map">
            <iframe
              title="GrandStay Hotel Location"
              src="https://www.google.com/maps?q=GrandStay%20Hotel%20Pune&output=embed"
              width="100%"
              height="400"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="text-center mt-4">
            <a
              href="https://www.google.com/maps/search/?api=1&query=GrandStay+Hotel+Pune"
              target="_blank"
              rel="noreferrer"
              className="btn btn-gold"
            >
              Get Directions →
            </a>
          </div>
        </div>
      </section>

      {/* FINAL BOOKING BANNER */}
      <section className="booking-banner text-center py-5">
        <div className="container">
          <h2>Experience Luxury Like Never Before</h2>
          <p>Book your perfect stay with GrandStay Hotel.</p>

          <Link to="/rooms" className="btn btn-gold btn-lg mt-3">
            Book Your Stay
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;
