import React from 'react';
import omServicesImg from '../assets/omServicesImg.jpeg';

const OMServices = () => (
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
    <div style={{ textAlign: 'center', maxWidth: '900px', margin: '0 auto 50px' }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: '700', color: '#0f172a', marginBottom: '10px' }}>
        Solar Operation & Maintenance (O&M) Services
      </h1>
      <h3 style={{ fontSize: '1.25rem', color: '#475569', marginBottom: '25px' }}>
        Reliable Maintenance for Maximum Solar Performance
      </h3>
      <p style={{ fontSize: '1rem', color: '#475569' }}>
        At <strong>Sanrak Solentech Pvt. Ltd.</strong>, we provide comprehensive Solar Operation & Maintenance (O&M)
        services to ensure your solar power system delivers maximum efficiency, safety, and long-term performance.  
        Our expert technicians monitor, maintain, and service solar plants for both rooftop and ground-mounted systems,
        keeping your investment protected and profitable.
      </p>
    </div>

    {/* Hero Image */}
    <img
      src={omServicesImg}
      alt="Solar O&M Services"
      style={{
        width: '100%',
        maxWidth: '900px',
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

    {/* Service Cards Section */}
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
          title: 'Regular Inspection & Preventive Maintenance',
          desc: 'Routine system check-ups to identify potential issues before they affect performance.',
        },
        {
          title: 'Panel Cleaning & Performance Optimization',
          desc: 'Dust and dirt reduce efficiency — we provide professional cleaning and performance testing for every array.',
        },
        {
          title: 'Inverter & Electrical Maintenance',
          desc: 'Inspection of inverters, DC/AC wiring, and switchgear to ensure stable power generation and safe operations.',
        },
        {
          title: 'Monitoring & Reporting',
          desc: 'Real-time performance monitoring, fault detection, and monthly performance reports for transparency.',
        },
        {
          title: 'System Troubleshooting & Repairs',
          desc: 'On-site fault diagnosis and quick resolution to minimize downtime.',
        },
        {
          title: 'Safety & Compliance Checks',
          desc: 'Verification of earthing, lightning protection, and adherence to MNRE and DISCOM standards.',
        },
      ].map((service, idx) => (
        <div
          key={idx}
          style={{
            backgroundColor: '#ffffff',
            padding: '25px 20px',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'translateY(-5px)';
            e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.12)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
          }}
        >
          <h3 style={{ color: '#0f172a', fontSize: '1.1rem', fontWeight: '600', marginBottom: '10px' }}>
            {service.title}
          </h3>
          <p style={{ color: '#475569', fontSize: '0.95rem' }}>{service.desc}</p>
        </div>
      ))}
    </div>

    {/* Why Choose Us Section */}
    <div
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        maxWidth: '1000px',
        margin: '0 auto 60px',
        padding: '40px 30px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
      }}
    >
      <h2 style={{ textAlign: 'center', color: '#0f172a', fontWeight: '700', marginBottom: '25px' }}>
        ⚙️ Why Choose Sanrak Solentech?
      </h2>
      <ul style={{ listStyle: 'none', padding: 0, lineHeight: '2', color: '#475569' }}>
        <li>✅ Skilled and certified solar technicians</li>
        <li>✅ Quick response and reliable maintenance support</li>
        <li>✅ End-to-end service for residential, commercial, and industrial systems</li>
        <li>✅ Cost-effective AMC (Annual Maintenance Contract) plans</li>
        <li>✅ 24/7 service assistance and periodic performance audits</li>
      </ul>
    </div>

    {/* Footer Section */}
    <div style={{ textAlign: 'center', maxWidth: '850px', margin: '0 auto' }}>
      <h2 style={{ color: '#0f172a', fontWeight: '700', marginBottom: '15px' }}>📈 Our Mission</h2>
      <p style={{ color: '#475569' }}>
        To deliver sustainable energy performance through professional maintenance, innovative solutions, and trusted
        service partnerships — ensuring every solar system operates at its best, every day.
      </p>
    </div>
  </div>
);

export default OMServices;
