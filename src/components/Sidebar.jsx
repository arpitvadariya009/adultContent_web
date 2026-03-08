"use client";

import React from 'react';

const Sidebar = ({ onCategoryClick, selectedCategory }) => {
    const categories = [
        "All", "4K Ultra HD", "60 FPS", "Amateur", "Asian", "ASMR", "BBW", "BDSM",
        "Big Ass", "Big Dick", "Big Tits", "Bisexual", "Blonde", "Blowjob", "Bondage",
        "Brunette", "Bukkake", "Creampie", "Cumshot", "Double Penetration", "Ebony",
        "Fetish", "Fisting", "Footjob", "For Women", "Gay", "Group Sex", "Handjob",
        "Hardcore", "HD Porn 1080p", "HD Sex", "Hentai", "Homemade", "Hotel",
        "Housewives", "HQ Porn", "Indian", "Interracial", "Japanese", "Latina",
        "Lesbian", "Lingerie", "Massage", "Masturbation", "Mature", "MILF", "Nurses",
        "Office", "Older Men", "Orgy", "Outdoor", "Petite", "Pornstar", "POV",
        "Public", "Redhead", "Shemale", "Small Tits", "Squirt", "Striptease",
        "Students", "Swinger", "Teen", "Threesome", "Toys", "Uniform", "Vintage",
        "VR Porn", "Webcam"
    ];

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 glass border-r-0 hidden md:flex flex-col p-6 z-50 transition-colors duration-300">
            {/* Categories Section */}
            <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
                <h3 className="px-2 mb-4 text-xs font-semibold text-textSecondary uppercase tracking-wider">
                    Categories
                </h3>
                <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-1">
                    {categories.map((cat) => {
                        const isActive = selectedCategory === (cat === "All" ? "" : cat);
                        return (
                            <button
                                key={cat}
                                onClick={() => onCategoryClick && onCategoryClick(cat)}
                                className={`w-full text-left px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 capitalize border border-transparent ${isActive
                                    ? 'bg-primary/10 text-primary border-primary/20'
                                    : 'text-textSecondary hover:bg-primary/10 hover:text-primary'
                                    }`}
                            >
                                {cat === 'Shemale' ? 'shemale (gay=2)' : cat}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="mt-auto px-4 py-6">
            </div>
        </aside>
    );
};

export default Sidebar;
