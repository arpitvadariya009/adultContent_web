"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { FaArrowLeft, FaSun, FaMoon } from 'react-icons/fa';
import { useTheme } from '@/context/ThemeContext';

const Header = () => {
    const { theme, toggleTheme } = useTheme();
    const pathname = usePathname();
    const router = useRouter();
    const showBack = pathname?.startsWith('/video/');
    const isReels = pathname === '/reels' || pathname?.startsWith('/reels/');
    const isBrowse = !isReels;

    return (
        <header className="fixed top-0 right-0 z-40 w-full md:w-[calc(100%-16rem)] glass px-6 py-4 flex justify-between items-center transition-all duration-300">
            <div className="flex-1">
                {showBack ? (
                    <button
                        onClick={() => router.back()}
                        className="inline-flex items-center gap-2 text-sm font-semibold px-3 py-2 rounded-lg bg-surface/10 border border-white/15 hover:border-white/30 hover:bg-white/5 transition-all"
                    >
                        <FaArrowLeft />
                        Back
                    </button>
                ) : null}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1.5">
                <Link
                    href="/"
                    className={`px-4 py-2 rounded-lg border transition-all ${isBrowse
                        ? 'bg-red-600 text-white border-red-600'
                        : 'bg-white text-black border-black/20 hover:border-black/40'
                        }`}
                >
                    Browse
                </Link>
                <Link
                    href="/reels"
                    className={`px-4 py-2 rounded-lg border font-semibold transition-all ${isReels
                        ? 'bg-red-600 text-white border-red-600'
                        : 'bg-white text-black border-black/20 hover:border-black/40'
                        }`}
                >
                    Reels
                </Link>
                {/* Theme Toggle - Design Switch */}
                <div className="flex items-center">
                    <button
                        onClick={toggleTheme}
                        className={`relative w-12 h-6 rounded-full transition-all duration-300 focus:outline-none border ${theme === 'dark'
                            ? 'bg-black border-white'
                            : 'bg-white border-textPrimary/20'
                            }`}
                    >
                        <div
                            className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full transition-all duration-300 flex items-center justify-center ${theme === 'dark'
                                ? 'translate-x-6'
                                : 'translate-x-0'
                                }`}
                        >
                            {theme === 'dark' ? (
                                <FaMoon className="text-[12px] text-white" />
                            ) : (
                                <FaSun className="text-[12px] text-black" />
                            )}
                        </div>
                    </button>
                </div>

            </div>
        </header>
    );
};

export default Header;
