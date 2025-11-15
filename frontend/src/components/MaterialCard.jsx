import React, { useState } from 'react';

function MaterialCard({ material, index }) {
  const [expanded, setExpanded] = useState(false);

  // Group properties into categories for better organization
  const mechanicalProps = material.properties.filter(p =>
    p.name.toLowerCase().includes('modulus') ||
    p.name.toLowerCase().includes('strength') ||
    p.name.toLowerCase().includes('hardness') ||
    p.name.toLowerCase().includes('elongation') ||
    p.name.toLowerCase().includes('elastic')
  );

  const physicalProps = material.properties.filter(p =>
    p.name.toLowerCase().includes('density') ||
    p.name.toLowerCase().includes('melting') ||
    p.name.toLowerCase().includes('thermal') ||
    p.name.toLowerCase().includes('conductivity') ||
    p.name.toLowerCase().includes('expansion')
  );

  const otherProps = material.properties.filter(p =>
    !mechanicalProps.includes(p) && !physicalProps.includes(p)
  );

  const displayedProps = expanded ? material.properties : material.properties.slice(0, 8);

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-500 px-6 py-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-white">
              {index + 1}. {material.name}
            </h3>
            {material.category && (
              <p className="text-indigo-100 mt-1">{material.category}</p>
            )}
          </div>
          <div className="text-right">
            <span className="inline-block bg-white text-indigo-600 px-3 py-1 rounded-full text-sm font-semibold">
              {material.source}
            </span>
          </div>
        </div>
      </div>

      {/* Properties */}
      <div className="px-6 py-4">
        {material.properties.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No properties available</p>
        ) : (
          <>
            {mechanicalProps.length > 0 && (
              <div className="mb-4">
                <h4 className="text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                  Mechanical Properties
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {mechanicalProps.slice(0, expanded ? undefined : 4).map((prop, idx) => (
                    <PropertyItem key={idx} property={prop} />
                  ))}
                </div>
              </div>
            )}

            {physicalProps.length > 0 && (
              <div className="mb-4">
                <h4 className="text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                  Physical Properties
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {physicalProps.slice(0, expanded ? undefined : 4).map((prop, idx) => (
                    <PropertyItem key={idx} property={prop} />
                  ))}
                </div>
              </div>
            )}

            {expanded && otherProps.length > 0 && (
              <div className="mb-4">
                <h4 className="text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                  Other Properties
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {otherProps.map((prop, idx) => (
                    <PropertyItem key={idx} property={prop} />
                  ))}
                </div>
              </div>
            )}

            {material.properties.length > 8 && (
              <button
                onClick={() => setExpanded(!expanded)}
                className="mt-4 w-full text-center text-indigo-600 hover:text-indigo-700 font-semibold py-2"
              >
                {expanded ? 'Show Less ▲' : `Show All ${material.properties.length} Properties ▼`}
              </button>
            )}
          </>
        )}
      </div>

      {/* Footer */}
      <div className="bg-gray-50 px-6 py-3 border-t border-gray-200">
        <a
          href={material.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-indigo-600 hover:text-indigo-700 font-medium text-sm flex items-center"
        >
          View Full Details on {material.source} →
        </a>
      </div>
    </div>
  );
}

function PropertyItem({ property }) {
  return (
    <div className="bg-gray-50 rounded-lg px-4 py-3 border border-gray-200">
      <div className="text-sm font-medium text-gray-700">{property.name}</div>
      <div className="mt-1">
        <span className="text-lg font-semibold text-gray-900">{property.value}</span>
        {property.unit && (
          <span className="ml-2 text-sm text-gray-600">{property.unit}</span>
        )}
      </div>
    </div>
  );
}

export default MaterialCard;
