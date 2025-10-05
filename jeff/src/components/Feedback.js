// src/components/Feedback.js
import React, { useState } from 'react';
import axios from 'axios';

const Feedback = () => {
  const [formData, setFormData] = useState({
    studentId: '',
    course: '',
    lecturer: '',
    feedbackText: ''
  });

  const [status, setStatus] = useState({ success: null, message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.studentId || !formData.course || !formData.lecturer || !formData.feedbackText) {
      setStatus({ success: false, message: 'Please fill in all fields.' });
      return;
    }

    try {
      const response = await axios.post('http://localhost:3001/api/feedback', formData);
      setStatus({ success: true, message: 'Feedback submitted successfully!' });
      setFormData({ studentId: '', course: '', lecturer: '', feedbackText: '' });
    } catch (error) {
      console.error('Error submitting feedback:', error);
      setStatus({ success: false, message: 'Submission failed. Please try again.' });
    }
  };

  return (
    <div className="container mt-4">
      <h2>Submit Feedback</h2>
      <form onSubmit={handleSubmit} className="p-3 border rounded bg-light">
        <div className="mb-3">
          <label htmlFor="studentId" className="form-label">Student ID</label>
          <input
            type="text"
            className="form-control"
            id="studentId"
            name="studentId"
            value={formData.studentId}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="course" className="form-label">Course</label>
          <input
            type="text"
            className="form-control"
            id="course"
            name="course"
            value={formData.course}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="lecturer" className="form-label">Lecturer</label>
          <input
            type="text"
            className="form-control"
            id="lecturer"
            name="lecturer"
            value={formData.lecturer}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="feedbackText" className="form-label">Feedback</label>
          <textarea
            className="form-control"
            id="feedbackText"
            name="feedbackText"
            rows="4"
            value={formData.feedbackText}
            onChange={handleChange}
          ></textarea>
        </div>

        <button type="submit" className="btn btn-primary">Submit</button>

        {status.message && (
          <div className={`mt-3 alert ${status.success ? 'alert-success' : 'alert-danger'}`}>
            {status.message}
          </div>
        )}
      </form>
    </div>
  );
};

export default Feedback;
