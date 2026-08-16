import React from 'react';

const SectionHeader = ({ subtitle, title, description, dark = false }) => {
  return (
    <div className={`mb-5 ${dark ? 'text-light' : ''}`}>
      {subtitle && (
        <div className="d-inline-block px-3 py-1 mb-3 small fw-bold text-uppercase" 
             style={{ border: `1px solid ${dark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)'}`, borderRadius: '20px' }}>
          <span className="text-accent me-2">■</span> {subtitle}
        </div>
      )}
      <h2 className="display-5 fw-bold mb-3">{title}</h2>
      {description && (
        <p className={`lead ${dark ? 'text-light opacity-75' : 'text-muted'} w-md-75`}>
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
