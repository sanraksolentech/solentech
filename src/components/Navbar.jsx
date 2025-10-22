import React, { useState, useEffect, useRef } from 'react';
import './Navbar.css'; // Enhanced CSS will be provided below
import logo2 from '../assets/logo.jpg';

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const dropdownTimeoutRef = useRef(null);
  const navbarRef = useRef(null);

  // Check if screen is mobile size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 992);
      if (window.innerWidth >= 992) {
        setIsMobileMenuOpen(false);
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setOpenMenu(null);
        setActiveDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setActiveDropdown(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleMenu = (menuName) => {
    if (isMobile) {
      setOpenMenu(openMenu === menuName ? null : menuName);
    } else {
      // Clear any existing timeout
      if (dropdownTimeoutRef.current) {
        clearTimeout(dropdownTimeoutRef.current);
      }

      if (openMenu === menuName) {
        // Set a small delay before closing to prevent flickering
        dropdownTimeoutRef.current = setTimeout(() => {
          setOpenMenu(null);
          setActiveDropdown(null);
        }, 100);
      } else {
        setOpenMenu(menuName);
        setActiveDropdown(menuName);
      }
    }
  };

  const handleMouseEnter = (menuName) => {
    if (!isMobile) {
      if (dropdownTimeoutRef.current) {
        clearTimeout(dropdownTimeoutRef.current);
      }
      setOpenMenu(menuName);
      setActiveDropdown(menuName);
    }
  };

  const handleMouseLeave = () => {
    if (!isMobile) {
      dropdownTimeoutRef.current = setTimeout(() => {
        setOpenMenu(null);
        setActiveDropdown(null);
      }, 200);
    }
  };

  const menuItems = [
    {
      title: 'Train & Hire Program',
      link: '/train-hire',
      description: '100% well trained teachers',
      icon: 'fa-graduation-cap',
      submenu: [
        { 
          title: '45 Days Training & 100% Placement', 
          link: '/train-hire/45days',
          description: 'Quick career start program'
        },
        { 
          title: 'Solar Technician Training', 
          link: '/train-hire/technician',
          description: 'Technical skills development'
        },
      ]
    },
    {
      title: 'Solar Installation & O&M',
      link: '/solar-installation',
      description: 'Total site maintenance',
      icon: 'fa-solar-panel',
      submenu: [
        { 
          title: 'O&M Services', 
          link: '/solar-installation/om',
          description: 'Operations and maintenance'
        },
        { 
          title: 'Installation Services', 
          link: '/solar-installation/installation',
          description: 'Professional setup'
        },
        
      ]
    },
    {
      title: 'Manpower Supply',
      link: '/manpower',
      icon: 'fa-users'
    },
    {
      title: 'Contact',
      link: '/contact',
      icon: 'fa-envelope'
    }
  ];

  return (
    <nav className="navbar" ref={navbarRef}>
      <div className="navbar-container">
        <div className="navbar-logo">
          <a href="/">
            <img 
              src={logo2} 
              alt="Logo2"
              style={{
                maxWidth: '150px',     // Maximum width
                width: '100px',        // Default width
                height: 'auto',
                display: 'block',
                margin: '0 auto',      // Center horizontally
                '@media (max-width: 768px)': {
                  width: '80px'        // Smaller width on mobile
                }
              }}
            />
            <span className="logo-text">SANRAK SOLENTECH</span>
          </a>
        </div>
        
        {/* Mobile menu toggle */}
       
        
        <ul className={`navbar-menu ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          {menuItems.map((item, index) => (
            <li 
              key={index} 
              className={`navbar-item ${item.submenu ? 'has-submenu' : ''} ${activeDropdown === item.title ? 'active-dropdown' : ''}`}
              onMouseEnter={() => item.submenu && handleMouseEnter(item.title)}
              onMouseLeave={() => item.submenu && handleMouseLeave()}
            >
              <a 
                href={item.link} 
                onClick={(e) => {
                  if (item.submenu && isMobile) {
                    e.preventDefault();
                    toggleMenu(item.title);
                  }
                }}
              >
                {item.icon && <i className={`fas ${item.icon}`}></i>}
                {item.title}
                {item.submenu && (
                  <span className={`dropdown-arrow ${openMenu === item.title ? 'open' : ''}`}>
                    <i className="fas fa-chevron-down"></i>
                  </span>
                )}
              </a>
              
              {item.submenu && (
                <div className={`submenu ${openMenu === item.title ? 'open' : ''}`}>
                  <div className="submenu-content">
                    {item.description && (
                      <div className="submenu-header">
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                      </div>
                    )}
                    <ul className="submenu-list">
                      {item.submenu.map((subItem, subIndex) => (
                        <li key={subIndex} className="submenu-item">
                          <a href={subItem.link}>
                            <h4>{subItem.title}</h4>
                            {subItem.description && <p>{subItem.description}</p>}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;