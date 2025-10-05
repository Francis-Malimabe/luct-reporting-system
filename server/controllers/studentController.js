const Student = require('../models/studentModel');

exports.getStudents = (req, res) => {
  Student.getAllStudents((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.createStudent = (req, res) => {
  Student.addStudent(req.body, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Student added', id: result.insertId });
  });
};
