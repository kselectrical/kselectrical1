import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Play,
  Volume2,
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

  const [hasEnteredViewport, setHasEnteredViewport] = useState(false);
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const [videos, setVideos] = useState<YouTubeVideoItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalVideo, setModalVideo] = useState<YouTubeVideoItem | null>(null);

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
        // Prefer Shorts first when present, otherwise show latest videos in 9:16 cards
        const shortsOnly = list.filter((v) => v.isShort);
        const ordered = shortsOnly.length >= 2 ? shortsOnly : list;
        setVideos(ordered.slice(0, 10));
        setActiveIndex(0);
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

  // Determine the center/active card on horizontal swipe/scroll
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

    setActiveIndex(closestIdx);
  }, [videos.length]);

  const scrollToSlide = (index: number) => {
    const clamped = Math.max(0, Math.min(index, videos.length - 1));
    const card = cardRefs.current[clamped];
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      setActiveIndex(clamped);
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
      className="bg-slate-950 text-white py-14 px-4 sm:px-6 lg:px-8 border-y border-slate-800 font-sans overflow-hidden min-h-[520px]"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-left">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/20 border border-red-500/30 text-red-300 text-[10px] font-black uppercase tracking-wider">
              <Video size={12} />
              Live On-Site Shorts
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Watch Our Latest Service Shorts
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 font-medium max-w-xl">
              Swipe through real AC jet washes, electrical fixes &amp; appliance service clips. The
              center video plays muted automatically.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {videos.length > 1 && (
              <div className="hidden sm:flex items-center gap-1.5 mr-2">
                <button
                  type="button"
                  onClick={() => scrollToSlide(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous video"
                  className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 disabled:opacity-40 border border-slate-700 flex items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSlide(activeIndex + 1)}
                  disabled={activeIndex >= videos.length - 1}
                  aria-label="Next video"
                  className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 disabled:opacity-40 border border-slate-700 flex items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
            <Link
              to="/videos"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-black transition-colors"
            >
              <span>View All Videos</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Loading / Initial Placeholder (Fixed height prevents CLS) */}
        {(!hasEnteredViewport || loading) && (
          <div className="flex gap-4 overflow-hidden">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="w-[230px] sm:w-[250px] shrink-0 rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden animate-pulse"
              >
                <div className="aspect-[9/16] bg-slate-800" />
                <div className="p-3 space-y-2">
                  <div className="h-3.5 bg-slate-800 rounded w-4/5" />
                  <div className="h-8 bg-slate-800 rounded-xl w-full" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Fallback Card on Feed Error */}
        {hasEnteredViewport && !loading && hasError && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center max-w-lg mx-auto space-y-4">
            <h3 className="text-lg font-black text-white">Watch Service Reels on YouTube</h3>
            <p className="text-xs text-slate-400 font-medium leading-relaxed">
              Visit our official YouTube channel for real on-site AC service, repair &amp;
              electrical demo videos.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-black transition-colors"
              >
                <span>Open YouTube Channel</span>
                <ExternalLink size={13} />
              </a>
              <Link
                to="/videos"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-colors"
              >
                <span>View All Videos</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        )}

        {/* 9:16 Swipeable Vertical Shorts Carousel */}
        {hasEnteredViewport && !loading && !hasError && videos.length > 0 && (
          <div className="space-y-5">
            <div
              ref={trackRef}
              onScroll={updateActiveSlide}
              className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 px-1 no-scrollbar"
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
                    className={`w-[235px] sm:w-[260px] shrink-0 snap-center rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col justify-between bg-slate-900 ${
                      isActive
                        ? 'border-red-500/80 shadow-lg shadow-red-950/50 scale-[1.01]'
                        : 'border-slate-800 opacity-85'
                    }`}
                  >
                    {/* 9:16 Vertical Frame — thumbnail & text never crop */}
                    <div className="relative aspect-[9/16] w-full bg-slate-950 overflow-hidden">
                      {shouldAutoplayMuted ? (
                        <iframe
                          title={video.title}
                          src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0&mute=1&autoplay=1&playsinline=1&controls=0&loop=1&playlist=${video.id}`}
                          className="w-full h-full border-0 pointer-events-none"
                          allow="autoplay; encrypted-media; picture-in-picture"
                          loading="lazy"
                          referrerPolicy="strict-origin-when-cross-origin"
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => scrollToSlide(idx)}
                          aria-label={`Select video: ${video.title}`}
                          className="w-full h-full relative block cursor-pointer bg-slate-900"
                        >
                          <img
                            src={video.thumbnail}
                            alt={video.title}
                            loading="lazy"
                            width={260}
                            height={462}
                            className="w-full h-full object-contain bg-slate-900"
                            onError={(e) => {
                              const target = e.currentTarget;
                              const fallback = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
                              if (target.src !== fallback) target.src = fallback;
                            }}
                          />
                          <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                            <span className="w-12 h-12 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-lg">
                              <Play size={20} className="fill-white ml-0.5" />
                            </span>
                          </div>
                        </button>
                      )}

                      {shouldAutoplayMuted && (
                        <span className="absolute top-2.5 left-2.5 bg-black/65 backdrop-blur-xs text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full">
                          Playing (Muted)
                        </span>
                      )}
                    </div>

                    {/* Card Title & Sound/Full Watch CTA */}
                    <div className="p-3.5 space-y-2.5 text-left">
                      <h3 className="text-xs font-extrabold text-white leading-snug line-clamp-2 min-h-[2.4rem]">
                        {video.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setModalVideo(video)}
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white hover:bg-amber-400 text-slate-950 text-[11px] font-black transition-colors cursor-pointer"
                      >
                        <Volume2 size={13} />
                        <span>Tap for Sound / Watch Full</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom View All Link */}
            <div className="flex items-center justify-center pt-1">
              <Link
                to="/videos"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-black text-amber-400 hover:text-amber-300 transition-colors"
              >
                <span>View All Videos</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Sound / Full Video Popup Modal */}
      {modalVideo && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={modalVideo.title}
          onClick={() => setModalVideo(null)}
        >
          <div
            className="bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden w-full max-w-md sm:max-w-lg shadow-2xl"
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
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="aspect-[9/16] max-h-[70vh] mx-auto w-full bg-black">
              <iframe
                title={modalVideo.title}
                src={`https://www.youtube-nocookie.com/embed/${modalVideo.id}?rel=0&autoplay=1&playsinline=1`}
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
