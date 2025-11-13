import React from 'react';

const ReviewList = ({ reviews }) => {
  return (
    <div className="review-list">
      <h2>Passenger Reviews</h2>
      {reviews.length === 0 ? (
        <p>No reviews yet. Be the first to add one!</p>
      ) : (
        reviews.map((review) => (
          <div key={review.id} className="review-card">
            <h3>{review.name}</h3>
            <div className="rating">
              {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
            </div>
            <p>{review.comment}</p>
            <small>{new Date(review.date).toLocaleDateString()}</small>
          </div>
        ))
      )}
    </div>
  );
};

export default ReviewList;
