"use client";

import React from 'react';
import { FaSearch, FaBell } from 'react-icons/fa';

const Header = () => {
    return (
        <header className="fixed top-0 right-0 z-40 w-full md:w-[calc(100%-16rem)] glass px-6 py-4 flex justify-between items-center transition-all duration-300">
            {/* Search Bar Removed */}
            <div className="flex-1"></div>

            {/* Actions */}
            <div className="flex items-center gap-6">
                <button className="relative text-textPrimary text-xl hover:text-primary transition-colors hidden sm:block">
                    <FaBell />
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-secondary rounded-full animate-pulse"></span>
                </button>
                <div className="w-9 h-9 rounded-full overflow-hidden border border-white/10 cursor-pointer hover:border-primary hover:shadow-neon transition-all duration-300">
                    <img
                        src="/assets/icon/app_icon.jpg"
                        alt="Profile"
                        className="w-full h-full object-cover"
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/40' }}
                    />
                </div>
            </div>
        </header>
    );
};

export default Header;
