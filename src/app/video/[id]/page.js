"use client";

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import { fetchEpornerVideos } from '@/services/api';
import Link from 'next/link';
import { FaArrowLeft } from 'react-icons/fa';
import VideoPlayer from '@/components/VideoPlayer';
import VideoCard from '@/components/VideoCard';

export default function VideoPlayerPage() { 
  const { id } = useParams();
  const router = useRouter();
  const [video, setVideo] = useState(null);
  const [relatedVideos, setRelatedVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadVideo = async () => {
      try {
        // Fetch multiple pages to find the video
        let foundVideo = null;
        let allVideos = [];
        
        for (let page = 1; page <= 10; page++) {
          const data = await fetchEpornerVideos(page, 100);
          if (data && data.videos) {
            const video = data.videos.find(v => v.id === id);
            if (video) {
              foundVideo = video;
              allVideos = data.videos.filter(v => v.id !== id);
              break;
            }
          }
        }

        if (foundVideo) {
          setVideo(foundVideo);
          setRelatedVideos(allVideos.slice(0, 12)); // Show 12 related videos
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

           {!loading && !error && video && (
             <div className="w-full max-w-6xl flex flex-col gap-6 pt-20 animate-slide-up">
                {/* Title + Stats */}
                <div className="w-full px-2">
                    <h1 className="text-xl md:text-2xl font-bold text-textPrimary leading-snug">
                        {video.title}
                    </h1>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-textSecondary text-sm">
                        <span>{video.views?.toLocaleString?.() || 0} views</span>
                        <span>{video.length_min}</span>
                        {video.added ? (
                            <span>
                                {new Date(video.added).toLocaleDateString()}
                            </span>
                        ) : null}
                    </div>

                    {video.keywords && (
                        <div className="mt-3 flex flex-wrap gap-2">
                            {video.keywords
                                .split(',')
                                .map((k) => k.trim())
                                .filter(Boolean)
                                .slice(0, 14)
                                .map((keyword, index) => (
                                    <span
                                        key={index}
                                        className="text-xs px-2.5 py-1 rounded-sm border bg-gray-200/80 text-gray-800 border-gray-300 hover:bg-gray-200 transition-colors dark:bg-black/40 dark:text-textPrimary dark:border-white/10 dark:hover:bg-black/55 truncate max-w-[160px]"
                                        title={keyword}
                                    >
                                        {keyword}
                                    </span>
                                ))}
                        </div>
                    )}
                </div>

                {/* Player */}
                <div className="w-full px-2">
                    <div className="relative w-full aspect-video bg-black rounded-sm overflow-hidden border border-textPrimary/10">
                        <VideoPlayer
                            src={video.embed}
                            className="w-full h-full"
                            controls={true}
                            autoPlay={true}
                            isPlaying={true}
                            hideTopOverlay={true}
                        />
                    </div>
                </div>

                {/* Related Videos Grid */}
                {relatedVideos.length > 0 && (
                    <div className="w-full border-t border-gray-800 pt-8">
                        <h3 className="text-xl font-semibold mb-6 px-2">More Like This</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[5px]">
                            {relatedVideos.map((video) => (
                                <VideoCard key={video.id} reel={video} />
                            ))}
                        </div>
                    </div>
                )}
             </div>
           )}
        </div>
      </main>
    </div>
  );
}
