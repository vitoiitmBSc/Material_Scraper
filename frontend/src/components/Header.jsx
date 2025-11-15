import React from 'react';

function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-indigo-600">
              Material Properties Scraper
            </h1>
            <p className="text-gray-600 mt-1">
              Search engineering materials databases for material properties
            </p>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm text-gray-500">Powered by</p>
              <p className="text-lg font-semibold text-indigo-600">MatWeb</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
