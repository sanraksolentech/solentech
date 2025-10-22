import React from 'react';
import installationImg from '../assets/installationImg.jpeg';

const InstallationServices = () => (
  <div style={{ padding: '60px 20px', backgroundColor: '#fafafa', fontFamily: 'Segoe UI, sans-serif' }}>
    {/* Header Section */}
    <div style={{ textAlign: 'center', marginBottom: '40px' }}>
      <h2 style={{ fontSize: '2rem', color: '#003366', marginBottom: '10px' }}>
        Solar Installation Services
      </h2>
      <p style={{ fontSize: '1.1rem', color: '#444', maxWidth: '800px', margin: '0 auto' }}>
        Power Your Future with Clean, Reliable Energy
      </p>
    </div>

    {/* Hero Image */}
    <img
      src={installationImg}
      alt="Solar Installation"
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

    {/* Intro Paragraph */}
    <p style={{ maxWidth: '950px', margin: '20px auto 50px', color: '#555', lineHeight: '1.8', textAlign: 'center' }}>
      At <strong>Sanrak Solentech Pvt. Ltd.</strong>, we specialize in end-to-end solar installation services for
      residential, commercial, and industrial projects. Our expert team designs and installs high-performance
      on-grid, off-grid, and hybrid solar systems tailored to your power needs — ensuring safe, efficient, and
      long-lasting setups that reduce electricity bills and support a sustainable future.
    </p>

    {/* Services Section */}
    <h3 style={{ textAlign: 'center', color: '#003366', marginBottom: '30px' }}>
      🔧 Our Solar Installation Services Include
    </h3>

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '25px',
        maxWidth: '1100px',
        margin: '0 auto 60px',
      }}
    >
      {[
        {
          title: 'Site Survey & Feasibility Analysis',
          desc: 'Detailed site inspection, shadow analysis, and load assessment to design the most efficient solar system.',
        },
        {
          title: 'System Design & Engineering',
          desc: 'Custom design using high-quality panels, inverters, mounting structures, and balance of systems.',
        },
        {
          title: 'Procurement & Supply',
          desc: 'We source certified solar equipment from trusted brands like Tata Power, Vikram Solar, Waaree, and Solis.',
        },
        {
          title: 'Installation & Commissioning',
          desc: 'Professional mounting, wiring, earthing, and inverter setup — ready to generate clean energy safely.',
        },
        {
          title: 'Grid Connectivity & Net Metering Support',
          desc: 'End-to-end support for DISCOM approvals, documentation, and grid meter installation.',
        },
        {
          title: 'Testing & Quality Assurance',
          desc: 'Performance testing, safety checks, and commissioning by qualified engineers to ensure reliability.',
        },
      ].map((card, i) => (
        <div
          key={i}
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
          <h4 style={{ color: '#00509E', marginBottom: '10px' }}>{card.title}</h4>
          <p style={{ color: '#444', lineHeight: '1.6' }}>{card.desc}</p>
        </div>
      ))}
    </div>

    {/* Why Choose Us */}
    <div style={{ backgroundColor: '#003366', color: '#fff', padding: '40px 20px', borderRadius: '12px', maxWidth: '1100px', margin: '0 auto 60px' }}>
      <h3 style={{ textAlign: 'center', marginBottom: '25px' }}>⚙️ Why Choose Sanrak Solentech?</h3>
      <ul style={{ listStyle: 'none', padding: 0, textAlign: 'center', lineHeight: '1.8', fontSize: '1.05rem' }}>
        <li>✅ Experienced solar engineers and certified technicians</li>
        <li>✅ Complete turnkey solutions — from design to delivery</li>
        <li>✅ High-quality materials and professional workmanship</li>
        <li>✅ Timely project completion with safety compliance</li>
        <li>✅ Post-installation support and maintenance services</li>
      </ul>
    </div>

    {/* Types of Installations */}
    <h3 style={{ textAlign: 'center', color: '#003366', marginBottom: '30px' }}>🌞 Types of Solar Installations We Offer</h3>
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px',
        maxWidth: '1000px',
        margin: '0 auto 60px',
      }}
    >
      {[
        'Residential Rooftop Solar Systems',
        'Commercial & Industrial Solar Plants',
        'Hybrid and Off-Grid Solar Solutions',
        'Solar Water Pumping & Street Light Systems',
      ].map((type, i) => (
        <div
          key={i}
          style={{
            backgroundColor: '#fff',
            borderRadius: '10px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
            padding: '20px',
            textAlign: 'center',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'translateY(-5px)';
            e.currentTarget.style.boxShadow = '0 6px 16px rgba(0, 0, 0, 0.12)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
          }}
        >
          <p style={{ color: '#00509E', fontWeight: '600' }}>{type}</p>
        </div>
      ))}
    </div>

    {/* Commitment Section */}
    <div style={{ textAlign: 'center', maxWidth: '900px', margin: '0 auto' }}>
      <h3 style={{ color: '#003366', marginBottom: '15px' }}>📈 Our Commitment</h3>
      <p style={{ color: '#444', lineHeight: '1.8', fontSize: '1rem' }}>
        We aim to empower every home and business with affordable, sustainable solar energy — helping customers save
        money, reduce carbon footprints, and move toward a cleaner tomorrow.
      </p>
    </div>
  </div>
);

export default InstallationServices;
