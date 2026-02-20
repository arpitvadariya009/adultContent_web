import React from 'react';
import { useNavigate } from 'react-router-dom';
import './TrendingBuzz.css';

const TrendingBuzz = ({ reels }) => {
    const navigate = useNavigate();

    if (!reels || reels.length === 0) return null;

    return (
        <div className="trending-buzz">
            <div className="section-header">
                <h3>Trending Buzz</h3>
                <span className="arrow">➔</span>
            </div>
            <div className="trending-list">
                {reels.map((reel) => (
                    <div
                        key={reel.id}
                        className="trending-item"
                        onClick={() => navigate(`/video/${reel.id}`, { state: { videoUrl: reel.videoUrl } })}
                    >
                        <div className="avatar-wrapper">
                            <div className="gradient-border">
                                <div className="avatar-inner">
                                    <img
                                        src={reel.snapshotUrl || '/assets/icon/app_icon.jpg'}
                                        alt={reel.username}
                                        className="avatar-img"
                                        onError={(e) => { e.target.src = '/assets/icon/app_icon.jpg' }}
                                    />
                                </div>
                            </div>
                        </div>
                        <p className="username">{reel.username}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TrendingBuzz;
