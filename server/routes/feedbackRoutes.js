app.post('/api/feedback', (req, res) => {
  const { studentId, course, lecturer, feedbackText } = req.body;
  const query = 'INSERT INTO feedback (student_id, course, lecturer, feedback_text) VALUES (?, ?, ?, ?)';
  db.query(query, [studentId, course, lecturer, feedbackText], (err, result) => {
    if (err) return res.status(500).send('Database error');
    res.send('Feedback saved');
  });
});
