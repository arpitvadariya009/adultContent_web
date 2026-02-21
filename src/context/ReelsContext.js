"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchReels } from '@/services/api';

const ReelsContext = createContext();

export const ReelsProvider = ({ children, initialReels = [] }) => {
    const [reels, setReels] = useState(initialReels);
    const [loading, setLoading] = useState(initialReels.length === 0);

    useEffect(() => {
        const loadReels = async () => {
            try {
                const data = await fetchReels();
                if (data && data.length > 0) {
                    setReels(data);
                }
            } catch (error) {
                console.error("Failed to load reels:", error);
            } finally {
                setLoading(false);
            }
        };

        // Only fetch if not already loaded (or we could add a force refresh logic later)
        if (reels.length === 0) {
            loadReels();
        }
    }, []); // Empty dependency array ensures this runs once heavily

    const refreshReels = async () => {
        setLoading(true);
        const data = await fetchReels();
        if (data) setReels(data);
        setLoading(false);
    };

    return (
        <ReelsContext.Provider value={{ reels, loading, refreshReels }}>
            {children}
        </ReelsContext.Provider>
    );
};

export const useReels = () => useContext(ReelsContext);
