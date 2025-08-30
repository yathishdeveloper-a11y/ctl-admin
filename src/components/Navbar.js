import React from 'react';

const Navbar = () => {
  return (
    <div className="navbar" role="navigation" aria-label="Main">
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <h3 style={{margin:0}}>Dashboard</h3>
        <span className="muted">Admin panel</span>
      </div>
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <input aria-label="Search" placeholder="Search..." />
        <button className="btn">New</button>
      </div>
    </div>
  );
};

export default Navbar;
