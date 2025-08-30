import React from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Card from '../components/Card';
import sampleData from '../utils/sampleData';

const Dashboard = () => {
  return (
    <div className="app-shell">
      <Sidebar />
      <div style={{flex:1}}>
        <Navbar />
        <main className="content" role="main">
          <section className="cards" aria-label="Statistics">
            <Card title="Total Users" value={1245} />
            <Card title="Active Projects" value={42} />
            <Card title="Revenue" value="$12,400" />
            <Card title="Errors" value={3} />
          </section>

          <section aria-label="Recent users">
            <h3>Recent Users</h3>
            <div className="card" style={{overflowX:'auto',padding:0}}>
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {sampleData.users.map((u) => (
                    <tr key={u.id}>
                      <td>{u.name}</td>
                      <td className="muted">{u.email}</td>
                      <td>{u.role}</td>
                      <td className="muted">{u.joined}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
