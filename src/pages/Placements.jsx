import React, { useEffect, useState } from 'react';

export default function Placements() {
  const [data, setData] = useState([]);

  useEffect(() => {
    let mounted = true;
    fetch('/api/placements')
      .then(r => {
        if (!r.ok) throw new Error('Network response was not ok');
        return r.json();
      })
      .then(json => {
        if (mounted) setData(Array.isArray(json) ? json : []);
      })
      .catch(() => {
        if (mounted) setData([]);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section className="container page placements">
      <h2>More - Placements & Success Stories</h2>
      <p>
        We maintain active placement partnerships and mock interview programs to ensure graduates are job-ready.
      </p>
      <div className="placement-grid">
        {data.map(p => (
          <div key={p.id} className="placement-card">
            <img
              src={`https://via.placeholder.com/400x200?text=${encodeURIComponent(
                p.company || 'Company'
              )}`}
              alt={p.company || 'company'}
            />
            <h4>{p.name}</h4>
            <p>
              {p.role} — {p.company}
            </p>
            <small>Placed on: {p.date}</small>
          </div>
        ))}
      </div>
    </section>
  );
}
