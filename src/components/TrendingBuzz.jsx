"use client";

import React from 'react';
import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';

const TrendingBuzz = ({ reels }) => {
    if (!reels || reels.length === 0) return null;

    return (
        <div className="mb-8">
            <div className="flex justify-between items-center mb-4 px-1">
                <h3 className="text-textPrimary text-lg font-semibold">Trending Buzz</h3>
                <FaArrowRight className="text-textSecondary cursor-pointer hover:text-textPrimary transition-colors" />
            </div>

            {/* Horizontal Scroll Container */}
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                {reels.map((reel) => (
                    <Link
                        key={reel.id}
                        href={`/video/${reel.id}`}
                        className="flex flex-col items-center cursor-pointer flex-shrink-0 w-20 group"
                    >
                        <div className="relative mb-2 w-[76px] h-[76px] rounded-full p-[3px] bg-gradient-to-tr from-primary to-secondary group-hover:scale-105 transition-transform duration-200">
                            <div className="w-full h-full rounded-full bg-black border-2 border-black overflow-hidden relative">
                                <img
                                    src={reel.snapshotUrl}
                                    alt={reel.username}
                                    className="w-full h-full object-cover"
                                    onError={(e) => { e.target.src = 'https://via.placeholder.com/70' }}
                                />
                            </div>
                        </div>
                        <p className="text-textPrimary text-xs text-center w-full truncate px-1 group-hover:text-primary transition-colors">
                            {reel.username}
                        </p>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default TrendingBuzz;
