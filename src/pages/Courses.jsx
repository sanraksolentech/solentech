import React from 'react';

const courses = [
  { 
    id: 1, 
    title: 'Electrical Fundamentals', 
    desc: 'AC/DC basics, circuit theory, measurements, safety.',
    image: 'https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?w=800&q=80&auto=format&fit=crop' 
    // Students learning in electrical engineering classroom
  },
  { 
    id: 2, 
    title: 'Power Systems & Distribution', 
    desc: 'Transformers, transmission lines, protection relays.',
    image: 'https://images.unsplash.com/photo-1622551298117-a3c0c1e8c5e1?w=800&q=80&auto=format&fit=crop' 
    // Students working in substation with high-voltage equipment
  },
  { 
    id: 3, 
    title: 'Control Systems & PLCs', 
    desc: 'PLCs, motor drives, automation basics.',
    image: 'https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?w=800&q=80&auto=format&fit=crop' 
    // Engineers working on grid control systems
  },
  { 
    id: 4, 
    title: 'Instrumentation & Testing', 
    desc: 'Testing instruments, calibration and troubleshooting.',
    image: 'https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=800&q=80&auto=format&fit=crop' 
    // Technician performing electrical testing with multimeter
  }
];

export default function Courses() {
  return (
    <section className="container page courses">
      <h2>Info - Courses & Syllabus</h2>
      <div className="course-list">
        {courses.map(c => (
          <article key={c.id} className="course-card">
            <div className="course-image-container">
              <img src={c.image} alt={c.title} className="course-image" />
            </div>
            <div className="course-content">
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
              <details>
                <summary>Example real-time task</summary>
                <p>Students will perform on-field load testing, wiring layouts and relay coordination exercises with mentor supervision.</p>
              </details>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}