
import { useEffect, useState } from "react";
import {
  getBookings,
  getCurrentUser,
  saveData,
  readData
} from "../utils/storage";

function CustomerReviews() {
  const user = getCurrentUser();

  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [bookingId, setBookingId] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    setBookings(getBookings());
    setReviews(readData("reviews", []));
  }, []);

  const myBookings = bookings.filter((b) => {
    return (
      b.email === user?.email &&
      b.status === "Checked-out" &&
      b.actualCheckIn &&
      b.actualCheckOut &&
      new Date(b.actualCheckOut) > new Date(b.actualCheckIn)
    );
  });

  const myReviews = reviews.filter(
    (r) => r.customerEmail === user?.email
  );

  function submitReview(e) {
    e.preventDefault();

    if (!user) {
      alert("Please login first.");
      return;
    }

    if (!bookingId) {
      alert("Please select a completed booking.");
      return;
    }

    const selectedBooking = myBookings.find(
      (b) => String(b.id) === String(bookingId)
    );

    if (!selectedBooking) {
      alert("Review is allowed only after actual check-out.");
      return;
    }

    if (comment.trim().length < 5) {
      alert("Review must contain at least 5 characters.");
      return;
    }

    if (!Number.isInteger(Number(rating)) || rating < 1 || rating > 5) {
      alert("Please select a valid rating.");
      return;
    }

    const alreadyReviewed = reviews.find(
      (r) =>
        String(r.bookingId) === String(bookingId) &&
        String(r.id) !== String(editId)
    );

    if (alreadyReviewed) {
      alert("You have already reviewed this booking.");
      return;
    }

    let updatedReviews;

    if (editId !== null) {
      const existingReview = reviews.find(
        (r) =>
          String(r.id) === String(editId) &&
          r.customerEmail === user.email
      );

      if (!existingReview) {
        alert("You cannot edit this review.");
        return;
      }

      updatedReviews = reviews.map((r) =>
        String(r.id) === String(editId)
          ? {
              ...r,
              rating: Number(rating),
              comment: comment.trim()
            }
          : r
      );
    } else {
      const newReview = {
        id: Date.now().toString(),
        bookingId: String(bookingId),
        customerName: user.name || user.email,
        customerEmail: user.email,
        rating: Number(rating),
        comment: comment.trim(),
        date: new Date().toLocaleDateString("en-IN")
      };

      updatedReviews = [...reviews, newReview];
    }

    setReviews(updatedReviews);
    saveData("reviews", updatedReviews);

    resetForm();

    alert(editId !== null ? "Review updated!" : "Review submitted!");
  }

  function editReview(review) {
    const booking = myBookings.find(
      (b) => String(b.id) === String(review.bookingId)
    );

    if (!booking || review.customerEmail !== user?.email) {
      alert("You cannot edit this review.");
      return;
    }

    setEditId(review.id);
    setBookingId(String(review.bookingId));
    setRating(review.rating);
    setComment(review.comment);
  }

  function deleteReview(id) {
    if (!window.confirm("Delete your review?")) {
      return;
    }

    const updated = reviews.filter(
      (r) =>
        !(
          String(r.id) === String(id) &&
          r.customerEmail === user?.email
        )
    );

    setReviews(updated);
    saveData("reviews", updated);

    if (String(editId) === String(id)) {
      resetForm();
    }
  }

  function resetForm() {
    setBookingId("");
    setRating(5);
    setComment("");
    setEditId(null);
  }

  if (!user) {
    return (
      <div className="container py-5">
        <div className="alert alert-warning">
          Please login to submit a review.
        </div>
      </div>
    );
  }

  const reviewedBookingIds = myReviews.map(
    (r) => String(r.bookingId)
  );

  const unreviewedBookings = myBookings.filter(
    (b) => !reviewedBookingIds.includes(String(b.id))
  );

  return (
    <div className="container py-5">
      <h2 className="section-title">Customer Reviews</h2>

      <p className="text-muted">
        Share your experience at GrandStay Hotel.
      </p>

      <div className="card shadow-sm p-4 my-4">
        <h4>{editId !== null ? "Edit Review" : "Write a Review"}</h4>

        {myBookings.length === 0 ? (
          <p className="text-muted">
            You can submit a review after your actual check-out is completed.
          </p>
        ) : (
          <form onSubmit={submitReview}>
            <label className="form-label">
              Select Completed Booking
            </label>

            <select
              className="form-select mb-3"
              value={bookingId}
              onChange={(e) => setBookingId(e.target.value)}
              required
              disabled={editId !== null}
            >
              <option value="">Select Booking</option>

              {(editId !== null ? myBookings : unreviewedBookings).map((b) => (
                <option key={b.id} value={String(b.id)}>
                  {b.roomName} - Booking #{b.id}
                </option>
              ))}
            </select>

            {editId === null && unreviewedBookings.length === 0 && (
              <p className="text-success">
                You have already reviewed all your completed bookings.
              </p>
            )}

            <label className="form-label">Your Rating</label>

            <div className="mb-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  className="btn p-1"
                  onClick={() => setRating(star)}
                  style={{
                    color: star <= rating ? "#f5a623" : "#ccc",
                    fontSize: "30px"
                  }}
                >
                  ★
                </button>
              ))}

              <span className="ms-2">{rating}/5</span>
            </div>

            <label className="form-label">Your Experience</label>

            <textarea
              className="form-control mb-3"
              rows="4"
              placeholder="Write your experience..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              minLength="5"
              maxLength="500"
              required
            />

            <button
              className="btn btn-gold me-2"
              type="submit"
              disabled={
                editId === null &&
                unreviewedBookings.length === 0
              }
            >
              {editId !== null ? "Update Review" : "Submit Review"}
            </button>

            {editId !== null && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </form>
        )}
      </div>

      <h4 className="mb-3">
        My Reviews ({myReviews.length})
      </h4>

      {myReviews.length === 0 ? (
        <p className="text-muted">No reviews submitted yet.</p>
      ) : (
        myReviews.map((r) => (
          <div className="card p-3 mb-3 shadow-sm" key={r.id}>
            <div className="d-flex justify-content-between">
              <strong>{r.customerName}</strong>
              <span className="text-muted">{r.date}</span>
            </div>

            <div className="text-warning fs-4">
              {"★".repeat(Number(r.rating))}
              {"☆".repeat(5 - Number(r.rating))}
            </div>

            <p>{r.comment}</p>

            <div>
              <button
                className="btn btn-sm btn-primary me-2"
                onClick={() => editReview(r)}
              >
                Edit
              </button>

              <button
                className="btn btn-sm btn-danger"
                onClick={() => deleteReview(r.id)}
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

export default CustomerReviews;
