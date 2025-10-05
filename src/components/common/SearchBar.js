import React, { useState } from 'react';

const SearchBar = ({ onSearch, placeholder = "Search..." }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  const handleClear = () => {
    setSearchTerm('');
    onSearch('');
  };

  return (
    <div className="search-bar position-relative">
      <input
        type="text"
        className="form-control"
        placeholder={placeholder}
        value={searchTerm}
        onChange={handleChange}
        style={{ paddingRight: '40px' }}
      />
      {searchTerm && (
        <button
          type="button"
          className="btn btn-sm position-absolute end-0 top-50 translate-middle-y me-2"
          onClick={handleClear}
          style={{ border: 'none', background: 'transparent' }}
        >
          ×
        </button>
      )}
    </div>
  );
};

export default SearchBar;