
function Footer() {
  return (
    <footer className="hotel-footer mt-5">
      <div className="container py-5">

        <div className="row">

          {/* Left Side */}
          <div className="col-md-5 mb-3">
            <h3 className="text-warning">GrandStay Hotel</h3>

            <p>
              Experience luxury, comfort and unforgettable hospitality
              with us.
            </p>
          </div>

          {/* Right Side */}
          <div className="col-md-4 ms-auto text-md-end">
            <h5>Contact Us</h5>
            <p>9423978030 | Pune</p>
          </div>

        </div>

        <hr />

        <p className="text-center mb-0">
          © 2026 GrandStay Hotel. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;
