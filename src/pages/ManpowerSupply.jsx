import React from 'react';
import manpower from '../assets/manpower.jpeg';

const ManpowerSupply = () => (
  <div
    style={{
      fontFamily: "'Poppins', sans-serif",
      backgroundColor: '#f8fafc',
      color: '#1e293b',
      padding: '60px 20px',
      lineHeight: '1.7',
    }}
  >
    {/* Header Section */}
    <div style={{ textAlign: 'center', maxWidth: '950px', margin: '0 auto 50px' }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: '700', color: '#0f172a', marginBottom: '10px' }}>
        Technical & Non-Technical Manpower Supply Services
      </h1>
      <h3 style={{ fontSize: '1.25rem', color: '#475569', marginBottom: '25px' }}>
        Trusted Workforce Solutions for Every Industry
      </h3>
      <p style={{ fontSize: '1rem', color: '#475569' }}>
        At <strong>Sanrak Solentech Pvt. Ltd.</strong>, we provide skilled, semi-skilled, and unskilled manpower
        to meet the needs of industries across electrical, solar, civil, and general operations.
        We focus on supplying the right people for the right job — ensuring quality, productivity, and safety in every project.
      </p>
    </div>

    {/* Hero Image */}
    <img
      src={manpower}
      alt="Manpower Supply Services"
      style={{
        width: '100%',
        maxWidth: '950px',
        height: 'auto',
        borderRadius: '16px',
        display: 'block',
        margin: '0 auto 60px',
        boxShadow: '0 6px 20px rgba(0, 0, 0, 0.15)',
        objectFit: 'cover',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = 'scale(1.03)';
        e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.2)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.15)';
      }}
    />

    {/* Technical Manpower Section */}
    <div
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        maxWidth: '1100px',
        margin: '0 auto 50px',
        padding: '40px 30px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
      }}
    >
      <h2 style={{ color: '#0f172a', fontWeight: '700', marginBottom: '25px' }}>🔧 Technical Manpower</h2>
      <p style={{ color: '#475569', marginBottom: '25px' }}>
        Professionally trained and experienced personnel for industrial, electrical, and engineering operations.
        We supply:
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px',
        }}
      >
        {[
          'Electrical Technicians & Supervisors',
          'Solar Technicians (Installation & O&M)',
          'Civil & Mechanical Technicians',
          'Fitters, Welders & Fabricators',
          'Machine Operators & Maintenance Staff',
          'Site Engineers & Supervisors',
        ].map((role, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: '#f1f5f9',
              padding: '18px 16px',
              borderRadius: '10px',
              textAlign: 'center',
              fontWeight: '500',
              color: '#1e293b',
              transition: 'all 0.3s ease',
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = '#e2e8f0';
              e.currentTarget.style.transform = 'translateY(-5px)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = '#f1f5f9';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            {role}
          </div>
        ))}
      </div>
    </div>

    {/* Non-Technical Manpower Section */}
    <div
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        maxWidth: '1100px',
        margin: '0 auto 50px',
        padding: '40px 30px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
      }}
    >
      <h2 style={{ color: '#0f172a', fontWeight: '700', marginBottom: '25px' }}>👷 Non-Technical (Labour) Manpower</h2>
      <p style={{ color: '#475569', marginBottom: '25px' }}>
        Reliable and hardworking workforce for support and general operations. We supply:
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px',
        }}
      >
        {[
          'Helpers & General Labourers',
          'Loaders & Cleaners',
          'Construction Site Workers',
          'Material Handlers & Packers',
          'Housekeeping & Facility Staff',
        ].map((role, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: '#f1f5f9',
              padding: '18px 16px',
              borderRadius: '10px',
              textAlign: 'center',
              fontWeight: '500',
              color: '#1e293b',
              transition: 'all 0.3s ease',
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = '#e2e8f0';
              e.currentTarget.style.transform = 'translateY(-5px)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = '#f1f5f9';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            {role}
          </div>
        ))}
      </div>
    </div>

    {/* Why Choose Us */}
    <div
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        maxWidth: '1000px',
        margin: '0 auto 50px',
        padding: '40px 30px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
      }}
    >
      <h2 style={{ textAlign: 'center', color: '#0f172a', fontWeight: '700', marginBottom: '25px' }}>
        ⚙️ Why Choose Sanrak Solentech?
      </h2>
      <ul style={{ listStyle: 'none', padding: 0, lineHeight: '2', color: '#475569' }}>
        <li>✅ Verified, trained, and safety-oriented workers</li>
        <li>✅ Quick deployment for short-term or long-term contracts</li>
        <li>✅ Flexible manpower solutions as per project needs</li>
        <li>✅ Experienced team managing large workforce operations</li>
        <li>✅ Commitment to client satisfaction and on-time service</li>
      </ul>
    </div>

    {/* Industries We Serve */}
    <div
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        maxWidth: '1000px',
        margin: '0 auto 50px',
        padding: '40px 30px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
      }}
    >
      <h2 style={{ textAlign: 'center', color: '#0f172a', fontWeight: '700', marginBottom: '25px' }}>
        🏗️ Industries We Serve
      </h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px',
        }}
      >
        {[
          'Electrical & Facility Management',
          'Solar Energy Projects',
          'Civil Construction & Infrastructure',
          'Industrial & Manufacturing Plants',
          'Warehousing & Logistics',
        ].map((industry, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: '#f1f5f9',
              padding: '18px 16px',
              borderRadius: '10px',
              textAlign: 'center',
              fontWeight: '500',
              color: '#1e293b',
              transition: 'all 0.3s ease',
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = '#e2e8f0';
              e.currentTarget.style.transform = 'translateY(-5px)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = '#f1f5f9';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            {industry}
          </div>
        ))}
      </div>
    </div>

    {/* Footer Section */}
    <div style={{ textAlign: 'center', maxWidth: '850px', margin: '0 auto' }}>
      <h2 style={{ color: '#0f172a', fontWeight: '700', marginBottom: '15px' }}>📈 Our Commitment</h2>
      <p style={{ color: '#475569' }}>
        We believe that skilled manpower is the backbone of every successful project.
        With <strong>Sanrak Solentech Pvt. Ltd.</strong>, you get dependable technical and non-technical workforce support —
        helping your business stay efficient, safe, and productive.
      </p>
    </div>
  </div>
);

export default ManpowerSupply;
