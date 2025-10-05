exports.getLecturers = (req, res) => {
  db.query(
    "SELECT user_id, username FROM users WHERE role = 'lecturer'",
    (err, results) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      res.json(results);
    }
  );
};
