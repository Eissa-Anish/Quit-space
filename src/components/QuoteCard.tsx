import { Heart } from 'lucide-react';
import type { Quote, Mood } from '../types';
import { getMoodTheme } from '../data';

interface QuoteCardProps {
  quote: Quote;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  size?: 'sm' | 'md' | 'lg';
  showMeta?: boolean;
  /** When true, apply a slightly stronger background to stay readable over mood photos */
  overlayStyle?: boolean;
  mood?: Mood | null;
}

export function QuoteCard({
  quote,
  isFavorite,
  onToggleFavorite,
  size = 'md',
  showMeta = true,
  mood = null,
}: QuoteCardProps) {
  const theme = getMoodTheme(mood);

  const textSize =
    size === 'lg'
      ? 'text-xl md:text-2xl'
      : size === 'sm'
      ? 'text-base'
      : 'text-lg';

  return (
    <article
      className="card rounded-2xl border card-hover p-6 md:p-8 flex flex-col gap-4 group transition-all duration-500"
      style={{
        backgroundColor: theme.cardBg,
        borderColor: theme.cardBorder,
        boxShadow: theme.cardShadow,
      }}
      aria-label={`Quote by ${quote.author}`}
    >
      {/* Quote mark */}
      <div
        className="font-serif text-5xl leading-none select-none transition-colors duration-500"
        style={{ color: theme.quoteMark }}
        aria-hidden="true"
      >
        "
      </div>

      {/* Quote text */}
      <blockquote
        className={`quote-text ${textSize} -mt-4 transition-colors duration-500`}
        style={{ color: theme.quoteText }}
      >
        {quote.text}
      </blockquote>

      {/* Footer */}
      <div className="flex items-end justify-between gap-4 mt-auto">
        <div>
          <p
            className="font-medium text-sm transition-colors duration-500"
            style={{ color: theme.authorText }}
          >
            {quote.author}
          </p>
          {showMeta && (
            <div className="flex items-center gap-2 mt-1 flex-wrap">
              <span
                className="label-small transition-colors duration-500"
                style={{ color: theme.metaText }}
              >
                {quote.tradition}
              </span>
              <span style={{ color: theme.dotDivider }} aria-hidden="true">
                ·
              </span>
              <span
                className="label-small transition-colors duration-500"
                style={{ color: theme.metaText }}
              >
                {quote.theme}
              </span>
            </div>
          )}
        </div>

        <button
          onClick={() => onToggleFavorite(quote.id)}
          aria-label={isFavorite ? `Remove from favorites` : `Save to favorites`}
          aria-pressed={isFavorite}
          className="flex-shrink-0 p-2 rounded-full transition-all duration-200
                     hover:bg-black/5 active:scale-90 focus:outline-none
                     focus:ring-2 focus:ring-offset-2"
        >
          <Heart
            size={18}
            style={{
              color: isFavorite ? theme.heartActive : theme.heartInactive,
              fill: isFavorite ? theme.heartActive : 'none',
            }}
            className="transition-all duration-200"
          />
        </button>
      </div>
    </article>
  );
}
