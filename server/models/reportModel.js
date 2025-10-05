const db = require('../config/db');

exports.getAllReports = cb => {
  db.query(`
    SELECT reports.report_id, reports.report, students.name AS student_name
    FROM reports
    JOIN students ON reports.student_id = students.student_id
  `, cb);
};

exports.addReport = (data, cb) => {
  const { report, student_id } = data;
  db.query('INSERT INTO reports (report, student_id) VALUES (?, ?)', [report, student_id], cb);
};
