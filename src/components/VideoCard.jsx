"use client";

import React, { useState, useRef } from 'react';
import Link from 'next/link';

const VideoCard = ({ reel }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [currentThumbIndex, setCurrentThumbIndex] = useState(0);

    // ePorner data structure
    const duration = reel.length_min || reel.duration || "00:00";
    const views = reel.views ? `${(reel.views / 1000).toFixed(1)}k views` : "0 views";
    const title = reel.title || reel.description || reel.username || `Video #${reel.id}`;
    const keywordsText = (reel.keywords || reel.tags || '')
        .split(',')
        .map((k) => k.trim())
        .filter(Boolean)
        .slice(0, 6)
        .join(', ');
    const isValidImageUrl = (url) => {
        if (!url || typeof url !== 'string') return false;
        const cleaned = url.split('#')[0].split('?')[0].toLowerCase();
        return cleaned.endsWith('.jpg') || cleaned.endsWith('.jpeg') || cleaned.endsWith('.png');
    };

    const thumbs = (Array.isArray(reel.thumbs) ? reel.thumbs : []).filter((t) => isValidImageUrl(t?.src));
    const thumbnail = thumbs[0]?.src || reel.snapshotUrl || '';

    const hoverTimeoutRef = useRef(null);
    const rotationIntervalRef = useRef(null);
    const rotationStepRef = useRef(0);
    const touchHoldTimeoutRef = useRef(null);
    const touchHoldActiveRef = useRef(false);
    const suppressNextClickRef = useRef(false);
    const safeId = reel?.id != null ? String(reel.id) : '';
    const isNewRelease = safeId ? parseInt(safeId.slice(-1), 36) % 5 === 0 : false;

    const stopThumbRotation = () => {
        if (rotationIntervalRef.current) {
            clearInterval(rotationIntervalRef.current);
            rotationIntervalRef.current = null;
        }
        rotationStepRef.current = 0;
    };

    // Auto-rotate thumbnails (ONE full cycle only)
    const startThumbRotation = () => {
        stopThumbRotation();

        if (!thumbs || thumbs.length <= 1) return;

        rotationStepRef.current = 0;
        setCurrentThumbIndex(0);

        rotationIntervalRef.current = setInterval(() => {
            rotationStepRef.current += 1;

            setCurrentThumbIndex((prev) => {
                const nextIndex = prev + 1;
                return nextIndex >= thumbs.length ? thumbs.length - 1 : nextIndex;
            });

            // After showing the last thumb once, stop.
            if (rotationStepRef.current >= thumbs.length - 1) {
                stopThumbRotation();
            }
        }, 500);
    };

    const handleTouchStart = (e) => {
        // start after 500ms hold
        touchHoldActiveRef.current = false;
        if (touchHoldTimeoutRef.current) {
            clearTimeout(touchHoldTimeoutRef.current);
            touchHoldTimeoutRef.current = null;
        }

        touchHoldTimeoutRef.current = setTimeout(() => {
            touchHoldActiveRef.current = true;
            suppressNextClickRef.current = true;
            setIsHovered(true);
            setIsPlaying(false);
            startThumbRotation();
        }, 500);
    };

    const handleTouchEnd = () => {
        if (touchHoldTimeoutRef.current) {
            clearTimeout(touchHoldTimeoutRef.current);
            touchHoldTimeoutRef.current = null;
        }

        stopThumbRotation();
        setIsHovered(false);
        setIsPlaying(false);
        setCurrentThumbIndex(0);
        touchHoldActiveRef.current = false;
    };

    const handleClick = (e) => {
        if (suppressNextClickRef.current) {
            e.preventDefault();
            suppressNextClickRef.current = false;
        }
    };

    return (
        <Link href={`/video/${reel.id}`} className="group block relative"
            onClick={handleClick}
            onMouseEnter={() => {
                hoverTimeoutRef.current = setTimeout(() => {
                    setIsHovered(true);
                    setIsPlaying(false);
                    startThumbRotation();
                }, 400);
            }}
            onMouseLeave={() => {
                if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
                stopThumbRotation();
                setIsHovered(false);
                setIsPlaying(false);
                setCurrentThumbIndex(0);
            }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
        >
            <div className="relative aspect-video glass-panel rounded-sm overflow-hidden transition-all duration-500 transform group-hover:scale-105 border border-textSecondary/20 group-hover:border-primary/50 group-hover:z-10 bg-card">
                {/* Thumbnail Carousel */}
                {thumbnail ? (
                    <img
                        src={thumbs[currentThumbIndex]?.src || thumbnail}
                        alt={title}
                        className="w-full h-full object-cover transition-opacity duration-300 opacity-100"
                        onError={(e) => {
                            e.target.src = '/assets/icon/app_icon.jpg';
                        }}
                    />
                ) : null}

                {/* Thumbnail Navigation Dots */}
                {thumbs && thumbs.length > 1 && isHovered && (
                    <div className="absolute bottom-2 left-1/2 right-1/2 flex justify-center gap-1 z-20">
                        {thumbs.map((_, index) => (
                            <div
                                key={index}
                                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                                    currentThumbIndex === index
                                        ? 'bg-white scale-125'
                                        : 'bg-white/50 hover:bg-white/75'
                                }`}
                            />
                        ))}
                    </div>
                )}

                {/* Video Playback */}
                <div className="absolute inset-0 w-full h-full bg-black transition-opacity duration-300 opacity-0" />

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
                {!isLoading && (
                    <div className="absolute bottom-2 right-2 bg-surface/80 backdrop-blur-md text-textPrimary text-[10px] font-bold px-2 py-0.5 rounded-md z-20 transition-opacity border border-textPrimary/10">
                        {duration}
                    </div>
                )}
            </div>

            {/* Content Info */}
            <div className="mt-2 px-1">
                <h3 className="text-sm font-semibold text-textPrimary mb-1 line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                    {title}
                </h3>
                <div className="flex items-center text-xs text-textSecondary gap-2">
                    <span className="shrink-0">{views}</span>
                    {keywordsText ? (
                        <span className="flex-1 min-w-0 truncate">{keywordsText}</span>
                    ) : null}
                </div>
            </div>
        </Link>
    );
};

export default VideoCard;
