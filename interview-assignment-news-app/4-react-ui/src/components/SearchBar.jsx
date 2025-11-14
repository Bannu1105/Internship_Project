// src/components/SearchBar.jsx
import { useState, useEffect } from 'react';
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';

const SearchBar = ({ onSearch, darkMode }) => {
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(searchTerm);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm, onSearch]);

  const clearSearch = () => {
    setSearchTerm('');
    onSearch('');
  };

  return (
    <div className={`relative rounded-lg overflow-hidden ${
      darkMode ? 'bg-gray-700' : 'bg-white shadow-sm'
    }`}>
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <MagnifyingGlassIcon className={`h-5 w-5 ${
          darkMode ? 'text-gray-400' : 'text-gray-500'
        }`} />
      </div>
      <input
        type="text"
        className={`block w-full pl-10 pr-10 py-2 border-0 focus:ring-2 focus:ring-blue-500 rounded-lg ${
          darkMode 
            ? 'bg-gray-700 text-white placeholder-gray-400' 
            : 'text-gray-900 placeholder-gray-500'
        }`}
        placeholder="Search news..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      {searchTerm && (
        <button
          onClick={clearSearch}
          className="absolute inset-y-0 right-0 pr-3 flex items-center"
        >
          <XMarkIcon className={`h-5 w-5 ${
            darkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700'
          }`} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;