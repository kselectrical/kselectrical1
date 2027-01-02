import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Search, Plus, X, MapPin } from 'lucide-react';
import { ALL_SEARCHABLE_AREAS, SERVICE_AREA_OPTIONS } from '../technicianConstants';
import { GREATER_NOIDA_WEST_SOCIETIES } from '../societiesData';

interface SearchableAreaPickerProps {
  selectedAreas: string[];
  customAreas: string[];
  onAddArea: (area: string) => void;
  onRemoveCustomArea: (area: string) => void;
  placeholder?: string;
  inputId?: string;
}

const mainAreaSet = new Set<string>(SERVICE_AREA_OPTIONS.map((a) => a.toLowerCase()));

const SOCIETY_SEARCH_OPTIONS = GREATER_NOIDA_WEST_SOCIETIES.map(
  (soc) => `${soc.name} (${soc.sector}, ${soc.zone})`
);
const SEARCH_POOL = Array.from(new Set([...ALL_SEARCHABLE_AREAS, ...SOCIETY_SEARCH_OPTIONS]));

export const SearchableAreaPicker: React.FC<SearchableAreaPickerProps> = ({
  selectedAreas,
  customAreas,
  onAddArea,
  onRemoveCustomArea,
  placeholder = 'एरिया सर्च करें (जैसे: Surajpur, Pari Chowk, Beta, Gamma, Theta, नोएडा सेक्टर 75...)',
  inputId = 'searchable-area-input',
}) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedLowerSet = useMemo(() => {
    const set = new Set<string>();
    for (const a of selectedAreas) set.add(a.trim().toLowerCase());
    for (const a of customAreas) set.add(a.trim().toLowerCase());
    return set;
  }, [selectedAreas, customAreas]);

  const trimmedQuery = query.trim();
  const normalizedQuery = trimmedQuery.toLowerCase();

  const suggestions = useMemo(() => {
    const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
    return SEARCH_POOL.filter((area) => {
      const lower = area.toLowerCase();
      if (selectedLowerSet.has(lower)) return false;
      if (tokens.length === 0) return true;
      return tokens.every((token) => lower.includes(token));
    }).slice(0, tokens.length === 0 ? 45 : 60);
  }, [normalizedQuery, selectedLowerSet]);

  const exactAlreadySelected = useMemo(
    () => Boolean(normalizedQuery) && selectedLowerSet.has(normalizedQuery),
    [normalizedQuery, selectedLowerSet]
  );

  const exactInSuggestions = useMemo(
    () =>
      Boolean(normalizedQuery) &&
      suggestions.some((s) => s.toLowerCase() === normalizedQuery),
    [normalizedQuery, suggestions]
  );

  const canAddCustom =
    trimmedQuery.length > 0 && !exactAlreadySelected && !exactInSuggestions;

  const totalOptions = suggestions.length + (canAddCustom ? 1 : 0);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setHighlightedIndex(-1);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const commitArea = (rawValue: string) => {
    const parts = rawValue
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length === 0) return;

    for (const part of parts) {
      onAddArea(part);
    }
    setQuery('');
    setHighlightedIndex(-1);
    setIsOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIsOpen(true);
      if (totalOptions > 0) {
        setHighlightedIndex((prev) => (prev + 1) % totalOptions);
      }
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIsOpen(true);
      if (totalOptions > 0) {
        setHighlightedIndex((prev) => (prev <= 0 ? totalOptions - 1 : prev - 1));
      }
      return;
    }
    if (e.key === 'Escape') {
      setIsOpen(false);
      setHighlightedIndex(-1);
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      if (highlightedIndex >= 0 && highlightedIndex < suggestions.length) {
        commitArea(suggestions[highlightedIndex]);
      } else if (canAddCustom && highlightedIndex === suggestions.length) {
        commitArea(trimmedQuery);
      } else if (trimmedQuery) {
        commitArea(trimmedQuery);
      }
    }
  };

  return (
    <div ref={containerRef} className="space-y-2.5 pt-1">
      <div className="relative">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
              <Search size={14} />
            </span>
            <input
              id={inputId}
              type="text"
              autoComplete="off"
              value={query}
              onFocus={() => setIsOpen(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsOpen(true);
                setHighlightedIndex(-1);
              }}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              aria-expanded={isOpen}
              aria-autocomplete="list"
              className="w-full pl-9 pr-8 py-2.5 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            {query && (
              <button
                type="button"
                aria-label="सर्च साफ़ करें"
                onClick={() => {
                  setQuery('');
                  setHighlightedIndex(-1);
                }}
                className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {canAddCustom && (
            <button
              type="button"
              onClick={() => commitArea(trimmedQuery)}
              className="shrink-0 inline-flex items-center gap-1 px-3 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black transition-colors cursor-pointer"
            >
              <Plus size={14} />
              <span className="hidden sm:inline">जोड़ें</span>
            </button>
          )}
        </div>

        {/* Live Search Dropdown */}
        {isOpen && (suggestions.length > 0 || canAddCustom || exactAlreadySelected) && (
          <div
            role="listbox"
            className="absolute z-30 left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-2xl shadow-lg max-h-60 overflow-y-auto py-1.5"
          >
            {suggestions.map((area, idx) => {
              const isMain = mainAreaSet.has(area.toLowerCase());
              const isHighlighted = idx === highlightedIndex;
              return (
                <button
                  key={area}
                  type="button"
                  role="option"
                  aria-selected={isHighlighted}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    commitArea(area);
                  }}
                  onMouseEnter={() => setHighlightedIndex(idx)}
                  className={`w-full px-3.5 py-2 text-left text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                    isHighlighted
                      ? 'bg-blue-50 text-blue-900'
                      : 'text-slate-700 hover:bg-blue-50/70'
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <MapPin size={12} className="text-blue-500 shrink-0" />
                    <span className="leading-snug">{area}</span>
                  </span>
                  {isMain ? (
                    <span className="text-[9px] font-black uppercase text-slate-400 shrink-0">
                      मुख्य
                    </span>
                  ) : (
                    <span className="text-[9px] font-bold text-blue-600 shrink-0">
                      + जोड़ें
                    </span>
                  )}
                </button>
              );
            })}

            {canAddCustom && (
              <button
                type="button"
                role="option"
                aria-selected={highlightedIndex === suggestions.length}
                onMouseDown={(e) => {
                  e.preventDefault();
                  commitArea(trimmedQuery);
                }}
                onMouseEnter={() => setHighlightedIndex(suggestions.length)}
                className={`w-full px-3.5 py-2.5 text-left text-xs font-black flex items-center gap-2 cursor-pointer border-t border-slate-100 transition-colors ${
                  highlightedIndex === suggestions.length
                    ? 'bg-blue-600 text-white'
                    : 'text-blue-700 hover:bg-blue-50'
                }`}
              >
                <Plus size={14} className="shrink-0" />
                <span>&ldquo;{trimmedQuery}&rdquo; जोड़ें</span>
              </button>
            )}

            {exactAlreadySelected && suggestions.length === 0 && (
              <div className="px-3.5 py-2.5 text-xs font-semibold text-emerald-700">
                ✓ &ldquo;{trimmedQuery}&rdquo; पहले से जुड़ा हुआ है।
              </div>
            )}
          </div>
        )}
      </div>

      {/* Selected Extended / Custom Area Chips */}
      {customAreas.length > 0 && (
        <div className="space-y-1.5">
          <span className="block text-[10px] font-black text-slate-500 uppercase tracking-wider">
            जोड़े गए अन्य एरिया ({customAreas.length})
          </span>
          <div className="flex flex-wrap gap-1.5">
            {customAreas.map((area) => (
              <span
                key={area}
                className="inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1 rounded-full bg-blue-600 text-white text-xs font-bold shadow-2xs"
              >
                <span>{area}</span>
                <button
                  type="button"
                  onClick={() => onRemoveCustomArea(area)}
                  aria-label={`${area} हटाएँ`}
                  className="w-4 h-4 rounded-full bg-white/20 hover:bg-white/35 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X size={11} />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchableAreaPicker;
