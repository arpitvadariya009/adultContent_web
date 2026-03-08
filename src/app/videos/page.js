"use client";

import React, { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import VideoCard from '@/components/VideoCard';
import { fetchEpornerVideos } from '@/services/api';

export default function VideosPage() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("");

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

  return (
    <div className="flex bg-background min-h-screen text-textPrimary font-sans selection:bg-primary/30">
      <Sidebar onCategoryClick={handleCategoryClick} selectedCategory={selectedCategory} />
      <main className="flex-1 md:ml-64 flex flex-col">
        <Header />
        
        <div className="p-6 md:p-8 pt-20 md:pt-24 space-y-8"> 

           {loading ? (
               <div className="h-64 flex flex-col items-center justify-center text-textSecondary space-y-4">
                   <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                   <p className="animate-pulse">Loading amazing content...</p>
               </div>
           ) : (
               <div className="animate-slide-up">
                
                {/* Category-based Content */}
                {selectedCategory === "ebony" ? (
                  <div className="text-center py-12">
                    <h2 className="text-3xl font-bold mb-4 text-primary">Ebony Videos</h2>
                    <p className="text-textSecondary mb-8">Discover the best ebony content with our curated collection</p>
                  </div>
                ) : selectedCategory === "amateur" ? (
                  <div className="text-center py-12">
                    <h2 className="text-3xl font-bold mb-4 text-primary">Amateur Videos</h2>
                    <p className="text-textSecondary mb-8">Real people, real moments - authentic amateur content</p>
                  </div>
                ) : selectedCategory === "milf" ? (
                  <div className="text-center py-12">
                    <h2 className="text-3xl font-bold mb-4 text-primary">MILF Videos</h2>
                    <p className="text-textSecondary mb-8">Experienced mature women in their prime</p>
                  </div>
                ) : selectedCategory && selectedCategory !== "" ? (
                  <div className="text-center py-12">
                    <h2 className="text-3xl font-bold mb-4 text-primary capitalize">{selectedCategory} Videos</h2>
                    <p className="text-textSecondary mb-8">Explore our collection of {selectedCategory} content</p>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <h2 className="text-3xl font-bold mb-4 text-primary">All Videos</h2>
                    <p className="text-textSecondary mb-8">Browse our complete collection of amazing videos</p>
                  </div>
                )}
                
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold flex items-center gap-2">
                        <span className="w-1 h-8 bg-gradient-to-b from-primary to-secondary rounded-full"></span>
                        Videos
                    </h3>
                    <div className="text-sm text-textSecondary">
                        Showing {videos.length} of {totalCount} videos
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
