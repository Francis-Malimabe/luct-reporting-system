const Report = require('../models/reportModel');

exports.getReports = (req, res) => {
  Report.getAllReports((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.createReport = (req, res) => {
  Report.addReport(req.body, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Report added', id: result.insertId });
  });
};
