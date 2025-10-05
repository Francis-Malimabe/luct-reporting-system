const Class = require('../models/classModel');

exports.getClasses = (req, res) => {
  Class.getAllClasses((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.createClass = (req, res) => {
  Class.addClass(req.body, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Class added', id: result.insertId });
  });
};
