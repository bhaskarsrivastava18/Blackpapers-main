"use client";

import { useState, useEffect, useRef } from "react";

interface Video {
  id?: string;
  title?: string;
  url: string;
  captionLink?: string;
}

interface VideoMarqueeProps {
  videos?: Video[];
  showTitle?: boolean;
  isTestimonail?: boolean;
}

const defaultVideos: Video[] = [
  {
    id: "IJ-0vUA0HQg",
    title: "",
    url: "https://youtube.com/shorts/IJ-0vUA0HQg",
    captionLink: "",
  },
  {
    id: "hEZUFDgSc4Q",
    title: "",
    url: "https://www.youtube.com/shorts/hEZUFDgSc4Q",
    captionLink: "",
  },
  {
    id: "h4q_oKgbNaY",
    title: "",
    url: "https://youtube.com/shorts/h4q_oKgbNaY",
    captionLink: "",
  },
  {
    id: "9hxPyHoHMls",
    title: "",
    url: "https://www.youtube.com/shorts/9hxPyHoHMls",
    captionLink: "",
  },
  {
    id: "Nbsala1MVJ4",
    title: "",
    url: "https://www.youtube.com/shorts/Nbsala1MVJ4",
    captionLink: "",
  },

  // {
  //   id: "a084u3dpDd8",
  //   title: "",
  //   url: "https://youtube.com/shorts/a084u3dpDd8?feature=share",
  //   captionLink: "",
  // },
];

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

export default function VideoMarquee({
  videos = defaultVideos,
  isTestimonail = false,
}: VideoMarqueeProps) {
  // console.log("videos>>",videos);
  const [videoList, setVideoList] = useState<Video[]>(videos);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [showModal, setShowModal] = useState(false);
  const playerRef = useRef<any>(null);
  const videoTimeout = 500;
  const showTitle = true;
  const showDetails = true;
  const scrollDuration = videoList.length * 7;
  // Load YouTube API once

  function getYouTubeId(url?: string): string | null {
    if (!url) return null;

    // Shorts
    const shortsMatch = url.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/);
    if (shortsMatch) return shortsMatch[1];

    // Normal watch URL
    const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
    if (watchMatch) return watchMatch[1];

    // youtu.be
    const shortUrlMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
    if (shortUrlMatch) return shortUrlMatch[1];

    return null;
  }

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.YT) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(tag);
    }
  }, []);

  //  Fetch real YouTube titles if missing
  useEffect(() => {
    const fetchYouTubeTitles = async () => {
      const updatedVideos = await Promise.all(
        videoList.map(async (video) => {
          const videoId = video.id || getYouTubeId(video.url);

          // Agar ID hi nahi mili → skip
          if (!videoId) return video;

          // Title already present hai → skip
          if (video.title && video.title.trim() !== "") {
            return { ...video, id: videoId };
          }

          try {
            const response = await fetch(
              `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`,
            );

            if (response.ok) {
              const data = await response.json();
              return {
                ...video,
                id: videoId,
                title: data.title,
              };
            }
          } catch (err) {
            console.warn("Title fetch failed for video:", videoId);
          }

          return { ...video, id: videoId };
        }),
      );

      setVideoList(updatedVideos);
    };

    fetchYouTubeTitles();
  }, []);

  //  Handle YouTube Player creation/destroy
  useEffect(() => {
    if (!showModal || !selectedVideo) return;

    let checkInterval: any;

    const initializePlayer = () => {
      if (window.YT && window.YT.Player) {
        if (playerRef.current) {
          playerRef.current.destroy();
          playerRef.current = null;
        }

        playerRef.current = new window.YT.Player(
          `yt-player-${selectedVideo.id}`,
          {
            events: {
              onStateChange: (event: any) => {
                if (event.data === 0) {
                  setTimeout(() => setShowModal(false), videoTimeout);
                }
              },
            },
          },
        );

        clearInterval(checkInterval);
      }
    };

    checkInterval = setInterval(() => {
      if (window.YT && window.YT.Player) {
        initializePlayer();
      }
    }, 300);

    return () => {
      clearInterval(checkInterval);
      if (playerRef.current) {
        playerRef.current.destroy();
        playerRef.current = null;
      }
    };
  }, [showModal, selectedVideo]);

  const handlePlay = (video: Video) => {
    setSelectedVideo(video);
    setShowModal(true);
  };

  const getCaptionLink = (video: Video): string => {
    if (!video.captionLink || video.captionLink.trim() === "") {
      return `https://www.youtube.com/watch?v=${video.id}`;
    }
    return video.captionLink;
  };

  return (
    <section className="pt-12 pb-4">
      <style jsx>{`
        @keyframes scrollRight {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        .animate-scrollRight {
          animation: scrollRight ${scrollDuration}s linear infinite;
        }
        .animate-scrollRight:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="container mx-auto">
        {!isTestimonail && (
          <h2 className="text-center text-3xl font-bold text-foreground mb-8">
            Featured <span className="text-accent">Videos</span>
          </h2>
        )}

        <div className="flex justify-center">
          <div className="w-full max-w-7xl h-[500px] overflow-hidden border-2 border-border rounded-2xl bg-transparent">
            <div className="flex flex-row flex-nowrap gap-5 p-4 items-center animate-scrollRight">
              {videoList.map((video) => (
                <div
                  key={video.id}
                  className="relative flex flex-col items-center justify-center bg-card border border-border rounded-2xl overflow-hidden min-w-[300px] min-h-[420px] cursor-pointer"
                  onClick={() => handlePlay(video)}
                >
                  <img
                    className="absolute inset-0 w-full h-full object-cover"
                    src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                    alt={video.title}
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <div className="bg-red-600 rounded-full p-4">
                      <svg
                        className="w-8 h-8 text-white"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>

                  {showTitle && (
                    <div className="absolute bottom-0 w-full bg-black/60 text-white py-2 text-center text-sm font-semibold">
                      {video.title || "Loading..."}
                    </div>
                  )}
                </div>
              ))}

              {/* Duplicate for seamless scroll */}
              {videoList.map((video) => (
                <div
                  key={`${video.id}-dup`}
                  className="relative flex flex-col items-center justify-center bg-card border border-border rounded-2xl overflow-hidden min-w-[300px] min-h-[420px] cursor-pointer"
                  onClick={() => handlePlay(video)}
                >
                  <img
                    className="absolute inset-0 w-full h-full object-cover"
                    src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                    alt={video.title}
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <div className="bg-red-600 rounded-full p-4">
                      <svg
                        className="w-8 h-8 text-white"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>

                  {showTitle && (
                    <div className="absolute bottom-0 w-full bg-black/60 text-white py-2 text-center text-sm font-semibold">
                      {video.title || "Loading..."}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* MODAL */}
      {showModal && selectedVideo && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 transition-opacity">
          <div className="relative w-[90%] sm:w-[70%] lg:w-[50%] aspect-video bg-black rounded-xl overflow-hidden">
            <iframe
              id={`yt-player-${selectedVideo.id}`}
              src={`https://www.youtube.com/embed/${selectedVideo.id}?autoplay=1&enablejsapi=1`}
              title={selectedVideo.title}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            ></iframe>

            {/* Caption Button */}
            {showDetails && (
              <a
                href={getCaptionLink(selectedVideo)}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700 transition"
              >
                Go To Details
              </a>
            )}

            {/* Close Button */}
            <button
              onClick={() => {
                if (playerRef.current) {
                  playerRef.current.destroy();
                  playerRef.current = null;
                }
                setShowModal(false);
              }}
              className="absolute top-3 right-3 bg-black/60 hover:bg-black text-white rounded-full p-2 transition"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
