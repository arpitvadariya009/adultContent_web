"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaHome, FaFilm, FaLock, FaSun, FaMoon } from 'react-icons/fa'; // Using App Icons
import { useTheme } from '@/context/ThemeContext';

const Sidebar = () => {
    const pathname = usePathname();
    const { theme, toggleTheme } = useTheme();

    const navItems = [
        { name: 'Home', path: '/', icon: <FaHome /> },
        { name: 'Reels', path: '/reels', icon: <FaFilm /> },
        { name: 'Privacy Policy', path: '/profile', icon: <FaLock /> },
    ];

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 glass border-r-0 hidden md:flex flex-col p-6 z-50 transition-colors duration-300">
            <div className="flex items-center gap-4 mb-12 px-2">
                <div className="relative group">
                    <div className="absolute inset-0 bg-primary blur-md opacity-20 group-hover:opacity-60 transition-opacity"></div>
                    <img
                        src="/assets/icon/app_icon.jpg"
                        alt="Logo"
                        className="relative w-10 h-10 rounded-xl shadow-2xl"
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/40' }}
                    />
                </div>
                <h2 className="text-primary text-3xl font-bold tracking-tight">
                    Kuku
                </h2>
            </div>
            <nav className="flex flex-col gap-3">
                {navItems.map((item) => {
                    const isActive = pathname === item.path;
                    return (
                        <Link
                            key={item.name}
                            href={item.path}
                            className={`relative flex items-center gap-4 px-4 py-3.5 rounded-xl text-base font-medium transition-all duration-300 group overflow-hidden border
                              ${isActive
                                    ? 'bg-primary/10 text-primary shadow-neon border-primary/20'
                                    : 'text-textSecondary border-textPrimary/10 hover:bg-surface hover:text-primary hover:border-primary/30 hover:pl-6'
                                }
                            `}
                        >
                            {isActive && (
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full"></div>
                            )}
                            <span className={`text-xl transition-colors duration-300 ${isActive ? 'text-primary' : 'group-hover:text-primary'}`}>
                                {item.icon}
                            </span>
                            {item.name}
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-auto px-4 py-6">
                {/* Theme Toggle */}
                <button
                    onClick={toggleTheme}
                    className="w-full flex items-center justify-center gap-3 px-4 py-3 mb-4 rounded-xl glass-panel border border-white/10 hover:border-primary/50 text-textSecondary hover:text-primary transition-all duration-300 group"
                >
                    {theme === 'dark' ? <FaMoon className="group-hover:-rotate-12 transition-transform duration-300" /> : <FaSun className="group-hover:rotate-90 transition-transform duration-500" />}
                    <span className="font-medium">{theme === 'dark' ? 'Night Mode' : 'Day Mode'}</span>
                </button>

                <div className="glass-panel p-4 rounded-xl text-center">
                    <p className="text-xs text-textSecondary">© 2026 Kuku Stream</p>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
