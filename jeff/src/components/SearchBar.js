// components/SearchBar.js
import React from 'react';

function SearchBar({ value, onChange, placeholder }) {
  return (
    <input
      type="text"
      className="form-control mb-3"
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
    />
  );
}

export default SearchBar;
