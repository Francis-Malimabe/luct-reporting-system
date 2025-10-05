import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function RateLecturer() {
  const [lecturers, setLecturers] = useState([]);
  const [selectedLecturer, setSelectedLecturer] = useState('');
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    axios.get('http://localhost:5001/api/lecturers')
      .then(res => setLecturers(res.data))
      .catch(err => toast.error('Failed to load lecturers'));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedLecturer || rating === 0) {
      toast.error('Please select a lecturer and rating');
      return;
    }

    setLoading(true);
    try {
      await axios.post('http://localhost:5001/api/ratings', {
        lecturer_id: selectedLecturer,
        rating,
        comment
      });
      toast.success('Rating submitted!');
      setRating(0);
      setComment('');
      setSelectedLecturer('');
    } catch (error) {
      toast.error('Failed to submit rating');
      console.error('Rating error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '600px' }}>
      <h4 className="mb-4">⭐ Rate Your Lecturer</h4>
      <form onSubmit={handleSubmit}>
        <label htmlFor="lecturer">Lecturer</label>
        <select
          id="lecturer"
          className="form-control mb-3"
          value={selectedLecturer}
          onChange={e => setSelectedLecturer(e.target.value)}
        >
          <option value="">Select lecturer</option>
          {lecturers.map(l => (
            <option key={l.user_id} value={l.user_id}>{l.username}</option>
          ))}
        </select>

        <label>Rating</label>
        <div className="mb-3">
          {[1, 2, 3, 4, 5].map(num => (
            <span
              key={num}
              style={{
                fontSize: '1.5rem',
                cursor: 'pointer',
                color: num <= rating ? '#ffc107' : '#ccc'
              }}
              onClick={() => setRating(num)}
            >
              ★
            </span>
          ))}
        </div>

        <textarea
          className="form-control mb-3"
          placeholder="Optional comment"
          value={comment}
          onChange={e => setComment(e.target.value)}
        />

        <button type="submit" className="btn btn-primary w-100" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Rating'}
        </button>
      </form>
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
    </div>
  );
}

export default RateLecturer;
