import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Home() {
  const user = JSON.parse(localStorage.getItem('user'));
  const [myBookings, setMyBookings] = useState([]);

  useEffect(() => {
    if (user && user.id) {
      axios.get(`https://lazy-women-cross.loca.lt/api/my-bookings/${user.id}`)
        .then(res => setMyBookings(res.data))
        .catch(err => console.error(err));
    }
  }, [user]);

  // Execute Cancellation
  const handleCancel = async (bookingId) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      try {
        await axios.delete(`https://lazy-women-cross.loca.lt/api/bookings/${bookingId}`);
        // Remove the cancelled booking from the UI immediately
        setMyBookings(myBookings.filter(b => b.id !== bookingId));
        alert("Booking cancelled successfully.");
      } catch (err) {
        alert("Failed to cancel booking.");
      }
    }
  };

  return (
    <div className="pro-card">
      <header style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '700', color: '#0f172a', margin: '0' }}>My Dashboard</h1>
        <p style={{ color: '#64748b', marginTop: '8px' }}>Welcome back, {user?.first_name}. Here are your current vehicle reservations.</p>
      </header>

      <h3 style={{ borderBottom: '2px solid #e2e8f0', paddingBottom: '10px', color: '#1e293b' }}>Active Bookings</h3>

      {myBookings.length === 0 ? (
        <div style={{ padding: '30px', background: '#f8fafc', borderRadius: '8px', textAlign: 'center', color: '#64748b', border: '1px dashed #cbd5e1' }}>
          You currently have no active bookings. <br/><br/>
          <Link to="/vehicles" style={{ background: '#3b82f6', color: 'white', padding: '10px 20px', textDecoration: 'none', borderRadius: '6px', fontWeight: '600' }}>Browse Fleet</Link>
        </div>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', marginTop: '20px' }}>
          <thead>
            <tr style={{ color: '#64748b', fontSize: '0.9rem', borderBottom: '1px solid #e2e8f0' }}>
              <th style={{ padding: '12px 8px' }}>Vehicle</th>
              <th style={{ padding: '12px 8px' }}>Pickup Date</th>
              <th style={{ padding: '12px 8px' }}>Return Date</th>
              <th style={{ padding: '12px 8px' }}>Status</th>
              <th style={{ padding: '12px 8px', textAlign: 'right' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {myBookings.map(b => (
              <tr key={b.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '12px 8px', fontWeight: '600', color: '#0f172a' }}>{b.make} {b.model}</td>
                <td style={{ padding: '12px 8px', color: '#475569' }}>{new Date(b.start_date).toLocaleDateString()}</td>
                <td style={{ padding: '12px 8px', color: '#475569' }}>{new Date(b.end_date).toLocaleDateString()}</td>
                <td style={{ padding: '12px 8px' }}>
                  <span style={{ padding: '4px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '600', background: '#dbeafe', color: '#1e3a8a' }}>
                    {b.status}
                  </span>
                </td>
                <td style={{ padding: '12px 8px', textAlign: 'right' }}>
                  <button onClick={() => handleCancel(b.id)} style={{ background: '#fef2f2', color: '#ef4444', border: '1px solid #fecaca', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.75rem', fontWeight: '600' }}>
                    Cancel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Home;