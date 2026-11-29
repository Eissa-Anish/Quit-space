import { QuoteCard } from '../components/QuoteCard';
import { quotes, getMoodTheme } from '../data';
import type { Quote, Mood } from '../types';

interface FavoritesPageProps {
  favorites: string[];
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
  onNavigateToQuotes: () => void;
  currentMood?: Mood | null;
}

export function FavoritesPage({
  favorites,
  isFavorite,
  onToggleFavorite,
  onNavigateToQuotes,
  currentMood = null,
}: FavoritesPageProps) {
  const favoriteQuotes: Quote[] = quotes.filter((q) => favorites.includes(q.id));
  const theme = getMoodTheme(currentMood);

  return (
    <main className="max-w-2xl mx-auto px-4 pt-10 pb-[calc(104px+env(safe-area-inset-bottom,0px))] animate-fade-in">
      {/* Header */}
      <header className="mb-8">
        <h1
          className="section-title mb-1 drop-shadow-sm"
          style={{ color: theme.sectionTitle }}
        >
          Your Favorites
        </h1>
        <p
          className="text-sm font-light drop-shadow-sm"
          style={{ color: theme.headerSubtitle }}
        >
          {favoriteQuotes.length}{' '}
          {favoriteQuotes.length === 1 ? 'quote' : 'quotes'} saved
        </p>
      </header>

      {favoriteQuotes.length > 0 ? (
        <div className="flex flex-col gap-4">
          {favoriteQuotes.map((quote) => (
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
          className="card p-12 text-center transition-all duration-500"
          style={{
            backgroundColor: theme.cardBg,
            borderColor: theme.cardBorder,
            boxShadow: theme.cardShadow,
          }}
        >
          <p className="text-5xl mb-4" aria-hidden="true">🤍</p>
          <p
            className="font-serif text-xl mb-2 transition-colors duration-500"
            style={{ color: theme.authorText }}
          >
            Your collection awaits
          </p>
          <p
            className="text-sm leading-relaxed max-w-xs mx-auto mb-6 transition-colors duration-500"
            style={{ color: theme.metaText }}
          >
            When a quote speaks to your heart, tap the heart icon to save it here
            for whenever you need it.
          </p>
          <button
            id="go-to-quotes-btn"
            onClick={onNavigateToQuotes}
            className="btn-primary"
            style={{
              backgroundColor: theme.btnPrimaryBg,
              color: theme.btnPrimaryText,
            }}
          >
            Explore Quotes
          </button>
        </div>
      )}
    </main>
  );
}
