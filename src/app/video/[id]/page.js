"use client";

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import { fetchReels } from '@/services/api';
import Link from 'next/link';
import { FaArrowLeft } from 'react-icons/fa';
import HLSVideoPlayer from '@/components/HLSVideoPlayer';
import VideoCard from '@/components/VideoCard';

export default function VideoPlayer() { 
  const { id } = useParams();
  const router = useRouter();
  const [videoUrl, setVideoUrl] = useState('');
  const [relatedReels, setRelatedReels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadVideo = async () => {
      try {
        const allReels = await fetchReels();
        const foundReel = allReels.find(r => r.id.toString() === id);

        if (foundReel) {
          setVideoUrl(foundReel.videoUrl);
          // Filter out the current video and shuffle/limit if needed
          const others = allReels.filter(r => r.id.toString() !== id);
          setRelatedReels(others);
        } else {
          setError("Video not found");
        }
      } catch (err) {
        console.error(err);
        setError("Failed to load video");
      } finally {
        setLoading(false);
      }
    };

    if (id) loadVideo();
  }, [id]);

  return (
    <div className="flex bg-background min-h-screen text-textPrimary">
      <Sidebar />
      <main className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <Header />
        
        <div className="flex-1 p-4 md:p-8 flex flex-col items-center">
           {loading && <div className="text-textSecondary mt-20 animate-pulse">Loading Video...</div>}
           
           {error && (
             <div className="text-center mt-20">
               <h2 className="text-xl text-red-500 mb-4">{error}</h2>
               <Link href="/" className="bg-primary px-4 py-2 rounded text-background hover:bg-opacity-80">
                 Back to Home
               </Link>
             </div>
           )}

           {!loading && !error && videoUrl && (
             <div className="w-full max-w-6xl flex flex-col gap-10">
                {/* Back Button */}
                <div className="w-full flex justify-start px-2">
                    <button 
                        onClick={() => router.back()} 
                        className="flex items-center gap-2 text-textPrimary hover:text-primary transition-colors"
                    >
                        <FaArrowLeft className="text-xl" />
                        <span className="font-medium">Back</span>
                    </button>
                </div>

                <div className="w-full flex flex-col items-center pt-16 animate-slide-up">
                    <div className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden border border-textPrimary/10">
                         <HLSVideoPlayer
                            src={videoUrl}
                            className="w-full h-full object-contain"
                            controls={true}
                            autoPlay={true}
                          />
                    </div>
                    <div className="w-full max-w-4xl mt-4 px-2">
                        <h1 className="text-2xl font-bold text-textPrimary mb-1">Now Playing</h1>
                        <p className="text-textSecondary text-sm">Video ID: {id}</p>
                    </div>
                </div>

                {/* Related Videos Grid */}
                <div className="w-full border-t border-gray-800 pt-8">
                    <h3 className="text-xl font-semibold mb-6 px-2">More Like This</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
                        {relatedReels.map((reel) => (
                            <VideoCard key={reel.id} reel={reel} />
                        ))}
                    </div>
                </div>
             </div>
           )}
        </div>
      </main>
    </div>
  );
}
