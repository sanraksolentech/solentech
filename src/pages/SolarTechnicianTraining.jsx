import React from 'react';
import practicalImg from '../assets/practicalImg.jpeg';

const modules = [
  {
    title: 'Module 1: Introduction to Solar Energy (3 Days)',
    points: [
      'Basics of solar radiation and photovoltaic effect',
      'Overview of solar power systems',
      'Types of solar systems: On-grid, Off-grid, Hybrid',
      'Solar industry overview and career scope',
    ],
  },
  {
    title: 'Module 2: Solar Photovoltaic (PV) Components (5 Days)',
    points: [
      'Solar panels: types, ratings, and efficiency',
      'Inverters, charge controllers, and batteries',
      'Mounting structures and cabling systems',
      'Understanding datasheets and specifications',
    ],
  },
  {
    title: 'Module 3: System Design & Calculation (7 Days)',
    points: [
      'Load estimation and system sizing',
      'Series and parallel PV connections',
      'Tilt angle and shadow analysis',
      'Design tools and calculation exercises',
    ],
  },
  {
    title: 'Module 4: Installation & Commissioning (10 Days)',
    points: [
      'Site preparation and layout planning',
      'Mounting structure assembly',
      'DC wiring, inverter connection, AC distribution',
      'Earthing and lightning protection',
      'System testing and commissioning',
    ],
  },
  {
    title: 'Module 5: Operation & Maintenance (O&M) (7 Days)',
    points: [
      'Routine inspection and preventive maintenance',
      'Troubleshooting common solar issues',
      'Performance monitoring and reporting',
      'Cleaning and safety procedures',
    ],
  },
  {
    title: 'Module 6: Safety, Quality & Standards (5 Days)',
    points: [
      'Electrical safety and PPE',
      'National and IEC solar standards',
      'Quality control and documentation',
      'Understanding MNRE and DISCOM guidelines',
    ],
  },
  {
    title: 'Module 7: Entrepreneurship & Placement Support (8 Days)',
    points: [
      'Preparing for solar technician job roles',
      'Resume and interview skills',
      'Vendor registration & subsidy overview',
      'Support for self-employment and startups',
    ],
  },
];

const SolarTechnicianTraining = () => (
  <div style={{ padding: '60px 20px', backgroundColor: '#fafafa', fontFamily: 'Segoe UI, sans-serif' }}>
    <div style={{ textAlign: 'center', marginBottom: '40px' }}>
      <h2 style={{ fontSize: '2rem', color: '#003366', marginBottom: '10px' }}>
        Solar Technician Training (45 Days)
      </h2>
      <p style={{ fontSize: '1rem', color: '#555', maxWidth: '800px', margin: '0 auto' }}>
        Develop hands-on expertise in solar panel setup, maintenance, and energy efficiency.
        Ideal for individuals seeking technical career growth in the renewable energy sector.
      </p>
    </div>

    <img
      src={practicalImg}
      alt="Solar Training"
      style={{
        width: '100%',
        maxWidth: '800px',
        height: 'auto',
        borderRadius: '12px',
        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
        display: 'block',
        margin: '40px auto',
        objectFit: 'cover',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = 'scale(1.02)';
        e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.15)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
      }}
    />

    <div style={{ textAlign: 'center', marginTop: '40px' }}>
      <h3 style={{ color: '#003366' }}>🗓️ Program Duration</h3>
      <p style={{ color: '#444', fontSize: '1rem' }}>
        45 Days (Full-Time) — Includes classroom training, hands-on practice, and live project exposure.
      </p>
    </div>

    <h3 style={{ textAlign: 'center', color: '#003366', marginTop: '50px', marginBottom: '30px' }}>
      🧩 Training Modules
    </h3>

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '25px',
        maxWidth: '1100px',
        margin: '0 auto',
      }}
    >
      {modules.map((module, index) => (
        <div
          key={index}
          style={{
            backgroundColor: '#fff',
            borderRadius: '12px',
            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)',
            padding: '25px',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'translateY(-5px)';
            e.currentTarget.style.boxShadow = '0 6px 18px rgba(0, 0, 0, 0.12)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.08)';
          }}
        >
          <h4 style={{ color: '#00509E', marginBottom: '12px', fontSize: '1.1rem' }}>{module.title}</h4>
          <ul style={{ color: '#444', paddingLeft: '20px', lineHeight: '1.6' }}>
            {module.points.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>

    <div style={{ marginTop: '50px', textAlign: 'center' }}>
      <h3 style={{ color: '#003366' }}>🧰 Training Methodology</h3>
      <p style={{ color: '#444' }}>40% Classroom Theory • 50% Practical Hands-on Training • 10% Live Project</p>

      <h3 style={{ color: '#003366', marginTop: '30px' }}>🎓 Certification</h3>
      <p style={{ color: '#444' }}>
        Certificate in Solar Technician Training (45 Days) — Awarded by <strong>Sanrak Solentech</strong> after assessment and project completion.
      </p>

      <h3 style={{ color: '#003366', marginTop: '30px' }}>💼 Career Opportunities</h3>
      <ul style={{ color: '#444', listStyle: 'none', padding: 0 }}>
        <li>• Solar Installation Technician</li>
        <li>• O&M Technician / Supervisor</li>
        <li>• Site Engineer – Solar Projects</li>
        <li>• Solar Entrepreneur / Vendor Partner</li>
        <li>• Technical Assistant in EPC Companies</li>
      </ul>
    </div>
  </div>
);

export default SolarTechnicianTraining;
