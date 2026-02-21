"use client";

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import HLSVideoPlayer from '@/components/HLSVideoPlayer';

// Helper to generate a consistent mock duration based on ID
const getMockDuration = (id) => {
    if (!id) return "05:00";
    const numId = parseInt(id, 10) || 0;
    // Generate minutes between 2 and 8
    const minutes = (numId % 7) + 2;
    // Generate seconds between 10 and 59
    const seconds = (numId % 50) + 10;
    return `${minutes}:${seconds}`;
};

const VideoCard = ({ reel }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Use consistent mock duration
    const duration = getMockDuration(reel.id);

    const hoverTimeoutRef = useRef(null);
    const isNewRelease = reel.id % 5 === 0;

    return (
        <Link href={`/video/${reel.id}`} className="group block relative"
            onMouseEnter={() => {
                hoverTimeoutRef.current = setTimeout(() => {
                    setIsHovered(true);
                    setIsPlaying(true);
                }, 800);
            }}
            onMouseLeave={() => {
                if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
                setIsHovered(false);
                setIsPlaying(false);
            }}
        >
            <div className="relative aspect-video glass-panel rounded-2xl overflow-hidden transition-all duration-500 transform group-hover:scale-105 group-hover:border-primary/50 group-hover:z-10 bg-card">
                {/* Thumbnail */}
                <img
                    src={reel.snapshotUrl}
                    alt={reel.username}
                    className={`w-full h-full object-cover transition-opacity duration-300 ${isPlaying ? 'opacity-0' : 'opacity-100'}`}
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/200x300' }}
                />

                {/* Video Playback */}
                <div className={`absolute inset-0 w-full h-full bg-black transition-opacity duration-300 ${isPlaying ? 'opacity-100' : 'opacity-0'}`}>
                    {isPlaying && (
                        <HLSVideoPlayer
                            src={reel.videoUrl}
                            className="w-full h-full object-cover"
                            muted={true}
                            loop={true}
                            autoPlay={true}
                        />
                    )}
                </div>

                {/* Loading Effect (3 Dots) */}
                {isLoading && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center space-x-1 z-10">
                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                    </div>
                )}

                {/* New Release Badge */}
                {isNewRelease && (
                    <div className="absolute top-2 left-2 bg-gradient-to-r from-primary to-secondary text-white text-[10px] font-bold px-2 py-0.5 rounded-full z-20 shadow-neon">
                        New Release
                    </div>
                )}

                {/* Duration Badge */}
                {!isPlaying && !isLoading && (
                    <div className="absolute bottom-2 right-2 bg-surface/80 backdrop-blur-md text-textPrimary text-[10px] font-bold px-2 py-0.5 rounded-md z-20 transition-opacity border border-textPrimary/10">
                        {duration}
                    </div>
                )}
            </div>

            {/* Content Info */}
            <div className="mt-3 px-1">
                <h3 className="text-sm font-semibold text-textPrimary mb-1 line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                    {reel.description || reel.username || `Video #${reel.id}`}
                </h3>
                <div className="flex items-center text-xs text-textSecondary gap-2">
                    <span className="truncate max-w-[100px]">{reel.username}</span>
                    <span className="w-1 h-1 bg-textSecondary rounded-full"></span>
                    <span>{(Math.random() * 10).toFixed(1)}k views</span>
                </div>
            </div>
        </Link>
    );
};

export default VideoCard;
