import React from 'react';
import './Header.css';

const Header = () => {
    return (
        <header className="header">
            <div className="search-bar-container">
                <span className="search-icon">🔍</span>
                <input
                    type="text"
                    placeholder="Search on Kuku"
                    className="search-input"
                />
            </div>
            <div className="header-actions">
                <button className="icon-btn">🔔</button>
                <div className="profile-pic">
                    <img src="/assets/icon/app_icon.jpg" alt="Profile" />
                </div>
            </div>
        </header>
    );
};

export default Header;
