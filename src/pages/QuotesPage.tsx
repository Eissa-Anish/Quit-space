import { useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import { QuoteCard } from '../components/QuoteCard';
import { quotes, getMoodTheme } from '../data';
import type { Quote, PhilosophicalTradition, Mood } from '../types';

interface QuotesPageProps {
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
  currentMood?: Mood | null;
}

const traditions: PhilosophicalTradition[] = [
  'Stoicism',
  'Buddhism',
  'Existentialism',
  'Taoism',
  'Humanism',
  'Transcendentalism',
  'Romanticism',
  'Ancient Greek',
  'Modern Philosophy',
];

export function QuotesPage({ isFavorite, onToggleFavorite, currentMood = null }: QuotesPageProps) {
  const [search, setSearch] = useState('');
  const [selectedTradition, setSelectedTradition] = useState<PhilosophicalTradition | null>(null);
  const theme = getMoodTheme(currentMood);

  const filtered = useMemo<Quote[]>(() => {
    let result = quotes;

    if (selectedTradition) {
      result = result.filter((q) => q.tradition === selectedTradition);
    }

    if (search.trim()) {
      const lower = search.toLowerCase();
      result = result.filter(
        (q) =>
          q.text.toLowerCase().includes(lower) ||
          q.author.toLowerCase().includes(lower) ||
          q.theme.toLowerCase().includes(lower)
      );
    }

    return result;
  }, [search, selectedTradition]);

  function clearFilters() {
    setSearch('');
    setSelectedTradition(null);
  }

  return (
    <main className="max-w-2xl mx-auto px-4 pt-10 pb-[calc(112px+env(safe-area-inset-bottom,0px))] animate-fade-in">
      {/* Header */}
      <header className="mb-8">
        <h1
          className="section-title mb-1 drop-shadow-sm"
          style={{ color: theme.sectionTitle }}
        >
          Explore Quotes
        </h1>
        <p
          className="text-sm font-light drop-shadow-sm"
          style={{ color: theme.headerSubtitle }}
        >
          {quotes.length} curated philosophical reflections
        </p>
      </header>

      {/* Search */}
      <div className="relative mb-5">
        <Search
          size={16}
          className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none transition-colors duration-500"
          style={{ color: theme.metaText }}
          aria-hidden="true"
        />
        <input
          id="quote-search"
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search quotes, authors, themes…"
          aria-label="Search quotes"
          className="w-full pl-11 pr-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all duration-300"
          style={{
            backgroundColor: theme.inputBg,
            borderColor: theme.inputBorder,
            color: theme.inputText,
          }}
        />
        {search && (
          <button
            onClick={() => setSearch('')}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-black/5 transition-colors"
          >
            <X size={14} style={{ color: theme.metaText }} />
          </button>
        )}
      </div>

      {/* Tradition filter chips */}
      <div
        className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide -mx-4 px-4"
        aria-label="Filter by philosophical tradition"
      >
        <button
          onClick={() => setSelectedTradition(null)}
          className="flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-medium border transition-all duration-300 cursor-pointer"
          style={
            selectedTradition === null
              ? {
                  backgroundColor: theme.btnPrimaryBg,
                  borderColor: theme.btnPrimaryBg,
                  color: theme.btnPrimaryText,
                }
              : {
                  backgroundColor: theme.cardBg,
                  borderColor: theme.cardBorder,
                  color: theme.metaText,
                }
          }
          aria-pressed={selectedTradition === null}
        >
          All
        </button>
        {traditions.map((t) => {
          const isSelected = selectedTradition === t;
          return (
            <button
              key={t}
              onClick={() => setSelectedTradition(isSelected ? null : t)}
              className="flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-medium border transition-all duration-300 cursor-pointer"
              style={
                isSelected
                  ? {
                      backgroundColor: theme.btnPrimaryBg,
                      borderColor: theme.btnPrimaryBg,
                      color: theme.btnPrimaryText,
                    }
                  : {
                      backgroundColor: theme.cardBg,
                      borderColor: theme.cardBorder,
                      color: theme.metaText,
                    }
              }
              aria-pressed={isSelected}
            >
              {t}
            </button>
          );
        })}
      </div>

      {/* Result count */}
      {(search || selectedTradition) && (
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm font-light" style={{ color: theme.headerSubtitle }}>
            {filtered.length} {filtered.length === 1 ? 'quote' : 'quotes'} found
          </p>
          <button
            onClick={clearFilters}
            className="text-xs font-medium underline underline-offset-2 transition-colors cursor-pointer"
            style={{ color: theme.headerTitle }}
          >
            Clear filters
          </button>
        </div>
      )}

      {/* Quotes list */}
      {filtered.length > 0 ? (
        <div className="flex flex-col gap-4">
          {filtered.map((quote) => (
            <QuoteCard
              key={quote.id}
              quote={quote}
              isFavorite={isFavorite(quote.id)}
              onToggleFavorite={onToggleFavorite}
              size="sm"
              mood={currentMood}
            />
          ))}
        </div>
      ) : (
        <div
          className="card p-10 text-center transition-all duration-500"
          style={{
            backgroundColor: theme.cardBg,
            borderColor: theme.cardBorder,
            boxShadow: theme.cardShadow,
          }}
        >
          <p className="text-4xl mb-3" aria-hidden="true">🌿</p>
          <p
            className="font-serif text-lg mb-1 transition-colors duration-500"
            style={{ color: theme.authorText }}
          >
            No quotes found
          </p>
          <p
            className="text-sm transition-colors duration-500"
            style={{ color: theme.metaText }}
          >
            Try a different search or filter
          </p>
          <button
            onClick={clearFilters}
            className="mt-4 px-6 py-2 rounded-full text-sm font-medium border transition-all duration-200 cursor-pointer"
            style={{
              backgroundColor: theme.badgeBg,
              color: theme.badgeText,
              borderColor: theme.badgeBorder,
            }}
          >
            Show All Quotes
          </button>
        </div>
      )}
    </main>
  );
}
