import React, { useState } from 'react';
import MaterialCard from './MaterialCard';

function ResultsDisplay({ results }) {
  if (!results || results.total_found === 0) {
    return (
      <div className="mt-8 bg-white rounded-lg shadow-lg p-8 text-center">
        <p className="text-gray-500 text-lg">No materials found. Try a different search query.</p>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Search Results for "{results.query}"
        </h2>
        <p className="text-gray-600 mt-1">
          Found {results.total_found} material{results.total_found !== 1 ? 's' : ''}
        </p>
      </div>

      <div className="space-y-6">
        {results.results.map((material, index) => (
          <MaterialCard key={index} material={material} index={index} />
        ))}
      </div>
    </div>
  );
}

export default ResultsDisplay;
