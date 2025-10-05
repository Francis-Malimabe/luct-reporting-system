import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

function Students() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [name, setName] = useState('');
  const [classId, setClassId] = useState('');

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = () => {
    axios.get('http://localhost:5001/api/students')
      .then(res => setStudents(res.data))
      .catch(() => toast.error('Failed to fetch students'));
  };

  const handleAdd = e => {
    e.preventDefault();
    axios.post('http://localhost:5001/api/students', { name, registered_class_id: classId })
      .then(() => {
        toast.success('Student added!');
        setName('');
        setClassId('');
        fetchStudents();
      })
      .catch(() => toast.error('Failed to add student'));
  };

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h3>👨‍🎓 Students</h3>

      <form onSubmit={handleAdd} className="mb-4">
        <input className="form-control mb-2" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
        <input className="form-control mb-2" placeholder="Class ID" value={classId} onChange={e => setClassId(e.target.value)} />
        <button className="btn btn-primary">Add Student</button>
      </form>

      <input
        type="text"
        className="form-control mb-3"
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search students..."
      />

      <table className="table table-striped">
        <thead>
          <tr><th>ID</th><th>Name</th><th>Class ID</th></tr>
        </thead>
        <tbody>
          {filtered.map(s => (
            <tr key={s.student_id}>
              <td>{s.student_id}</td>
              <td>{s.name}</td>
              <td>{s.registered_class_id}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Students;
