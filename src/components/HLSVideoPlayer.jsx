"use client";

import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';

export default function HLSVideoPlayer({
    src,
    poster,
    className,
    autoPlay = false,
    muted = false,
    loop = false,
    controls = false,
    onLoadedMetadata,
    isPlaying = false,
    onClick
}) {
    const videoRef = useRef(null);
    const hlsRef = useRef(null);
    const [error, setError] = useState('');

    useEffect(() => {
        const video = videoRef.current;
        if (!video || !src) return;

        console.log(`[HLSVideoPlayer] Initializing for src: ${src}`);
        console.log(`[HLSVideoPlayer] Settings: autoPlay=${autoPlay}, muted=${muted}, isPlaying=${isPlaying}`);

        // Standard Video Events Logging
        const logEvent = (e) => console.log(`[Video Event] ${e.type}`, video.error || '');
        const events = ['loadstart', 'loadedmetadata', 'play', 'playing', 'pause', 'waiting', 'error', 'stalled', 'suspend'];
        events.forEach(evt => video.addEventListener(evt, logEvent));

        // Enforce mute logic
        video.muted = muted;

        const playVideo = () => {
            console.log("[HLSVideoPlayer] Attempting to play...");
            if (muted) video.muted = true;

            var promise = video.play();
            if (promise !== undefined) {
                promise.then(() => {
                    console.log("[HLSVideoPlayer] Playback started successfully");
                    setError('');
                }).catch(error => {
                    console.warn("[HLSVideoPlayer] Autoplay prevented:", error);

                    if (!muted) {
                        console.log("[HLSVideoPlayer] Retrying with mute...");
                        video.muted = true;
                        video.play()
                            .then(() => console.log("[HLSVideoPlayer] Playback started (muted)"))
                            .catch(e => {
                                console.error("[HLSVideoPlayer] Muted retry failed:", e);
                                setError(`Autoplay blocked: ${e.message}`);
                            });
                    } else {
                        setError(`Autoplay blocked: ${error.message}`);
                    }
                });
            }
        };

        if (Hls.isSupported()) {
            console.log("[HLSVideoPlayer] HLS is supported. Creating hls.js instance.");
            const hls = new Hls({
                enableWorker: true,
                lowLatencyMode: true,
                debug: true, // User requested logs
            });
            hlsRef.current = hls;

            hls.loadSource(src);
            hls.attachMedia(video);

            hls.on(Hls.Events.MANIFEST_PARSED, () => {
                console.log("[HLSVideoPlayer] Manifest Parsed. Ready.");
                if (autoPlay || isPlaying) {
                    playVideo();
                }
            });

            hls.on(Hls.Events.ERROR, (event, data) => {
                console.error("[HLS Error]", data);
                if (data.fatal) {
                    switch (data.type) {
                        case Hls.ErrorTypes.NETWORK_ERROR:
                            console.error("[HLS Error] Network Error - trying to recover...");
                            hls.startLoad();
                            break;
                        case Hls.ErrorTypes.MEDIA_ERROR:
                            console.error("[HLS Error] Media Error - trying to recover...");
                            hls.recoverMediaError();
                            break;
                        default:
                            console.error("[HLS Error] Fatal Error - destroying...");
                            hls.destroy();
                            break;
                    }
                }
            });

        } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
            console.log("[HLSVideoPlayer] Native HLS supported (Safari).");
            video.src = src;
            video.addEventListener('loadedmetadata', () => {
                if (autoPlay || isPlaying) playVideo();
            });
        } else {
            console.error("[HLSVideoPlayer] HLS not supported and native playback unavailable.");
            setError("HLS not supported");
        }

        return () => {
            // Cleanup
            events.forEach(evt => video.removeEventListener(evt, logEvent));
            if (hlsRef.current) {
                hlsRef.current.destroy();
            }
        };
    }, [src]);

    // Handle external play/pause and Mute updates
    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        video.muted = muted;
        console.log(`[HLSVideoPlayer] Prop Update: isPlaying=${isPlaying}, muted=${muted}`);

        if (isPlaying) {
            var promise = video.play();
            if (promise !== undefined) {
                promise.catch(error => {
                    console.error("[HLSVideoPlayer] Play prop failed:", error);
                    if (!muted) {
                        video.muted = true;
                        video.play().catch(e => console.error("[HLSVideoPlayer] Retry failed", e));
                    }
                });
            }
        } else {
            video.pause();
        }
    }, [isPlaying, muted]);

    return (
        <div className={`relative ${className}`}>
            <video
                ref={videoRef}
                poster={poster}
                className="w-full h-full object-cover"
                muted={muted}
                loop={loop}
                controls={controls}
                playsInline
                onLoadedMetadata={onLoadedMetadata}
                onClick={onClick}
            />
            {error && (
                <div className="absolute top-2 left-2 bg-black/70 text-white text-[10px] p-2 rounded pointer-events-none z-50">
                    {error} (Check Console)
                </div>
            )}
        </div>
    );
}
