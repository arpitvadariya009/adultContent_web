import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <img src="/assets/icon/app_icon.jpg" alt="Logo" className="app-logo" />
                <h2>Kuku</h2>
            </div>
            <nav className="sidebar-nav">
                <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
                    <span className="icon">🏠</span> Home
                </NavLink>
                <NavLink to="/reels" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
                    <span className="icon">🎬</span> Reels
                </NavLink>
                <NavLink to="/profile" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
                    <span className="icon">👤</span> Profile
                </NavLink>
            </nav>
        </aside>
    );
};

export default Sidebar;
