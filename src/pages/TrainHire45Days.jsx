import React from 'react';
import training45Img from '../assets/training45Img.jpeg';

const TrainHire45Days = () => {
  const modules = [
    {
      title: 'Module 1: Electrical Fundamentals & Safety',
      duration: '5 Days',
      topics: [
        'Basic Electrical Theory (Voltage, Current, Resistance, Power, Energy)',
        'Electrical symbols and wiring diagrams',
        'Types of circuits – Series/Parallel',
        'Electrical safety practices (PPE, Lockout-Tagout, first aid, earthing)',
        'Use of basic electrical tools & measuring instruments (Multimeter, Clamp Meter, Megger)',
      ],
    },
    {
      title: 'Module 2: Domestic & Commercial Wiring Systems',
      duration: '7 Days',
      topics: [
        'Wiring systems – conduit, casing-capping, panel board wiring',
        'MCB, ELCB, RCCB installation',
        'Load calculation & distribution board setup',
        'Fault finding & troubleshooting',
        'Practical: Complete internal wiring setup',
      ],
    },
    {
      title: 'Module 3: Industrial Power Systems',
      duration: '8 Days',
      topics: [
        'Single phase & three phase systems',
        'Star-Delta concepts & motor control circuits',
        'Contactors, relays, overload relays',
        'Cable sizing, lugs, and terminations',
        'Industrial switchgear and control panels',
      ],
    },
    {
      title: 'Module 4: Operation & Maintenance (O&M)',
      duration: '7 Days',
      topics: [
        'Preventive and breakdown maintenance',
        'Facility equipment monitoring',
        'Maintenance logs and reporting',
        'Lighting, HVAC, Pumps, Motors maintenance',
        'Energy efficiency in buildings',
      ],
    },
    {
      title: 'Module 5: Facility Management Systems',
      duration: '5 Days',
      topics: [
        'Introduction to Facility Management',
        'Electrical asset management',
        'AMC (Annual Maintenance Contracts)',
        'Power quality management',
        'Coordination with vendors & clients',
      ],
    },
    {
      title: 'Module 6: Solar PV & Backup Power Systems',
      duration: '5 Days',
      topics: [
        'Basics of Solar PV systems',
        'Inverter operations and wiring',
        'Battery maintenance and UPS systems',
        'Practical: small solar setup wiring',
      ],
    },
    {
      title: 'Module 7: Soft Skills & Placement Training',
      duration: '8 Days',
      topics: [
        'Communication & teamwork',
        'Interview preparation & resume writing',
        'Workplace ethics & safety briefing',
        'Mock interviews with industry experts',
        'Placement assistance with facility companies',
      ],
    },
  ];

  return (
    <div
      style={{
        padding: '50px 20px',
        fontFamily: 'Segoe UI, Roboto, sans-serif',
        backgroundColor: '#f8fafc',
      }}
    >
      <h2
        style={{
          textAlign: 'center',
          color: '#1d3557',
          fontSize: '2rem',
          fontWeight: '700',
        }}
      >
        ⚡ 45-Day Electrical Training & Placement Program
      </h2>

      <p
        style={{
          textAlign: 'center',
          maxWidth: '800px',
          margin: '10px auto 40px',
          color: '#444',
          fontSize: '1rem',
          lineHeight: '1.6',
        }}
      >
        Prepare for a successful career in Electrical Operation & Maintenance (O&M)
        and Facility Management with Sanrak Solentech’s hands-on 45-day training
        program designed for industry readiness.
      </p>

      <img
        src={training45Img}
        alt="Classroom Training"
        style={{
          width: '100%',
          maxWidth: '800px',
          height: 'auto',
          borderRadius: '12px',
          boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
          display: 'block',
          margin: '0 auto 50px',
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

      {/* Modules Section */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '25px',
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        {modules.map((mod, index) => (
          <div
            key={index}
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '12px',
              padding: '25px 20px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 6px 15px rgba(0,0,0,0.12)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.08)';
            }}
          >
            <h3 style={{ color: '#1d3557', marginBottom: '8px', fontSize: '1.2rem' }}>
              {mod.title}
            </h3>
            <p
              style={{
                color: '#457b9d',
                fontSize: '0.95rem',
                marginBottom: '12px',
                fontWeight: '500',
              }}
            >
              Duration: {mod.duration}
            </p>
            <ul style={{ paddingLeft: '18px', color: '#444', lineHeight: '1.6' }}>
              {mod.topics.map((topic, i) => (
                <li key={i} style={{ marginBottom: '6px' }}>
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Certification and Placement Section */}
      <div
        style={{
          backgroundColor: '#fff',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
          maxWidth: '900px',
          margin: '50px auto 0',
          padding: '30px',
          textAlign: 'center',
        }}
      >
        <h3 style={{ color: '#1d3557' }}>🎓 Certification</h3>
        <p style={{ color: '#444', lineHeight: '1.6', marginBottom: '20px' }}>
          <strong>Certificate in Electrical Facilities Management (45 Days)</strong>  
          will be issued by Sanrak Solentech upon successful completion and assessment.
        </p>

        <h3 style={{ color: '#1d3557' }}>💼 Placement Opportunities</h3>
        <ul
          style={{
            listStyle: 'none',
            padding: 0,
            marginTop: '10px',
            color: '#444',
            lineHeight: '1.6',
          }}
        >
          <li>• Facility Management Companies</li>
          <li>• Electrical O&M Contractors</li>
          <li>• Industrial Maintenance Departments</li>
          <li>• Solar & Power System Installers</li>
          <li>• Building & Property Maintenance Firms</li>
        </ul>
      </div>
    </div>
  );
};

export default TrainHire45Days;
