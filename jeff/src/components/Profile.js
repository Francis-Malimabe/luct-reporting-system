import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

function Profile() {
  const user = JSON.parse(localStorage.getItem('user'));
  const [username, setUsername] = useState(user.username || '');
  const [email, setEmail] = useState(user.email || '');
  const [role, setRole] = useState(user.role || '');

  const handleUpdate = e => {
    e.preventDefault();
    axios.put('http://localhost:5001/api/auth/update-profile', {
      user_id: user.id,
      username,
      email,
      role
    })
    .then(() => {
      toast.success('Profile updated');
      localStorage.setItem('user', JSON.stringify({ ...user, username, email, role }));
    })
    .catch(() => toast.error('Update failed'));
  };

  return (
    <div className="container mt-5">
      <h3>👤 Edit Profile</h3>
      <form onSubmit={handleUpdate}>
        <input className="form-control mb-2" value={username} onChange={e => setUsername(e.target.value)} />
        <input className="form-control mb-2" value={email} onChange={e => setEmail(e.target.value)} />
        <select className="form-control mb-2" value={role} onChange={e => setRole(e.target.value)}>
          <option value="lecturer">Lecturer</option>
          <option value="prl">PRL</option>
          <option value="pl">PL</option>
        </select>
        <button className="btn btn-warning">Update Profile</button>
      </form>
    </div>
  );
}

export default Profile;
