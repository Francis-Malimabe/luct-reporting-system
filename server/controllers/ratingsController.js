const db = require('../config/db');

exports.submitRating = (req, res) => {
  const { lecturer_id, rating, comment } = req.body;

  if (!lecturer_id || !rating) {
    return res.status(400).json({ error: 'Lecturer and rating are required' });
  }

  db.query(
    'INSERT INTO ratings (lecturer_id, rating, comment) VALUES (?, ?, ?)',
    [lecturer_id, rating, comment],
    (err) => {
      if (err) {
        console.error('Rating error:', err);
        return res.status(500).json({ error: 'Database error' });
      }
      res.json({ message: 'Rating submitted successfully' });
    }
  );
};
