import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchReels } from '../services/api';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import TrendingBuzz from '../components/TrendingBuzz';
import './Home.css';

const Home = () => {
    const [reels, setReels] = useState([]);
    const [trending, setTrending] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const loadReels = async () => {
            const data = await fetchReels();
            if (data && data.length > 0) {
                // Shuffle for random feed
                const shuffled = data.sort(() => 0.5 - Math.random());

                // Split into Trending (10) and Main Grid (Rest)
                setTrending(shuffled.slice(0, 10));
                setReels(shuffled.slice(10, 60)); // Limit grid to 50 for performance
            }
            setLoading(false);
        };
        loadReels();
    }, []);

    if (loading) return <div className="loading">Loading...</div>;

    return (
        <div className="app-layout">
            <Sidebar />
            <div className="main-content">
                <Header />

                <div className="content-area">
                    {/* Tabs (Visual only for now) */}
                    <div className="tabs-container">
                        <button className="tab active">Popular</button>
                        <button className="tab">New & Hot</button>
                        <button className="tab">Originals</button>
                        <button className="tab">Ranking</button>
                    </div>

                    <TrendingBuzz reels={trending} />

                    <h3 className="section-title">Popular Shows</h3>
                    <div className="reels-grid">
                        {reels.map((reel) => (
                            <div
                                key={reel.id}
                                className="reel-card"
                                onClick={() => navigate(`/video/${reel.id}`, { state: { videoUrl: reel.videoUrl } })}
                            >
                                <div className="thumbnail-wrapper">
                                    <img
                                        src={reel.snapshotUrl || '/assets/icon/app_icon.jpg'}
                                        alt={reel.username}
                                        className="reel-thumbnail"
                                        onError={(e) => { e.target.src = '/assets/icon/app_icon.jpg' }}
                                    />
                                    <span className="duration-badge">EP 1</span>
                                </div>
                                <div className="reel-info">
                                    <h3>{reel.username}</h3>
                                    <p>{(reel.description || `Video #${reel.id}`).substring(0, 30)}...</p>
                                    <div className="meta-info">
                                        <span>👁 {(Math.random() * 10).toFixed(1)}M</span>
                                        <span>• 12m</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Pagination Placeholder */}
                    <div className="pagination">
                        <button className="page-btn active">1</button>
                        <button className="page-btn">2</button>
                        <button className="page-btn">3</button>
                        <span className="dots">...</span>
                        <button className="page-btn">10</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
