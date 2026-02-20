import React, { useEffect, useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { fetchReels } from '../services/api'; // Import API to fetch if state is missing
import './VideoPlayer.css';

const VideoPlayer = () => {
    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const [videoUrl, setVideoUrl] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const loadVideo = async () => {
            // 1. Try to get from state (Navigation)
            if (location.state && location.state.videoUrl) {
                setVideoUrl(location.state.videoUrl);
                setLoading(false);
                return;
            }

            // 2. Fallback: Fetch from API if refreshed
            try {
                console.log("Fetching video details for ID:", id);
                const allReels = await fetchReels();
                const foundReel = allReels.find(r => r.id.toString() === id);

                if (foundReel) {
                    setVideoUrl(foundReel.videoUrl);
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

        loadVideo();
    }, [id, location.state]);

    return (
        <div className="app-layout">
            <Sidebar />
            <div className="main-content">
                <Header />
                <div className="video-page-container">
                    {loading && <div className="loading">Loading Video...</div>}

                    {error && (
                        <div className="error-container">
                            <h2>{error}</h2>
                            <button onClick={() => navigate('/')}>Go Back Home</button>
                        </div>
                    )}

                    {!loading && !error && videoUrl && (
                        <div className="video-wrapper">
                            <video controls autoPlay className="main-video" key={videoUrl}>
                                <source src={videoUrl} type="video/mp4" />
                                <source src={videoUrl} type="application/x-mpegURL" />
                                Your browser does not support the video tag.
                            </video>
                            <div className="video-details">
                                <h2>Now Playing</h2>
                                <p>Video ID: {id}</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default VideoPlayer;
