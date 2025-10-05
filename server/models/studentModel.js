const db = require('../config/db');

exports.getAllStudents = cb => {
  db.query('SELECT * FROM students', cb);
};

exports.addStudent = (data, cb) => {
  const { name, registered_class_id } = data;
  db.query('INSERT INTO students (name, registered_class_id) VALUES (?, ?)', [name, registered_class_id], cb);
};
