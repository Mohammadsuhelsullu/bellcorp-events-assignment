import React, { useState } from 'react';

const DiscoveryPage = () => {
  const [events] = useState([
    { id: 1, name: "Tech Conference 2026", location: "London", category: "Tech" },
    { id: 2, name: "Music Festival", location: "Manchester", category: "Entertainment" },
    { id: 3, name: "Business Workshop", location: "London", category: "Business" }
  ]);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Explore Events</h1>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {events.map(event => (
          <div key={event.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', width: '250px' }}>
            <h3>{event.name}</h3>
            <p>📍 {event.location}</p>
            <span style={{ background: '#e0e0e0', padding: '4px 8px', borderRadius: '4px' }}>{event.category}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DiscoveryPage;