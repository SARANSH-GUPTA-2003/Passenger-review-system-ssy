import React, { useState, useEffect } from 'react';
import AddReview from './components/AddReview';
import ReviewList from './components/ReviewList';
import './App.css';

function App() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/reviews');
      if (!response.ok) {
        throw new Error('Failed to fetch reviews');
      }
      const data = await response.json();
      setReviews(data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  const handleReviewAdded = () => {
    fetchReviews();
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Passenger Review System</h1>
      </header>
      <main>
        <AddReview onReviewAdded={handleReviewAdded} />
        <ReviewList reviews={reviews} />
      </main>
    </div>
  );
}

export default App;
