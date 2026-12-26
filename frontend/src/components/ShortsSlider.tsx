import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Volume2,
  VolumeX,
  X,
  ArrowRight,
  Video,
} from 'lucide-react';
import {
  fetchYouTubeVideos,
  YOUTUBE_CHANNEL_URL,
  type YouTubeVideoItem,
} from '../utils/youtubeFeed';

export const ShortsSlider: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeIframeRef = useRef<HTMLIFrameElement | null>(null);
  const hoverTimerRef = useRef<number | null>(null);

  const [hasEnteredViewport, setHasEnteredViewport] = useState(false);
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const [videos, setVideos] = useState<YouTubeVideoItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [modalVideo, setModalVideo] = useState<YouTubeVideoItem | null>(null);

  const originParam =
    typeof window !== 'undefined' ? `&origin=${encodeURIComponent(window.location.origin)}` : '';

  // Lazy-load feed ONLY when user scrolls near this section via IntersectionObserver
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setHasEnteredViewport(true);
      setIsSectionVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsSectionVisible(entry.isIntersecting);
        if (entry.isIntersecting) {
          setHasEnteredViewport(true);
        }
      },
      { rootMargin: '180px 0px', threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasEnteredViewport) return;
    let active = true;
    setLoading(true);
    setHasError(false);

    fetchYouTubeVideos(12)
      .then((list) => {
        if (!active) return;
        if (list.length === 0) {
          setHasError(true);
          setVideos([]);
          return;
        }
        setVideos(list.slice(0, 10));
        setActiveIndex(0);
        setIsMuted(true);
      })
      .catch(() => {
        if (!active) return;
        setHasError(true);
        setVideos([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [hasEnteredViewport]);

  // Clear pending hover timer on unmount
  useEffect(() => {
    return () => {
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  // Reset mute state whenever active video changes
  useEffect(() => {
    setIsMuted(true);
  }, [activeIndex]);

  // Mobile horizontal swipe center detection
  const updateActiveSlide = useCallback(() => {
    const track = trackRef.current;
    if (!track || videos.length === 0) return;

    const trackRect = track.getBoundingClientRect();
    const trackCenter = trackRect.left + trackRect.width / 2;

    let closestIdx = 0;
    let closestDist = Number.POSITIVE_INFINITY;

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const cardCenter = rect.left + rect.width / 2;
      const dist = Math.abs(cardCenter - trackCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    setActiveIndex((prev) => {
      if (prev !== closestIdx) setIsMuted(true);
      return closestIdx;
    });
  }, [videos.length]);

  const scrollToSlide = (index: number) => {
    const clamped = Math.max(0, Math.min(index, videos.length - 1));
    const card = cardRefs.current[clamped];
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      setActiveIndex((prev) => {
        if (prev !== clamped) setIsMuted(true);
        return clamped;
      });
    }
  };

  // Desktop Hover-to-Play with ~150ms debounce
  const handleCardMouseEnter = (idx: number) => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
    }
    hoverTimerRef.current = window.setTimeout(() => {
      setActiveIndex((prev) => {
        if (prev !== idx) setIsMuted(true);
        return idx;
      });
    }, 150);
  };

  const handleCardMouseLeave = () => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  // Toggle sound directly inside the active card's YouTube iframe via postMessage
  const handleToggleMute = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    const win = activeIframeRef.current?.contentWindow;
    if (!win) return;

    win.postMessage(
      JSON.stringify({
        event: 'command',
        func: nextMuted ? 'mute' : 'unMute',
        args: [],
      }),
      '*'
    );
    if (!nextMuted) {
      win.postMessage(
        JSON.stringify({
          event: 'command',
          func: 'playVideo',
          args: [],
        }),
        '*'
      );
    }
  };

  useEffect(() => {
    if (!modalVideo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalVideo(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalVideo]);

  return (
    <section
      ref={sectionRef}
      id="shorts-gallery"
      className="bg-slate-950 text-white py-8 sm:py-10 px-4 sm:px-6 lg:px-8 border-y border-slate-800 font-sans overflow-hidden min-h-[380px]"
    >
      <div className="max-w-7xl mx-auto space-y-5">
        {/* Compact Heading Row with single View All Videos button */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-left">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-600/20 border border-red-500/30 text-red-300 text-[10px] font-black uppercase tracking-wider">
              <Video size={11} />
              Live Shorts
            </span>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
              Latest Service Shorts
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {videos.length > 5 && (
              <div className="hidden sm:flex items-center gap-1 mr-1">
                <button
                  type="button"
                  onClick={() => scrollToSlide(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous video"
                  className="min-w-[44px] min-h-[44px] rounded-full bg-slate-800 hover:bg-slate-700 disabled:opacity-40 border border-slate-700 flex items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSlide(activeIndex + 1)}
                  disabled={activeIndex >= videos.length - 1}
                  aria-label="Next video"
                  className="min-w-[44px] min-h-[44px] rounded-full bg-slate-800 hover:bg-slate-700 disabled:opacity-40 border border-slate-700 flex items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
            <Link
              to="/videos"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-black transition-colors"
            >
              <span>View All Videos</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>

        {/* Loading Placeholder (compact, prevents CLS) */}
        {(!hasEnteredViewport || loading) && (
          <div className="flex gap-3.5 overflow-hidden">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="w-[175px] sm:w-[185px] shrink-0 rounded-xl bg-slate-900 border border-slate-800 overflow-hidden animate-pulse"
              >
                <div className="aspect-[9/16] bg-slate-800" />
                <div className="p-2.5">
                  <div className="h-3 bg-slate-800 rounded w-4/5" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Fallback Card on Feed Error */}
        {hasEnteredViewport && !loading && hasError && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center max-w-md mx-auto space-y-3">
            <h3 className="text-base font-black text-white">Watch Service Reels on YouTube</h3>
            <p className="text-xs text-slate-400 font-medium">
              Visit our official YouTube channel for real on-site service videos.
            </p>
            <a
              href={YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-black transition-colors"
            >
              <span>Open YouTube Channel</span>
              <ExternalLink size={12} />
            </a>
          </div>
        )}

        {/* Compact 9:16 Hover-to-Play / Swipe Carousel (5-6 cards per row on desktop) */}
        {hasEnteredViewport && !loading && !hasError && videos.length > 0 && (
          <div
            ref={trackRef}
            onScroll={updateActiveSlide}
            className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory pb-2 px-0.5 no-scrollbar"
          >
            {videos.map((video, idx) => {
              const isActive = idx === activeIndex;
              const shouldAutoplayMuted = isActive && isSectionVisible && !modalVideo;

              return (
                <div
                  key={video.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => handleCardMouseEnter(idx)}
                  onMouseLeave={handleCardMouseLeave}
                  className={`w-[175px] sm:w-[185px] shrink-0 snap-center rounded-xl overflow-hidden border transition-all duration-200 flex flex-col bg-slate-900 ${
                    isActive
                      ? 'border-red-500/70 shadow-md shadow-red-950/40'
                      : 'border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {/* Plain 9:16 Vertical Frame — zero black bars, zero clutter */}
                  <div className="relative aspect-[9/16] w-full bg-slate-950 overflow-hidden">
                    {shouldAutoplayMuted ? (
                      <>
                        <iframe
                          key={`card-player-${video.id}`}
                          ref={activeIframeRef}
                          title={video.title}
                          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&mute=1&playsinline=1&loop=1&playlist=${video.id}&rel=0&modestbranding=1&enablejsapi=1&controls=0${originParam}`}
                          className="w-full h-full border-0 pointer-events-none"
                          allow="autoplay; encrypted-media; picture-in-picture"
                          loading="lazy"
                          referrerPolicy="strict-origin-when-cross-origin"
                        />
                        {/* Small clean Mute / Unmute corner icon */}
                        <button
                          type="button"
                          onClick={handleToggleMute}
                          aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                          title={isMuted ? 'Unmute' : 'Mute'}
                          className="absolute bottom-1 right-1 z-10 min-w-[44px] min-h-[44px] text-white flex items-center justify-center cursor-pointer"
                        >
                          <span className="w-8 h-8 rounded-full bg-black/75 hover:bg-black/90 flex items-center justify-center transition-colors">
                            {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                          </span>
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setModalVideo(video)}
                        aria-label={`Watch video: ${video.title}`}
                        className="w-full h-full block overflow-hidden cursor-pointer bg-slate-900"
                      >
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          loading="lazy"
                          width={185}
                          height={329}
                          className="w-full h-full object-cover object-center scale-[1.16] transition-transform duration-300"
                          onError={(e) => {
                            const target = e.currentTarget;
                            const fallback = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
                            if (target.src !== fallback) target.src = fallback;
                          }}
                        
                  decoding="async"
                />
                      </button>
                    )}
                  </div>

                  {/* Minimal clickable title — opens full video popup */}
                  <button
                    type="button"
                    onClick={() => setModalVideo(video)}
                    className="p-2.5 text-left hover:bg-slate-800/70 transition-colors cursor-pointer"
                  >
                    <h3 className="text-[11px] font-bold text-slate-100 leading-snug line-clamp-2 min-h-[1.9rem]">
                      {video.title}
                    </h3>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Full Video Popup Modal (with Sound) */}
      {modalVideo && (
        <div
          className="fixed inset-0 z-[80] bg-slate-950/85 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={modalVideo.title}
          onClick={() => setModalVideo(null)}
        >
          <div
            className="bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden w-full max-w-sm sm:max-w-md shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-800">
              <h3 className="text-xs sm:text-sm font-extrabold text-white truncate">
                {modalVideo.title}
              </h3>
              <button
                type="button"
                onClick={() => setModalVideo(null)}
                aria-label="Close video player"
                className="min-w-[44px] min-h-[44px] rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="aspect-[9/16] max-h-[70vh] mx-auto w-full bg-black">
              <iframe
                key={`modal-player-${modalVideo.id}`}
                title={modalVideo.title}
                src={`https://www.youtube-nocookie.com/embed/${modalVideo.id}?autoplay=1&playsinline=1&loop=1&playlist=${modalVideo.id}&rel=0&modestbranding=1`}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>

            <div className="px-4 py-3 flex items-center justify-between gap-3 border-t border-slate-800">
              <Link
                to="/book"
                onClick={() => setModalVideo(null)}
                className="px-4 py-2 rounded-xl bg-brand-orange hover:bg-brand-orange-dark text-white text-xs font-black transition-colors"
              >
                Book a Service
              </Link>
              <a
                href={modalVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors"
              >
                <span>Open on YouTube</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ShortsSlider;
