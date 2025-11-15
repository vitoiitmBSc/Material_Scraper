import React, { useState } from 'react';

function SearchForm({ onSearch, loading }) {
  const [query, setQuery] = useState('');
  const [maxResults, setMaxResults] = useState(10);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query, maxResults);
    }
  };

  const exampleQueries = [
    'steel subsea pipe',
    'aluminum alloy',
    'titanium aerospace',
    'stainless steel 316',
    'carbon fiber composite'
  ];

  const handleExampleClick = (example) => {
    setQuery(example);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="query" className="block text-sm font-medium text-gray-700 mb-2">
            Material Requirements / Search Query
          </label>
          <input
            type="text"
            id="query"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., pipe material for subsea application, aluminum alloy, stainless steel..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            disabled={loading}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="text-sm text-gray-600">Examples:</span>
          {exampleQueries.map((example, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handleExampleClick(example)}
              className="text-sm px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full hover:bg-indigo-100 transition-colors"
              disabled={loading}
            >
              {example}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <label htmlFor="maxResults" className="block text-sm font-medium text-gray-700 mb-2">
              Maximum Results
            </label>
            <select
              id="maxResults"
              value={maxResults}
              onChange={(e) => setMaxResults(parseInt(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              disabled={loading}
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={15}>15</option>
              <option value={20}>20</option>
            </select>
          </div>

          <div className="flex-1 flex items-end">
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="w-full bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors shadow-md"
            >
              {loading ? 'Searching...' : 'Search Materials'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default SearchForm;
