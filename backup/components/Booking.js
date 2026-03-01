import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Booking() {
  const { id } = useParams(); // vehicleId
  const navigate = useNavigate();
  const [dates, setDates] = useState({ startDate: '', endDate: '' });
  
  // Get the logged-in user from local storage
  const user = JSON.parse(localStorage.getItem('user'));

  const handleBooking = async (e) => {
    e.preventDefault();
    
    if (!user) {
        alert("Authentication error. Please log in again.");
        return navigate('/login');
    }

    try {
      await axios.post('https://lazy-women-cross.loca.lt/api/bookings', {
          userId: user.id,
          vehicleId: id,
          startDate: dates.startDate,
          endDate: dates.endDate
      });
      
      alert("Booking confirmed successfully!");
      navigate('/'); // Redirect to the dashboard to see the new booking
    } catch (err) {
      alert("Booking failed: " + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div className="pro-card" style={{ maxWidth: '500px', marginTop: '40px' }}>
      <h2 style={{ marginTop: 0, color: '#0f172a' }}>Book Vehicle</h2>
      <p style={{ color: '#64748b', marginBottom: '24px' }}>Select your rental dates for Vehicle #{id}.</p>
      
      <form onSubmit={handleBooking}>
        <div className="form-group">
          <label>PICKUP DATE</label>
          <input type="date" required onChange={(e) => setDates({...dates, startDate: e.target.value})} />
        </div>
        <div className="form-group">
          <label>RETURN DATE</label>
          <input type="date" required onChange={(e) => setDates({...dates, endDate: e.target.value})} />
        </div>
        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
          <button type="submit" className="btn-primary">Confirm Booking</button>
          <button type="button" onClick={() => navigate('/vehicles')} style={{ padding: '14px', background: '#e2e8f0', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' }}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default Booking;