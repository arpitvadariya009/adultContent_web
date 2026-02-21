"use client";

import React, { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import TrendingBuzz from '@/components/TrendingBuzz';
import { useReels } from '@/context/ReelsContext';
import VideoCard from '@/components/VideoCard';

export default function Home() {
  const { reels: fetchedReels, loading } = useReels();
  const [reels, setReels] = useState([]);
  const [allReels, setAllReels] = useState([]);
  const [trending, setTrending] = useState([]);
  const [activeTab, setActiveTab] = useState('Popular');

  const tabs = ['Popular', 'New & Hot', 'Originals', 'Ranking'];

  useEffect(() => {
    if (fetchedReels && fetchedReels.length > 0) {
        setAllReels(fetchedReels);
        
        // Initial Random Sort for Trending
        // We rearrange this only when data first arrives to avoid re-shuffling on every render
        if (trending.length === 0) {
            const shuffled = [...fetchedReels].sort(() => 0.5 - Math.random());
            setTrending(shuffled.slice(0, 10));
            setReels(shuffled.slice(10, 60)); // Default for Popular
        }
    }
  }, [fetchedReels]);

  // Update displayed reels when tab changes
  useEffect(() => {
    if (allReels.length === 0) return;

    let newReels = [];
    // Simple simulation of different content feeds using shuffling/slicing
    if (activeTab === 'Popular') {
         newReels = allReels.slice(10, 60);
    } else if (activeTab === 'New & Hot') {
         newReels = [...allReels].sort(() => 0.5 - Math.random()).slice(0, 50);
    } else if (activeTab === 'Originals') {
         newReels = [...allReels].reverse().slice(0, 50);
    } else if (activeTab === 'Ranking') {
         newReels = allReels.slice(50, 100);
    }
    
    setReels(newReels);
  }, [activeTab, allReels]);

  return (
    <div className="flex bg-background min-h-screen text-textPrimary font-sans selection:bg-primary/30">
      <Sidebar />
      <main className="flex-1 md:ml-64 flex flex-col">
        <Header />
        
        <div className="p-6 md:p-8 pt-20 md:pt-24 space-y-8"> 
           {/* Tabs / Filter Bar */}
           <div className="flex gap-3 mb-8 pb-4 overflow-x-auto whitespace-nowrap scrollbar-hide mask-linear-fade">
               {tabs.map((tab) => (
                   <button 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 relative overflow-hidden group
                        ${activeTab === tab 
                            ? 'text-background scale-105 font-bold' 
                            : 'text-textSecondary hover:text-textPrimary bg-surface/5 border border-textPrimary/10 hover:border-textPrimary/30 hover:bg-surface/10'
                        }`}
                   >
                       <span className="relative z-10">{tab}</span>
                       {activeTab === tab && (
                           <span className="absolute inset-0 bg-gradient-to-r from-primary to-secondary animate-fade-in"></span>
                       )}
                   </button>
               ))}
           </div>

           {loading ? (
               <div className="h-64 flex flex-col items-center justify-center text-textSecondary space-y-4">
                   <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                   <p className="animate-pulse">Loading amazing content...</p>
               </div>
           ) : (
               <div className="animate-slide-up">
                
                {activeTab === 'Popular' && <TrendingBuzz reels={trending} />}
                
                <h3 className="text-2xl font-bold mb-6 mt-8 flex items-center gap-2">
                    <span className="w-1 h-8 bg-gradient-to-b from-primary to-secondary rounded-full"></span>
                    {activeTab === 'Popular' ? 'Trending Now' : activeTab}
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                    {reels.map((reel) => (
                        <VideoCard key={reel.id} reel={reel} />
                    ))}
                </div>
               </div>
           )}
        </div>
      </main>
    </div>
  );
}
