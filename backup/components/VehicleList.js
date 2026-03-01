import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function VehicleList() {
  const [vehicles, setVehicles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('https://lazy-women-cross.loca.lt/api/vehicles')
      .then(res => setVehicles(res.data))
      .catch(err => console.error(err));
  }, []);

  // Group vehicles by Make, Model, and Year
  const groupedFleet = vehicles.reduce((acc, v) => {
    const key = `${v.make}-${v.model}-${v.year}`;
    if (!acc[key]) {
      acc[key] = {
        make: v.make,
        model: v.model,
        year: v.year,
        price_per_day: v.price_per_day,
        total: 0,
        available: 0,
        availableIds: [] // Stores IDs of unbooked units
      };
    }
    acc[key].total += 1;
    if (v.status === 'Available') {
      acc[key].available += 1;
      acc[key].availableIds.push(v.id);
    }
    return acc;
  }, {});

  const groupedVehicles = Object.values(groupedFleet);
  const totalVehicles = vehicles.length;
  const availableVehicles = vehicles.filter(v => v.status === 'Available').length;
  const rentedVehicles = totalVehicles - availableVehicles;

  return (
    <div className="pro-card">
      <h2 style={{ marginTop: 0, color: '#0f172a' }}>Fleet Overview</h2>
      
      <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
        <div style={{ flex: 1, padding: '20px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
          <h4 style={{ margin: '0 0 10px 0', color: '#64748b', fontSize: '0.8rem' }}>TOTAL VEHICLES</h4>
          <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{totalVehicles}</span>
        </div>
        <div style={{ flex: 1, padding: '20px', background: '#dcfce7', borderRadius: '8px', border: '1px solid #bbf7d0' }}>
          <h4 style={{ margin: '0 0 10px 0', color: '#166534', fontSize: '0.8rem' }}>AVAILABLE</h4>
          <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#166534' }}>{availableVehicles}</span>
        </div>
        <div style={{ flex: 1, padding: '20px', background: '#fee2e2', borderRadius: '8px', border: '1px solid #fecaca' }}>
          <h4 style={{ margin: '0 0 10px 0', color: '#991b1b', fontSize: '0.8rem' }}>RENTED</h4>
          <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#991b1b' }}>{rentedVehicles}</span>
        </div>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #e2e8f0', color: '#64748b', fontSize: '0.9rem' }}>
            <th style={{ padding: '16px 8px' }}>Model</th>
            <th style={{ padding: '16px 8px' }}>Year</th>
            <th style={{ padding: '16px 8px' }}>Daily Rate</th>
            <th style={{ padding: '16px 8px' }}>Availability</th>
            <th style={{ padding: '16px 8px', textAlign: 'right' }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {groupedVehicles.map((group, index) => (
            <tr key={index} style={{ borderBottom: '1px solid #f1f5f9' }}>
              <td style={{ padding: '16px 8px', fontWeight: '600' }}>{group.make} {group.model}</td>
              <td style={{ padding: '16px 8px', color: '#64748b' }}>{group.year}</td>
              <td style={{ padding: '16px 8px' }}>${group.price_per_day}</td>
              <td style={{ padding: '16px 8px' }}>
                <span style={{ 
                  padding: '4px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '600',
                  background: group.available > 0 ? '#dcfce7' : '#fee2e2',
                  color: group.available > 0 ? '#166534' : '#991b1b'
                }}>
                  {group.available} of {group.total} Available
                </span>
              </td>
              <td style={{ padding: '16px 8px', textAlign: 'right' }}>
                {group.available > 0 ? (
                  <button onClick={() => navigate(`/book/${group.availableIds[0]}`)} style={{ background: '#3b82f6', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: '600' }}>Book</button>
                ) : (
                  <span style={{ color: '#94a3b8', fontSize: '0.85rem', fontWeight: '600' }}>Out of Stock</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default VehicleList;