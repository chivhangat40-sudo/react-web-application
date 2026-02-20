import React from 'react';

export function Card({ title, children, className = '' }) {
  return (
    <div className={`bg-white rounded-lg p-6 shadow-sm ${className}`}>
      {title && <h3 className="text-lg font-semibold mb-2">{title}</h3>}
      <div className="text-sm text-gray-600">{children}</div>
    </div>
  );
}

export default Card;
