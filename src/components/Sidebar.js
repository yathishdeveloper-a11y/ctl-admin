import React from 'react';

const Sidebar = () => {
  return (
    <aside className="sidebar" aria-label="Sidebar">
      <div style={{marginBottom:24}}>
        <h2 style={{margin:0}}>MyApp</h2>
        <p className="muted" style={{marginTop:4}}>v1.0</p>
      </div>

      <nav>
        <ul style={{listStyle:'none',padding:0,margin:0,display:'grid',gap:8}}>
          <li><a href="#" className="muted">Overview</a></li>
          <li><a href="#" className="muted">Users</a></li>
          <li><a href="#" className="muted">Settings</a></li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
