import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

function Classes() {
  const [classes, setClasses] = useState([]);
  const [search, setSearch] = useState('');
  const [name, setName] = useState('');
  const [lecturerId, setLecturerId] = useState('');

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = () => {
    axios.get('http://localhost:5001/api/classes')
      .then(res => setClasses(res.data))
      .catch(() => toast.error('Failed to fetch classes'));
  };

  const handleAdd = e => {
    e.preventDefault();
    axios.post('http://localhost:5001/api/classes', { name, lecturer_id: lecturerId })
      .then(() => {
        toast.success('Class added!');
        setName('');
        setLecturerId('');
        fetchClasses();
      })
      .catch(() => toast.error('Failed to add class'));
  };

  const filtered = classes.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h3>🏫 Classes</h3>

      <form onSubmit={handleAdd} className="mb-4">
        <input className="form-control mb-2" placeholder="Class Name" value={name} onChange={e => setName(e.target.value)} />
        <input className="form-control mb-2" placeholder="Lecturer ID" value={lecturerId} onChange={e => setLecturerId(e.target.value)} />
        <button className="btn btn-primary">Add Class</button>
      </form>

      <input
        type="text"
        className="form-control mb-3"
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search classes..."
      />

      <table className="table table-striped">
        <thead>
          <tr><th>ID</th><th>Name</th><th>Lecturer ID</th></tr>
        </thead>
        <tbody>
          {filtered.map(c => (
            <tr key={c.class_id}>
              <td>{c.class_id}</td>
              <td>{c.name}</td>
              <td>{c.lecturer_id}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Classes;
