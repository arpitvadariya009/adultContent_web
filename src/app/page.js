"use client";

import React, { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import VideoCard from '@/components/VideoCard';
import { fetchEpornerVideos } from '@/services/api';
import Link from 'next/link';

export default function Home() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchValue, setSearchValue] = useState("");

  const videosPerPage = 100;
  const maxVideos = 1000;
  const maxPages = Math.min(maxVideos / videosPerPage, 10);

  useEffect(() => {
    fetchVideos();
  }, [currentPage, selectedCategory]);

  const fetchVideos = async () => {
    setLoading(true);
    try {
      const data = await fetchEpornerVideos(currentPage, videosPerPage, selectedCategory, '5.00', '300');
      if (data && data.videos) {
        setVideos(data.videos);
        setTotalPages(Math.min(data.total_pages, maxPages));
        setTotalCount(Math.min(data.total_count, maxVideos));
      }
    } catch (error) {
      console.error('Error fetching videos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCategoryClick = (category) => {
    const query = category === "All" ? "" : category;
    setSelectedCategory(query);
    setCurrentPage(1); // Reset to first page when category changes
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSelectedCategory(searchValue.trim());
    setCurrentPage(1);
  };

  const chips = [
    'Free',
    'Amateur',
    'MILF',
    'Teen',
    'Asian',
    'Ebony',
    'Lesbian',
    'Blowjob',
    'Big Tits',
    'Big Ass',
    'Hardcore',
  ];

  return (
    <div className="flex bg-background min-h-screen text-textPrimary font-sans selection:bg-primary/30">
      <Sidebar onCategoryClick={handleCategoryClick} selectedCategory={selectedCategory} />
      <main className="flex-1 md:ml-64 flex flex-col">
        <Header />
        
        <div className="p-6 md:p-8 pt-20 md:pt-24 space-y-8"> 

          {/* Page Header (Xhamster-like listing) */}
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <h1 className="text-2xl md:text-3xl font-bold">
                  {selectedCategory ? `${selectedCategory} videos` : 'Videos'}
                </h1>
                <div className="text-sm text-textSecondary">
                  {loading ? 'Loading…' : `${totalCount} results`}
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 border-b border-white/10">
              <button className="py-2 text-sm font-semibold border-b-2 border-red-600 text-textPrimary">
                Videos
              </button>
              <button className="py-2 text-sm font-semibold text-textSecondary hover:text-textPrimary transition-colors">
                Short videos
              </button>
              <button className="py-2 text-sm font-semibold text-textSecondary hover:text-textPrimary transition-colors">
                Photos
              </button>
            </div>

            {/* Search + chips */}
            <div className="flex flex-col gap-3">
              <form onSubmit={handleSearch} className="flex gap-2">
                <input
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder="Search videos…"
                  className="flex-1 px-4 py-2 rounded-lg bg-white text-black border border-black/20 focus:outline-none focus:border-black/40 dark:bg-surface/10 dark:text-textPrimary dark:border-white/15 dark:focus:border-white/30"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-black text-white font-semibold hover:bg-black/90 transition-all dark:bg-white dark:text-black dark:hover:bg-white/90"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSearchValue('');
                    setSelectedCategory('');
                    setCurrentPage(1);
                  }}
                  className="px-4 py-2 rounded-lg bg-white text-black border border-black/20 hover:border-black/40 hover:bg-black/5 transition-all dark:bg-surface/10 dark:text-textPrimary dark:border-white/15 dark:hover:border-white/30 dark:hover:bg-white/5"
                >
                  Clear
                </button>
              </form>

              <div className="flex flex-wrap gap-2">
                {chips.map((chip) => {
                  const active = selectedCategory?.toLowerCase() === chip.toLowerCase();
                  return (
                    <button
                      key={chip}
                      onClick={() => {
                        setSelectedCategory(chip);
                        setCurrentPage(1);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${
                        active
                          ? 'bg-white text-black border-white'
                          : 'bg-surface/10 text-textPrimary border-white/15 hover:border-white/30 hover:bg-white/5'
                      }`}
                    >
                      {chip}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

           {loading ? (
               <div className="h-64 flex flex-col items-center justify-center text-textSecondary space-y-4">
                   <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                   <p className="animate-pulse">Loading amazing content...</p>
               </div>
           ) : (
               <div className="animate-slide-up">

                <div className="flex items-center justify-between mb-4">
                    <div className="text-sm text-textSecondary">
                        Showing {videos.length} videos
                    </div>
                    <div className="text-sm text-textSecondary">
                        Page {currentPage} of {totalPages}
                    </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-[5px]">
                    {videos.map((video) => (
                        <VideoCard key={video.id} reel={video} />
                    ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex justify-center items-center gap-2 mt-8">
                        <button
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="px-4 py-2 rounded-xl bg-surface/10 border border-white/20 text-textPrimary hover:border-white/50 hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300"
                        >
                            Previous
                        </button>
                        
                        <div className="flex gap-1">
                            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                                let pageNum;
                                if (totalPages <= 5) {
                                    pageNum = i + 1;
                                } else if (currentPage <= 3) {
                                    pageNum = i + 1;
                                } else if (currentPage >= totalPages - 2) {
                                    pageNum = totalPages - 4 + i;
                                } else {
                                    pageNum = currentPage - 2 + i;
                                }
                               
                                return (
                                    <button
                                        key={pageNum}
                                        onClick={() => handlePageChange(pageNum)}
                                        className={`px-4 py-2 rounded-xl transition-all duration-300 font-medium ${
                                            currentPage === pageNum
                                                ? 'bg-white text-black shadow-neon-sm'
                                                : 'bg-surface/10 border border-white/20 text-textPrimary hover:border-white/50 hover:bg-white/5'
                                        }`}
                                    >
                                        {pageNum}
                                    </button>
                                );
                            })}
                        </div>
                        
                        <button
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className="px-4 py-2 rounded-xl bg-surface/10 border border-white/20 text-textPrimary hover:border-white/50 hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300"
                        >
                            Next
                        </button>
                    </div>
                )}
               </div>
           )}
        </div>
      </main>
    </div>
  );
}
