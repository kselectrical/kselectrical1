import React, { useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  Play,
  ExternalLink,
  Calendar,
  Wrench,
  RefreshCw,
  X,
  Video,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';

const YOUTUBE_FEED_URL =
  'https://script.google.com/macros/s/AKfycbxBDHewoXBl5zNL2yv-HkorRyBMlh0WJOgXYCfWd0yFajrx9UQJcjErn2INArg5CDcVFQ/exec';
const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@kselectricalandacservices';
const MAX_VIDEOS = 15;

interface YouTubeVideoItem {
  id: string;
  title: string;
  thumbnail: string;
  publishedAt: string;
  url: string;
}

const VALID_VIDEO_ID = /^[A-Za-z0-9_-]{6,20}$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function getString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function extractVideoIdFromUrl(rawUrl: string): string {
  if (!rawUrl) return '';
  try {
    const parsed = new URL(rawUrl);
    const vParam = parsed.searchParams.get('v');
    if (vParam && VALID_VIDEO_ID.test(vParam)) return vParam;

    const segments = parsed.pathname.split('/').filter(Boolean);
    if (parsed.hostname.includes('youtu.be') && segments[0] && VALID_VIDEO_ID.test(segments[0])) {
      return segments[0];
    }
    if (
      segments.length >= 2 &&
      (segments[0] === 'embed' || segments[0] === 'shorts' || segments[0] === 'live') &&
      VALID_VIDEO_ID.test(segments[1])
    ) {
      return segments[1];
    }
  } catch {
    const match = rawUrl.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([A-Za-z0-9_-]{11})/);
    if (match && match[1]) return match[1];
  }
  return '';
}

function extractVideoId(item: Record<string, unknown>): string {
  const directId = getString(item.videoId) || getString(item.ytVideoId) || getString(item.id);
  if (directId && VALID_VIDEO_ID.test(directId)) return directId;

  if (isRecord(item.id)) {
    const nestedId = getString(item.id.videoId);
    if (nestedId && VALID_VIDEO_ID.test(nestedId)) return nestedId;
  }

  const ytColonMatch = directId.match(/yt:video:([A-Za-z0-9_-]{6,20})/);
  if (ytColonMatch && ytColonMatch[1]) return ytColonMatch[1];

  const candidateUrl = getString(item.url) || getString(item.link) || getString(item.videoUrl);
  if (candidateUrl) return extractVideoIdFromUrl(candidateUrl);

  return '';
}

function resolveSafeHttpsUrl(rawUrl: string, fallback: string): string {
  if (!rawUrl) return fallback;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === 'https:') return parsed.toString();
  } catch {
    // Ignore malformed URLs and use safe fallback
  }
  return fallback;
}

function normalizeVideos(payload: unknown): YouTubeVideoItem[] {
  let rawList: unknown[] = [];

  if (Array.isArray(payload)) {
    rawList = payload;
  } else if (isRecord(payload)) {
    if (Array.isArray(payload.videos)) {
      rawList = payload.videos;
    } else if (Array.isArray(payload.items)) {
      rawList = payload.items;
    } else if (Array.isArray(payload.data)) {
      rawList = payload.data;
    } else if (Array.isArray(payload.entries)) {
      rawList = payload.entries;
    } else if (isRecord(payload.feed) && Array.isArray(payload.feed.entry)) {
      rawList = payload.feed.entry;
    }
  }

  const seenIds = new Set<string>();
  const normalized: YouTubeVideoItem[] = [];

  for (const entry of rawList) {
    if (!isRecord(entry)) continue;
    const id = extractVideoId(entry);
    if (!id || seenIds.has(id)) continue;
    seenIds.add(id);

    const snippet = isRecord(entry.snippet) ? entry.snippet : null;
    const thumbnails = snippet && isRecord(snippet.thumbnails) ? snippet.thumbnails : null;
    const highThumb = thumbnails && isRecord(thumbnails.high) ? getString(thumbnails.high.url) : '';
    const medThumb = thumbnails && isRecord(thumbnails.medium) ? getString(thumbnails.medium.url) : '';
    const defaultThumb = thumbnails && isRecord(thumbnails.default) ? getString(thumbnails.default.url) : '';

    const title =
      getString(entry.title) ||
      (snippet ? getString(snippet.title) : '') ||
      'KS Electrical & AC Services Video';

    const rawThumbnail =
      getString(entry.thumbnail) ||
      getString(entry.thumbnailUrl) ||
      getString(entry.thumb) ||
      highThumb ||
      medThumb ||
      defaultThumb;

    const fallbackThumb = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
    const thumbnail = resolveSafeHttpsUrl(rawThumbnail, fallbackThumb);

    const publishedAt =
      getString(entry.publishedAt) ||
      getString(entry.published) ||
      getString(entry.pubDate) ||
      getString(entry.date) ||
      (snippet ? getString(snippet.publishedAt) : '');

    const rawUrl = getString(entry.url) || getString(entry.link) || getString(entry.videoUrl);
    const url = resolveSafeHttpsUrl(rawUrl, `https://www.youtube.com/watch?v=${id}`);

    normalized.push({ id, title, thumbnail, publishedAt, url });
    if (normalized.length >= MAX_VIDEOS) break;
  }

  return normalized;
}

function formatPublishDate(raw: string): string {
  if (!raw) return '';
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return '';
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(parsed);
}

const YouTubeIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={`${className} fill-current shrink-0`} aria-hidden="true">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

export const VideosPage: React.FC = () => {
  const [videos, setVideos] = useState<YouTubeVideoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [activeVideo, setActiveVideo] = useState<YouTubeVideoItem | null>(null);

  const loadVideos = useCallback(async () => {
    setLoading(true);
    setHasError(false);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch(YOUTUBE_FEED_URL, {
        method: 'GET',
        signal: controller.signal,
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) {
        throw new Error(`Feed responded with status ${response.status}`);
      }

      const rawText = await response.text();
      const parsed: unknown = JSON.parse(rawText);
      const list = normalizeVideos(parsed);

      if (list.length === 0) {
        setHasError(true);
        setVideos([]);
      } else {
        setVideos(list);
      }
    } catch {
      setHasError(true);
      setVideos([]);
    } finally {
      window.clearTimeout(timeoutId);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadVideos();
  }, [loadVideos]);

  useEffect(() => {
    if (!activeVideo) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeVideo]);

  return (
    <>
      <Helmet>
        <title>Service Videos &amp; Repair Demos | KS Electrical &amp; AC Services</title>
        <meta
          name="description"
          content="Watch the latest AC service, repair demos, electrical safety tips, and doorstep maintenance videos from KS Electrical & AC Services in Gaur City & Greater Noida West."
        />
        <link rel="canonical" href="https://www.kselectrical.in/videos" />
      </Helmet>

      <Breadcrumbs items={[{ label: 'Videos' }]} />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 text-left font-sans">
        {/* Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="space-y-3 text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 text-[10px] text-red-700 bg-red-50 border border-red-200 px-3 py-1 rounded-full font-black uppercase tracking-wider">
              <Video size={12} />
              Official Video Gallery
            </span>
            <h1 className="text-slate-900 font-black text-3xl sm:text-4xl tracking-tight leading-tight">
              Latest Service Videos &amp; Demos
            </h1>
            <p className="text-slate-500 text-sm sm:text-base font-medium leading-relaxed max-w-2xl">
              Watch our real on-site AC jet cleaning, electrical troubleshooting, and home appliance
              repair work across Gaur City &amp; Greater Noida West.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 shrink-0">
            <a
              href={YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-black shadow-sm transition-all active:scale-95"
            >
              <YouTubeIcon className="w-4 h-4" />
              <span>Subscribe on YouTube</span>
            </a>
            <Link
              to="/book"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-black shadow-sm transition-all active:scale-95"
            >
              <Wrench size={14} />
              <span>Book a Service</span>
            </Link>
          </div>
        </div>

        {/* Loading Skeleton */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs animate-pulse"
              >
                <div className="aspect-video bg-slate-200" />
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-slate-200 rounded w-5/6" />
                  <div className="h-4 bg-slate-200 rounded w-2/3" />
                  <div className="h-3 bg-slate-100 rounded w-1/3" />
                  <div className="pt-2 border-t border-slate-100 flex justify-between">
                    <div className="h-7 bg-slate-200 rounded-lg w-28" />
                    <div className="h-7 bg-slate-100 rounded-lg w-20" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Fallback Card on Error / Empty */}
        {!loading && hasError && (
          <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 text-center max-w-xl mx-auto shadow-sm space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-red-50 border border-red-100 text-red-600 flex items-center justify-center mx-auto">
              <YouTubeIcon className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h2 className="text-xl font-black text-slate-900">
                Watch Our Videos Directly on YouTube
              </h2>
              <p className="text-sm text-slate-500 font-medium leading-relaxed">
                We could not load the latest video feed right now. Visit our official YouTube
                channel to watch all AC, electrical, and appliance service videos.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-black shadow-sm transition-all active:scale-95"
              >
                <YouTubeIcon className="w-4 h-4" />
                <span>Open YouTube Channel</span>
                <ExternalLink size={14} />
              </a>
              <button
                type="button"
                onClick={() => void loadVideos()}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <RefreshCw size={14} />
                <span>Try Again</span>
              </button>
            </div>
          </div>
        )}

        {/* Video Grid */}
        {!loading && !hasError && videos.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video) => {
              const formattedDate = formatPublishDate(video.publishedAt);
              return (
                <article
                  key={video.id}
                  className="bg-white border border-slate-200 hover:border-red-300 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div>
                    {/* Thumbnail Button (opens inline player) */}
                    <button
                      type="button"
                      onClick={() => setActiveVideo(video)}
                      aria-label={`Play video: ${video.title}`}
                      className="relative block w-full aspect-video bg-slate-900 overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-500"
                    >
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          const target = e.currentTarget;
                          const fallback = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
                          if (target.src !== fallback) {
                            target.src = fallback;
                          }
                        }}
                      />
                      <div className="absolute inset-0 bg-slate-950/25 group-hover:bg-slate-950/40 transition-colors flex items-center justify-center">
                        <span className="w-14 h-14 rounded-full bg-red-600 group-hover:bg-red-700 text-white flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110">
                          <Play size={24} className="fill-white ml-0.5" />
                        </span>
                      </div>
                    </button>

                    {/* Details */}
                    <div className="p-4 space-y-2">
                      <button
                        type="button"
                        onClick={() => setActiveVideo(video)}
                        className="text-left w-full cursor-pointer"
                      >
                        <h2 className="text-sm font-extrabold text-slate-900 group-hover:text-red-600 transition-colors leading-snug line-clamp-2">
                          {video.title}
                        </h2>
                      </button>
                      {formattedDate && (
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                          <Calendar size={12} className="shrink-0" />
                          <span>{formattedDate}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="px-4 pb-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <Link
                      to="/book"
                      className="inline-flex items-center gap-1.5 text-xs font-black text-brand-blue hover:underline"
                    >
                      <Wrench size={13} />
                      <span>Book a Service</span>
                    </Link>
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-red-600 transition-colors"
                    >
                      <span>Watch on YouTube</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Inline Video Player Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="bg-white rounded-2xl overflow-hidden max-w-4xl w-full shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 bg-slate-50">
              <h2 className="text-xs sm:text-sm font-extrabold text-slate-900 truncate">
                {activeVideo.title}
              </h2>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
                className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="aspect-video w-full bg-black">
              <iframe
                title={activeVideo.title}
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?rel=0`}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>

            <div className="px-4 py-3 bg-white flex flex-wrap items-center justify-between gap-3">
              <Link
                to="/book"
                onClick={() => setActiveVideo(null)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-blue hover:bg-brand-blue-dark text-white text-xs font-black transition-colors"
              >
                <Wrench size={13} />
                <span>Book a Service</span>
              </Link>
              <a
                href={activeVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-50 hover:bg-red-600 border border-red-200 text-red-700 hover:text-white text-xs font-bold transition-colors"
              >
                <YouTubeIcon className="w-3.5 h-3.5" />
                <span>Open on YouTube</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default VideosPage;
