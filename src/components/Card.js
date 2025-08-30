import React from 'react';
import PropTypes from 'prop-types';

const Card = ({ title, value, children }) => {
  return (
    <div className="card" role="region" aria-label={title}>
      <h4 style={{margin:'0 0 8px 0'}}>{title}</h4>
      <div style={{fontSize:20,fontWeight:700}}>{value}</div>
      {children && <div style={{marginTop:8}}>{children}</div>}
    </div>
  );
};

Card.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  children: PropTypes.node
};

export default Card;
