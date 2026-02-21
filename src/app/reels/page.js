"use client";

import React, { useEffect, useState, useRef } from 'react';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import { fetchReels } from '@/services/api';
import { FaHeart, FaComment, FaShare, FaVolumeMute, FaVolumeUp } from 'react-icons/fa';
import HLSVideoPlayer from '@/components/HLSVideoPlayer';

const ReelItem = ({ reel }) => {
    const containerRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(true); // Start Muted for Autoplay policy

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsPlaying(true);
                } else {
                    setIsPlaying(false);
                }
            },
            { threshold: 0.6 }
        );

        if (containerRef.current) {
            observer.observe(containerRef.current);
        }

        return () => {
            if (containerRef.current) {
                observer.unobserve(containerRef.current);
            }
        };
    }, []);

    const togglePlay = () => {
        setIsPlaying(!isPlaying);
    };

    const toggleMute = (e) => {
        e.stopPropagation();
        setIsMuted(!isMuted);
    };

    return (
        <div ref={containerRef} className="h-screen w-full snap-start relative flex items-center justify-center bg-background border-b border-textPrimary/10">
            {/* Video Container */}
            <div className="relative h-full w-full max-w-md bg-black group">
                <HLSVideoPlayer
                    src={reel.videoUrl} 
                    className="h-full w-full object-cover cursor-pointer"
                    loop={true}
                    muted={isMuted} // Controlled mute state
                    autoPlay={false} // Controlled by isPlaying
                    isPlaying={isPlaying}
                    onClick={togglePlay}
                    poster={reel.snapshotUrl}
                />
                
                {/* Mute Toggle Button */}
                <button 
                    onClick={toggleMute}
                    className="absolute top-4 right-4 bg-black/50 p-2 rounded-full text-white hover:bg-black/70 transition-colors z-20"
                >
                    {isMuted ? <FaVolumeMute size={20} /> : <FaVolumeUp size={20} />}
                </button>

                {/* Overlay Info */}
                <div className="absolute bottom-4 left-4 right-16 p-4 pointer-events-none">
                    <div className="flex items-center mb-2">
                        <div className="w-10 h-10 rounded-full border border-white overflow-hidden mr-3">
                            <img 
                                src={reel.snapshotUrl} 
                                className="w-full h-full object-cover" 
                                onError={(e) => {e.target.src = '/assets/icon/app_icon.jpg'}}
                            />
                        </div>
                        <h3 className="font-bold text-white shadow-black drop-shadow-md">{reel.username}</h3>
                    </div>
                    <p className="text-sm text-gray-200 line-clamp-2 drop-shadow-md">{reel.description || "Amazing video #viral #trending"}</p>
                </div>

                {/* Side Actions Removed */}
            </div>
        </div>
    );
};

import { useReels } from '@/context/ReelsContext';

export default function Reels() {
  const { reels, loading } = useReels();

  return (
    <div className="flex bg-background min-h-screen text-textPrimary overflow-hidden h-screen">
      <Sidebar />
      <main className="flex-1 md:ml-64 flex flex-col h-full bg-background relative">
        <div className="absolute top-0 left-0 w-full z-10">
            <Header />
        </div>
        
        {loading ? (
            <div className="flex items-center justify-center h-full text-textSecondary">Loading Reels...</div>
        ) : (
            <div className="h-full snap-y snap-mandatory overflow-y-scroll scrollbar-hide">
                {reels.map((reel) => (
                    <ReelItem key={reel.id} reel={reel} />
                ))}
            </div>
        )}
      </main>
    </div>
  );
}
