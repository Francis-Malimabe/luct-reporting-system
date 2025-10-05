import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

function Reports() {
  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState('');
  const [reportText, setReportText] = useState('');
  const [studentId, setStudentId] = useState('');

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = () => {
    axios.get('http://localhost:5001/api/reports')
      .then(res => setReports(res.data))
      .catch(() => toast.error('Failed to fetch reports'));
  };

  const handleAdd = e => {
    e.preventDefault();
    axios.post('http://localhost:5001/api/reports', { report: reportText, student_id: studentId })
      .then(() => {
        toast.success('Report added!');
        setReportText('');
        setStudentId('');
        fetchReports();
      })
      .catch(() => toast.error('Failed to add report'));
  };

  const filtered = reports.filter(r =>
    r.report.toLowerCase().includes(search.toLowerCase()) ||
    r.student_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h3>📝 Reports</h3>

      <form onSubmit={handleAdd} className="mb-4">
        <input className="form-control mb-2" placeholder="Report Text" value={reportText} onChange={e => setReportText(e.target.value)} />
        <input className="form-control mb-2" placeholder="Student ID" value={studentId} onChange={e => setStudentId(e.target.value)} />
        <button className="btn btn-primary">Add Report</button>
      </form>

      <input
        type="text"
        className="form-control mb-3"
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search reports or student names..."
      />

      <table className="table table-striped">
        <thead>
          <tr><th>ID</th><th>Report</th><th>Student</th></tr>
        </thead>
        <tbody>
          {filtered.map(r => (
            <tr key={r.report_id}>
              <td>{r.report_id}</td>
              <td>{r.report}</td>
              <td>{r.student_name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Reports;
