import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, Wind, Zap, Droplets, Wrench, Settings, Flame, Lightbulb } from 'lucide-react';
import { serviceCatalog } from '../serviceCatalog';
import { servicesData } from '../data';
import { getSearchSuggestions } from '../searchUtils';
import type { ServiceCatalogEntry } from '../types';

interface InstantSearchBoxProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: (query: string) => void;
  placeholder?: string;
  maxResults?: number;
  className?: string;
}

const getMiniIcon = (entry: ServiceCatalogEntry) => {
  const cat = entry.category.toLowerCase();
  const title = entry.title.toLowerCase();
  if (cat.includes('ac')) return <Wind size={15} className="text-sky-600 shrink-0" />;
  if (cat.includes('fan')) return <Wind size={15} className="text-cyan-600 shrink-0" />;
  if (cat.includes('light')) return <Lightbulb size={15} className="text-amber-500 shrink-0" />;
  if (cat.includes('electrician')) return <Zap size={15} className="text-orange-500 shrink-0" />;
  if (title.includes('ro') || title.includes('water')) return <Droplets size={15} className="text-blue-600 shrink-0" />;
  if (title.includes('geyser') || title.includes('chimney')) return <Flame size={15} className="text-rose-500 shrink-0" />;
  if (cat.includes('home')) return <Settings size={15} className="text-emerald-600 shrink-0" />;
  return <Wrench size={15} className="text-indigo-600 shrink-0" />;
};

export const InstantSearchBox: React.FC<InstantSearchBoxProps> = ({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search AC, Chimney, Geyser...',
  maxResults = 7,
  className = '',
}) => {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const priceById = useMemo(() => {
    const map = new Map<string, number>();
    servicesData.forEach((s) => map.set(s.id, s.price));
    return map;
  }, []);

  const suggestions = useMemo(() => {
    if (!value.trim()) return [];
    return getSearchSuggestions(value, serviceCatalog).slice(0, maxResults);
  }, [value, maxResults]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      if (suggestions.length > 0) {
        const target = suggestions[0];
        setIsOpen(false);
        onChange('');
        navigate(`/services/${target.slug}`);
      } else if (onSubmit) {
        setIsOpen(false);
        onSubmit(value);
      }
    }
  };

  const handleSelect = () => {
    setIsOpen(false);
    onChange('');
  };

  const showDropdown = isOpen && value.trim().length > 0;

  return (
    <div ref={containerRef} className={`relative w-full text-left font-sans ${className}`}>
      <div className="relative flex items-center bg-white border border-slate-300 focus-within:border-brand-blue focus-within:ring-2 focus-within:ring-blue-100 rounded-2xl shadow-sm transition-all">
        <Search size={18} className="ml-4 text-slate-400 shrink-0" aria-hidden="true" />
        <input
          type="text"
          role="combobox"
          aria-expanded={showDropdown}
          aria-autocomplete="list"
          aria-label="Search home services"
          placeholder={placeholder}
          value={value}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            onChange(e.target.value);
            setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          className="w-full bg-transparent text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm font-semibold pl-3 pr-12 py-3.5 focus:outline-none rounded-2xl"
        />
        {value && (
          <button
            type="button"
            onClick={() => {
              onChange('');
              setIsOpen(false);
            }}
            aria-label="Clear search"
            className="absolute right-1 min-w-[44px] min-h-[44px] rounded-full text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center">
              <X size={14} strokeWidth={2.5} />
            </span>
          </button>
        )}
      </div>

      {showDropdown && (
        <div
          role="listbox"
          className="absolute left-0 right-0 mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden z-50"
        >
          {suggestions.length === 0 ? (
            <div className="px-4 py-4 text-xs text-slate-500 font-semibold text-center space-y-2">
              <p>No exact match found for &ldquo;{value}&rdquo;.</p>
              <div className="flex flex-wrap justify-center gap-1.5">
                {['AC Jet Wash', 'AC Gas Refill', 'Fan Repair', 'RO Service'].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => onChange(term)}
                    className="min-h-[44px] px-3 py-2 rounded-lg bg-slate-100 hover:bg-orange-50 text-slate-700 hover:text-brand-orange text-[11px] font-bold cursor-pointer flex items-center"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
              {suggestions.map((entry) => {
                const rawPrice = priceById.get(entry.id);
                const priceLabel =
                  rawPrice !== undefined
                    ? entry.id === 'elec-wiring'
                      ? `From ₹${rawPrice}/5m`
                      : `₹${rawPrice.toLocaleString('en-IN')}`
                    : '';

                return (
                  <li key={entry.id}>
                    <Link
                      to={`/services/${entry.slug}`}
                      onClick={handleSelect}
                      className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-slate-50 transition-colors group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-8 h-8 rounded-xl bg-slate-100 group-hover:bg-white border border-slate-200/70 flex items-center justify-center shrink-0">
                          {getMiniIcon(entry)}
                        </span>
                        <div className="min-w-0">
                          <span className="text-xs sm:text-sm font-extrabold text-slate-900 group-hover:text-brand-orange truncate block">
                            {entry.title}
                          </span>
                          <span className="text-[10px] font-semibold text-slate-400 truncate block">
                            {entry.category}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {priceLabel && (
                          <span className="text-xs font-black text-slate-900 whitespace-nowrap">
                            {priceLabel}
                          </span>
                        )}
                        <ArrowRight
                          size={14}
                          className="text-slate-400 group-hover:text-brand-orange group-hover:translate-x-0.5 transition-all"
                        />
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default InstantSearchBox;
