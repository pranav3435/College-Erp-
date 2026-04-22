import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside className="erp-sidebar">
      <div className="erp-sidebar__brand">
        <img 
          className="erp-sidebar__logo" 
          src="https://www.pvgcoet.ac.in/wp-content/uploads/2019/06/cropped-pvg-logo-180x180.jpg" 
          alt="PVG COET&M" 
        />
        <div className="erp-sidebar__brand-text">
          <h2>PVG COET&M</h2>
          <span>ERP System</span>
        </div>
      </div>

      <nav className="erp-sidebar__nav">
        <div className="erp-nav-label">Modules</div>
        
        <NavLink 
          to="/dashboard" 
          className={({ isActive }) => `erp-nav-item ${isActive ? 'erp-nav-item--active' : ''}`}
        >
          <i className="fa-solid fa-gauge-high"></i>
          <span className="erp-nav-item__text">Dashboard</span>
        </NavLink>

        <NavLink 
          to="/timetable" 
          className={({ isActive }) => `erp-nav-item ${isActive ? 'erp-nav-item--active' : ''}`}
        >
          <i className="fa-solid fa-calendar-days"></i>
          <span className="erp-nav-item__text">Timetable</span>
        </NavLink>

        <NavLink 
          to="/planning" 
          className={({ isActive }) => `erp-nav-item ${isActive ? 'erp-nav-item--active' : ''}`}
        >
          <i className="fa-solid fa-book-open"></i>
          <span className="erp-nav-item__text">Academic Planning</span>
        </NavLink>
      </nav>

      <div className="erp-sidebar__footer">
        <div className="erp-avatar erp-avatar--md">AD</div>
        <div className="erp-sidebar__user-info">
          <p>Admin User</p>
          <span>Administrator</span>
        </div>
        <i className="fa-solid fa-right-from-bracket erp-sidebar__logout" style={{ cursor: 'pointer' }}></i>
      </div>
    </aside>
  );
};

export default Sidebar;
