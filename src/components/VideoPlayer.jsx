"use client";

import React, { useEffect, useRef, useState } from 'react';

export default function VideoPlayer({
    src,
    poster,
    className,
    autoPlay = false,
    muted = false,
    loop = false,
    controls = true,
    onLoadedMetadata,
    isPlaying = false,
    onClick,
    hideTopOverlay = false
}) {
    const videoRef = useRef(null);
    const [error, setError] = useState('');
    const [quality, setQuality] = useState('360');
    const [showQualityMenu, setShowQualityMenu] = useState(false);
    const qualityMenuRef = useRef(null);

    const qualities = [
        { label: '240p', value: '240' },
        { label: '360p', value: '360' },
        { label: '480p', value: '480' }
    ];

    // Generate quality-specific embed URL
    const getQualityUrl = (baseEmbedUrl, quality) => {
        if (!baseEmbedUrl) return '';

        // Use URLSearchParams for clean parameter handling
        const [baseUrl, existingParams] = baseEmbedUrl.split('?');
        const params = new URLSearchParams(existingParams || '');

        params.set('quality', quality);
        params.set('autoplay', isPlaying ? '1' : '0');
        params.set('muted', muted ? '1' : '0');

        // If we are in muted/autoplay mode (hover preview), hide external controls
        if (muted && !controls) {
            params.set('controls', '0');
        }

        return `${baseUrl}?${params.toString()}`;
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (qualityMenuRef.current && !qualityMenuRef.current.contains(event.target)) {
                setShowQualityMenu(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        console.log(`[VideoPlayer] Initializing for src: ${src}`);
        console.log(`[VideoPlayer] Settings: autoPlay=${autoPlay}, muted=${muted}, isPlaying=${isPlaying}`);
    }, [src, autoPlay, muted, isPlaying]);

    const handleQualityChange = (newQuality) => {
        setQuality(newQuality);
        setShowQualityMenu(false);
    };

    return (
        <div className={`relative ${className}`}>
            <iframe
                ref={videoRef}
                src={getQualityUrl(src, quality)}
                className="w-full h-full"
                allowFullScreen
                allow="autoplay; fullscreen; picture-in-picture"
                onLoad={onLoadedMetadata}
                onClick={onClick}
                style={{ border: 'none' }}
            />

            {hideTopOverlay && (
                <div className="absolute top-0 left-0 right-0 h-12 bg-black pointer-events-none" />
            )}

            {/* Quality Control */}
            {controls && (
                <div className="absolute bottom-4 right-4 z-50" ref={qualityMenuRef}>
                    <button
                        onClick={() => setShowQualityMenu(!showQualityMenu)}
                        className="bg-black/70 text-white text-xs px-2 py-1 rounded hover:bg-black/80 transition-colors"
                    >
                        {quality}p
                    </button>

                    {showQualityMenu && (
                        <div className="absolute bottom-8 right-0 bg-black/80 rounded-lg overflow-hidden">
                            {qualities.map((q) => (
                                <button
                                    key={q.value}
                                    onClick={() => handleQualityChange(q.value)}
                                    className={`block w-full text-left text-xs px-3 py-2 hover:bg-white/20 transition-colors ${quality === q.value ? 'bg-white/10 text-primary' : 'text-white'
                                        }`}
                                >
                                    {q.label}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {error && (
                <div className="absolute top-2 left-2 bg-black/70 text-white text-[10px] p-2 rounded pointer-events-none z-50">
                    {error} (Check Console)
                </div>
            )}
        </div>
    );
}
