const bcrypt = require('bcrypt');
const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // Update if your MySQL has a password
  database: 'luct database' // Make sure this matches your actual database name
});

const username = '';
const email = '';
const password = '';
const role = '';

bcrypt.hash(password, 10, (err, hash) => {
  if (err) throw err;

  db.query(
    'INSERT INTO users (username, email, password_hash, role) VALUES (?, ?, ?, ?)',
    [username, email, hash, role],
    (err, result) => {
      if (err) throw err;
      console.log('✅ User created with ID:', result.insertId);
      db.end();
    }
  );
});
