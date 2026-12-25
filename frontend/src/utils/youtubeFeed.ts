import { BRAND_CONFIG } from '../config/brand';

export const YOUTUBE_FEED_URL =
  'https://script.google.com/macros/s/AKfycbxBDHewoXBl5zNL2yv-HkorRyBMlh0WJOgXYCfWd0yFajrx9UQJcjErn2INArg5CDcVFQ/exec';
export const YOUTUBE_CHANNEL_URL = BRAND_CONFIG.social.youtube;
const VALID_VIDEO_ID = /^[A-Za-z0-9_-]{6,20}$/;

export interface YouTubeVideoItem {
  id: string;
  title: string;
  thumbnail: string;
  publishedAt: string;
  url: string;
  isShort: boolean;
}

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
    // Malformed URL — use safe fallback
  }
  return fallback;
}

export function normalizeYouTubeVideos(payload: unknown, maxVideos: number = 15): YouTubeVideoItem[] {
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
    const isShort =
      rawUrl.toLowerCase().includes('/shorts/') ||
      title.toLowerCase().includes('#shorts') ||
      entry.isShort === true;

    normalized.push({ id, title, thumbnail, publishedAt, url, isShort });
  }

  normalized.sort((a, b) => {
    const timeA = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
    const timeB = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
    const safeA = Number.isNaN(timeA) ? 0 : timeA;
    const safeB = Number.isNaN(timeB) ? 0 : timeB;
    return safeB - safeA;
  });

  return normalized.slice(0, maxVideos);
}

export async function fetchYouTubeVideos(
  maxVideos: number = 15,
  timeoutMs: number = 12000
): Promise<YouTubeVideoItem[]> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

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
    return normalizeYouTubeVideos(parsed, maxVideos);
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export function formatVideoPublishDate(raw: string): string {
  if (!raw) return '';
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return '';
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(parsed);
}
