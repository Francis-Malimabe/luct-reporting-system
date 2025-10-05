const db = require('../config/db');

exports.getAllClasses = cb => {
  db.query('SELECT * FROM classes', cb);
};

exports.addClass = (data, cb) => {
  const { name, lecturer_id } = data;
  db.query('INSERT INTO classes (name, lecturer_id) VALUES (?, ?)', [name, lecturer_id], cb);
};
