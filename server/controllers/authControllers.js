const db = require('../config/db');
const bcrypt = require('bcrypt');

// 🔐 Login Handler
exports.login = (req, res) => {
  const { email, password } = req.body;

  // ✅ Validate input
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (results.length === 0) return res.status(401).json({ error: 'User not found' });

    const user = results[0];
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(401).json({ error: 'Incorrect password' });

    res.json({
      message: 'Login successful',
     user: {
  id: user.id, // ✅ Match the actual column name
  username: user.username,
  email: user.email,
  role: user.role
}

    });
  });
};

// 📝 Register Handler
exports.register = (req, res) => {
  const { username, email, password, role } = req.body;

  // ✅ Validate input
  if (!username || !email || !password || !role) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  bcrypt.hash(password, 10, (err, hash) => {
    if (err) return res.status(500).json({ error: 'Password hashing failed' });

    db.query(
      'INSERT INTO users (username, email, password_hash, role) VALUES (?, ?, ?, ?)',
      [username, email, hash, role],
      (err, result) => {
        if (err) {
          if (err.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ error: 'Email or username already exists' });
          }
          return console.error(' MySQL Error:', err);

        }

        res.json({
          message: 'User registered successfully',
          userId: result.insertId
        });
      }
    );
  });
};

// 🛠 Update Profile Handler
exports.updateProfile = (req, res) => {
  const { user_id, username, email, role } = req.body;

  // ✅ Validate input
  if (!user_id || !username || !email || !role) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  db.query(
    'UPDATE users SET username = ?, email = ?, role = ? WHERE user_id = ?',
    [username, email, role, user_id],
    (err) => {
      if (err) return res.status(500).json({ error: 'Update failed' });
      res.json({ message: 'Profile updated successfully' });
    }
  );
};
