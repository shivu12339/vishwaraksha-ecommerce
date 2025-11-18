import React from 'react';

const PageLayout = ({ children, title, subtitle }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {title && (
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">{title}</h1>
          {subtitle && <p className="text-gray-600 text-lg">{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  );
};

export default PageLayout;