import type { ServiceCatalogEntry } from './types';

export const levenshteinDistance = (s1: string, s2: string): number => {
  const m = s1.length;
  const n = s2.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = s1[i - 1] === s2[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,      // Deletion
        dp[i][j - 1] + 1,      // Insertion
        dp[i - 1][j - 1] + cost // Substitution
      );
    }
  }

  return dp[m][n];
};

export const normalizeSearchInput = (value: string): string => {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9 ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
};

const getPhraseScore = (normalizedQuery: string, value: string, weight: number): number => {
  const normalizedValue = normalizeSearchInput(value);
  if (!normalizedValue) return 0;
  if (normalizedValue === normalizedQuery) return 120 * weight;
  if (normalizedValue.startsWith(normalizedQuery)) return 95 * weight;
  if (normalizedValue.includes(normalizedQuery)) return 75 * weight;
  return 0;
};

const maxAllowedDistance = (token: string): number => {
  if (token.length <= 2) return 0;
  if (token.length <= 5) return 1;
  return 2;
};

const scoreTokenAgainstWords = (token: string, candidateWords: string[]): number => {
  let best = 0;
  const allowedDist = maxAllowedDistance(token);

  for (const word of candidateWords) {
    if (word === token) return 30;
    // Prevent antonym/negation prefix confusion (e.g. "uninstallation" vs "installation")
    const hasNegationMismatch =
      (token.startsWith('un') && !word.startsWith('un')) ||
      (word.startsWith('un') && !token.startsWith('un'));
    if (hasNegationMismatch) continue;
    if (word.startsWith(token)) {
      best = Math.max(best, 24);
      continue;
    }
    if (token.length >= 3 && word.includes(token)) {
      best = Math.max(best, 18);
      continue;
    }
    if (allowedDist > 0 && Math.abs(word.length - token.length) <= allowedDist) {
      const dist = levenshteinDistance(token, word);
      if (dist <= allowedDist) {
        best = Math.max(best, 16 - dist * 4);
      }
    }
  }

  return best;
};

export const getServiceMatchScore = (query: string, service: ServiceCatalogEntry): number => {
  const normalizedQuery = normalizeSearchInput(query);
  if (!normalizedQuery) return 0;

  const queryTokens = normalizedQuery.split(' ').filter(Boolean);
  if (queryTokens.length === 0) return 0;

  // 1. Direct phrase matching across title, keywords, aliases
  let phraseScore = getPhraseScore(normalizedQuery, service.title, 1.0);
  for (const keyword of service.keywords) {
    phraseScore = Math.max(phraseScore, getPhraseScore(normalizedQuery, keyword, 0.95));
  }
  for (const alias of service.aliases) {
    phraseScore = Math.max(phraseScore, getPhraseScore(normalizedQuery, alias, 0.9));
  }

  // 2. Multi-word token + fuzzy (Levenshtein) matching across combined corpus
  const titleWords = normalizeSearchInput(service.title).split(' ').filter(Boolean);
  const keywordWords = service.keywords.flatMap((k) => normalizeSearchInput(k).split(' ').filter(Boolean));
  const aliasWords = service.aliases.flatMap((a) => normalizeSearchInput(a).split(' ').filter(Boolean));
  const allWords = Array.from(new Set([...titleWords, ...keywordWords, ...aliasWords]));

  let tokenScoreSum = 0;
  let matchedTokens = 0;

  for (const token of queryTokens) {
    const titleHit = scoreTokenAgainstWords(token, titleWords);
    const corpusHit = scoreTokenAgainstWords(token, allWords);
    const bestHit = Math.max(titleHit * 1.2, corpusHit);
    if (bestHit > 0) {
      matchedTokens += 1;
      tokenScoreSum += bestHit;
    }
  }

  // Whole-phrase fuzzy match fallback for typos (e.g. "ac repir")
  let fuzzyPhraseBonus = 0;
  if (normalizedQuery.length >= 4) {
    const targets = [service.title, ...service.keywords, ...service.aliases];
    for (const target of targets) {
      const nt = normalizeSearchInput(target);
      if (Math.abs(nt.length - normalizedQuery.length) <= 2) {
        const d = levenshteinDistance(normalizedQuery, nt);
        if (d <= 2) {
          fuzzyPhraseBonus = Math.max(fuzzyPhraseBonus, 60 - d * 15);
        }
      }
    }
  }

  // Require all tokens to match when user typed multiple words, unless there's a strong phrase match
  if (queryTokens.length > 1 && matchedTokens < queryTokens.length) {
    if (phraseScore === 0 && matchedTokens < Math.ceil(queryTokens.length * 0.6)) {
      return 0;
    }
    return phraseScore + fuzzyPhraseBonus + tokenScoreSum * 0.4;
  }

  const allTokensBonus = matchedTokens === queryTokens.length && queryTokens.length > 1 ? 50 : 0;
  return phraseScore + fuzzyPhraseBonus + tokenScoreSum + allTokensBonus;
};

export const getSearchSuggestions = (
  query: string,
  catalog: ServiceCatalogEntry[]
): ServiceCatalogEntry[] => {
  const normalizedQuery = normalizeSearchInput(query);
  if (!normalizedQuery) return [];

  return catalog
    .map((service) => ({
      service,
      score: getServiceMatchScore(normalizedQuery, service),
    }))
    .filter((item) => item.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.service.title.localeCompare(b.service.title);
    })
    .map((item) => item.service);
};

export const getUniqueSuggestionSlug = (
  query: string,
  catalog: ServiceCatalogEntry[]
): string | null => {
  const suggestions = getSearchSuggestions(query, catalog);
  if (suggestions.length >= 1) {
    return suggestions[0].slug;
  }
  return null;
};
