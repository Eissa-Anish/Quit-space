import { useState, useEffect } from 'react';
import { RefreshCw } from 'lucide-react';
import { QuoteCard } from '../components/QuoteCard';
import { DescribeFeelingSheet } from '../components/DescribeFeelingSheet';
import { PILL_TEXT } from '../config/ai.js';
import { moodData, getMoodTheme, allMoods, getMoodMessage } from '../data';
import type { Mood, Quote, MoodMessage } from '../types';

interface HomePageProps {
  dailyQuote: Quote;
  exploreQuote: Quote;
  onRefreshExplore: () => void;
  selectedMood: Mood | null;
  onSelectMood: (mood: Mood) => void;
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
  userName?: string; // optional personalised name
  onOpenSettings?: () => void;
}

const moods = allMoods;

/** Returns a time-of-day greeting following actual local time */
function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'Good morning';
  if (hour >= 12 && hour < 17) return 'Good afternoon';
  if (hour >= 17 && hour < 21) return 'Good evening';
  return 'Good night';
}

/** Personalised intro for the insight card */
function getInsightIntro(name: string): string {
  const phrases = [
    `A little reminder for you, ${name}`,
    `Something to sit with, ${name}`,
    `Just for you, ${name}`,
    `A thought for today, ${name}`,
  ];
  // Deterministic pick based on hour so it doesn't shift on re-render
  return phrases[new Date().getHours() % phrases.length];
}

export function HomePage({
  dailyQuote,
  exploreQuote,
  onRefreshExplore,
  selectedMood,
  onSelectMood,
  isFavorite,
  onToggleFavorite,
  userName,
  onOpenSettings,
}: HomePageProps) {
  const [quoteRotating, setQuoteRotating] = useState(false);
  const [isFeelingSheetOpen, setIsFeelingSheetOpen] = useState(false);

  const [currentMoodMessage, setCurrentMoodMessage] = useState<MoodMessage | null>(() =>
    selectedMood ? getMoodMessage(selectedMood) : null
  );

  useEffect(() => {
    if (selectedMood) {
      setCurrentMoodMessage(getMoodMessage(selectedMood));
    } else {
      setCurrentMoodMessage(null);
    }
  }, [selectedMood]);

  function handleRefresh() {
    setQuoteRotating(true);
    onRefreshExplore();
    setTimeout(() => setQuoteRotating(false), 500);
  }

  const activeMoodInfo = selectedMood ? moodData[selectedMood] : null;
  const hasMoodBackground = true; // Always true — starry ocean default or mood-specific
  const theme = getMoodTheme(selectedMood);

  return (
    <main className="relative z-10 max-w-2xl mx-auto px-4 pt-10 pb-[calc(112px+env(safe-area-inset-bottom,0px))] animate-fade-in">
      {/* Header */}
      <header className="text-center mb-10">
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="text-2xl" aria-hidden="true">🌿</span>
          <h1
            className={`font-serif text-3xl md:text-4xl font-medium tracking-tight transition-colors duration-500 ${
              hasMoodBackground ? 'drop-shadow-sm' : ''
            }`}
            style={{ color: theme.headerTitle }}
          >
            Quiet Space
          </h1>
        </div>

        {/* Personalised greeting or default tagline */}
        {userName ? (
          <div className="flex flex-col items-center gap-1">
            <p
              className={`text-base md:text-lg font-light leading-relaxed transition-colors duration-500 ${
                hasMoodBackground ? 'drop-shadow-sm' : ''
              }`}
              style={{ color: theme.headerSubtitle }}
            >
              {getGreeting()},{' '}
              {onOpenSettings ? (
                <button
                  onClick={onOpenSettings}
                  className="font-medium underline decoration-dotted underline-offset-4 hover:opacity-80 transition-opacity focus:outline-none focus:ring-1 focus:ring-sage-400 rounded px-1"
                  style={{ color: theme.headerTitle }}
                  title="Click to edit name"
                  aria-label={`Edit name (currently ${userName})`}
                >
                  {userName}
                </button>
              ) : (
                <span className="font-medium" style={{ color: theme.headerTitle }}>{userName}</span>
              )}
              . How are you feeling?
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <p
              className={`text-base font-light leading-relaxed max-w-sm mx-auto transition-colors duration-500 ${
                hasMoodBackground ? 'drop-shadow-sm' : ''
              }`}
              style={{ color: theme.headerSubtitle }}
            >
              {getGreeting()}. How are you feeling today?
            </p>
            {onOpenSettings && (
              <button
                onClick={onOpenSettings}
                className="text-xs underline underline-offset-2 transition-colors font-light cursor-pointer opacity-90 hover:opacity-100"
                style={{ color: theme.headerSubtitle }}
              >
                + Personalize with your name
              </button>
            )}
          </div>
        )}
      </header>

      {/* Describe-how-you-feel pill */}
      <div className="flex justify-center mb-5">
        <button
          id="describe-feeling-pill"
          type="button"
          onClick={() => setIsFeelingSheetOpen(true)}
          className="rounded-full border px-3.5 py-1.5 text-[11.5px] sm:text-xs font-light whitespace-nowrap
                     transition-all duration-300 hover:scale-[1.02] active:scale-95 cursor-pointer
                     focus:outline-none focus:ring-2 focus:ring-white/80"
          style={{
            backgroundColor: 'var(--theme-card-bg)',
            borderColor: 'var(--theme-card-border)',
            boxShadow: 'var(--theme-card-shadow)',
            color: 'var(--theme-quote-text)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
          }}
        >
          {PILL_TEXT}
        </button>
      </div>

      {/* Mood Check-in */}
      <section aria-labelledby="mood-heading" className="mb-8">
        <div
          className="card mood-card transition-all duration-500"
          style={{
            backgroundColor: theme.cardBg,
            borderColor: theme.cardBorder,
            boxShadow: theme.cardShadow,
          }}
        >
          <div className="flex items-center justify-between mood-card-header">
            <p
              id="mood-heading"
              className="label-small transition-colors duration-500"
              style={{ color: theme.metaText }}
            >
              {userName ? `How are you feeling today, ${userName}?` : 'How are you feeling today?'}
            </p>
            {selectedMood && (
              <button
                onClick={() => onSelectMood(selectedMood)}
                className="text-xs transition-colors duration-300 font-light cursor-pointer hover:opacity-75"
                style={{ color: theme.metaText }}
                title="Clear selected mood"
                aria-label="Clear selected mood"
              >
                ✕ Clear
              </button>
            )}
          </div>
          <div className="mood-chips-grid">
            {moods.map((mood) => {
              const info = moodData[mood];
              const isActive = selectedMood === mood;
              return (
                <button
                  key={mood}
                  id={`mood-${mood}`}
                  onClick={() => onSelectMood(mood)}
                  className={`mood-chip ${isActive ? info.activeClass : 'mood-chip-inactive'}`}
                  style={
                    !isActive
                      ? {
                          backgroundColor: theme.cardBg,
                          borderColor: theme.cardBorder,
                          color: theme.metaText,
                        }
                      : undefined
                  }
                  aria-pressed={isActive}
                  aria-label={`I'm feeling ${info.label}${isActive ? ' (click to deselect)' : ''}`}
                >
                  <span aria-hidden="true">{info.emoji}</span>{' '}
                  {info.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mood insight */}
      {activeMoodInfo && (
        <section
          aria-label="Philosophical insight for your mood"
          className="mb-8 animate-slide-up"
        >
          <div
            className="card p-6 transition-all duration-500"
            style={{
              backgroundColor: theme.cardBg,
              borderColor: theme.cardBorder,
              borderLeftColor: theme.insightBorder,
              borderLeftWidth: '4px',
              boxShadow: theme.cardShadow,
            }}
          >
            <p
              className="label-small mb-3 transition-colors duration-500"
              style={{ color: theme.insightLabel }}
            >
              {userName ? getInsightIntro(userName) : 'A thought for you'}
            </p>
            <p
              className="leading-relaxed text-sm md:text-base font-light transition-colors duration-500"
              style={{ color: theme.insightText }}
            >
              {currentMoodMessage?.insight || activeMoodInfo.insight}
            </p>
            <div
              className="mt-4 pt-4 border-t transition-colors duration-500"
              style={{ borderColor: theme.dividerLine }}
            >
              <p
                className="label-small mb-1 transition-colors duration-500"
                style={{ color: theme.insightLabel }}
              >
                Gentle reflection
              </p>
              <p
                className="text-sm italic font-serif transition-colors duration-500"
                style={{ color: theme.reflectionText }}
              >
                {currentMoodMessage?.reflection || activeMoodInfo.reflection}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Daily Quote */}
      <section aria-labelledby="daily-quote-heading" className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2
            id="daily-quote-heading"
            className={`section-title transition-colors duration-500 ${
              hasMoodBackground ? 'drop-shadow-sm' : ''
            }`}
            style={{ color: theme.sectionTitle }}
          >
            Today's Wisdom
          </h2>
          <span
            className="label-small px-3 py-1 rounded-full border backdrop-blur-sm transition-colors duration-500"
            style={{
              backgroundColor: theme.badgeBg,
              color: theme.badgeText,
              borderColor: theme.badgeBorder,
            }}
          >
            Daily
          </span>
        </div>
        <QuoteCard
          quote={dailyQuote}
          isFavorite={isFavorite(dailyQuote.id)}
          onToggleFavorite={onToggleFavorite}
          size="lg"
          overlayStyle={hasMoodBackground}
          mood={selectedMood}
        />
      </section>

      {/* Discover Another */}
      <section aria-labelledby="explore-heading" className="mb-2">
        <div className="flex items-center justify-between mb-4">
          <h2
            id="explore-heading"
            className={`section-title transition-colors duration-500 ${
              hasMoodBackground ? 'drop-shadow-sm' : ''
            }`}
            style={{ color: theme.sectionTitle }}
          >
            Discover More
          </h2>
          <button
            id="refresh-quote-btn"
            onClick={handleRefresh}
            aria-label="Show another quote"
            className="flex items-center gap-1.5 text-xs font-medium px-3.5 py-1.5 rounded-full border transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer backdrop-blur-sm"
            style={{
              backgroundColor: theme.badgeBg,
              color: theme.badgeText,
              borderColor: theme.badgeBorder,
            }}
          >
            <RefreshCw
              size={13}
              className={`transition-transform duration-500 ${quoteRotating ? 'rotate-180' : ''}`}
            />
            Another
          </button>
        </div>
        <QuoteCard
          quote={exploreQuote}
          isFavorite={isFavorite(exploreQuote.id)}
          onToggleFavorite={onToggleFavorite}
          size="md"
          overlayStyle={hasMoodBackground}
          mood={selectedMood}
        />
      </section>
      <DescribeFeelingSheet
        isOpen={isFeelingSheetOpen}
        onClose={() => setIsFeelingSheetOpen(false)}
        userName={userName}
      />
    </main>
  );
}
