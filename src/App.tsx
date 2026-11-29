import { useState, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { QuotesPage } from './pages/QuotesPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { JournalPage } from './pages/JournalPage';
import { OnboardingCard } from './components/OnboardingCard';
import { SettingsModal } from './components/SettingsModal';
import { MoodBackground } from './components/MoodBackground';
import { useFavorites, useJournal, useSelectedMood, useExploreQuote, useUserProfile } from './hooks';
import { getDailyQuote, getRandomQuote, getMoodTheme } from './data';
import type { Page, Mood } from './types';

const dailyQuote = getDailyQuote();

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [showSettings, setShowSettings] = useState(false);

  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const { entries, addEntry, deleteEntry } = useJournal();
  const { mood, setMood } = useSelectedMood();
  const { profile, completeOnboarding, updateName, clearName } = useUserProfile();

  const handleSelectMood = useCallback((selectedMood: Mood) => {
    setMood((prev) => (prev === selectedMood ? null : selectedMood));
  }, [setMood]);

  // Start explore quote with a random quote that's not the daily one
  const initialExplore = getRandomQuote(dailyQuote.id);
  const { quote: exploreQuote, setQuote: setExploreQuote } = useExploreQuote(initialExplore);

  const handleRefreshExplore = useCallback(() => {
    setExploreQuote(getRandomQuote(exploreQuote.id));
  }, [exploreQuote.id, setExploreQuote]);

  const activeTheme = getMoodTheme(mood);

  function renderPage() {
    switch (page) {
      case 'home':
        return (
          <HomePage
            dailyQuote={dailyQuote}
            exploreQuote={exploreQuote}
            onRefreshExplore={handleRefreshExplore}
            selectedMood={mood}
            onSelectMood={handleSelectMood}
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
            userName={profile.name}
            onOpenSettings={() => setShowSettings(true)}
          />
        );
      case 'quotes':
        return (
          <QuotesPage
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
            currentMood={mood}
          />
        );
      case 'favorites':
        return (
          <FavoritesPage
            favorites={favorites}
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
            onNavigateToQuotes={() => setPage('quotes')}
            currentMood={mood}
          />
        );
      case 'journal':
        return (
          <JournalPage
            entries={entries}
            onAddEntry={addEntry}
            onDeleteEntry={deleteEntry}
            currentMood={mood}
          />
        );
    }
  }

  return (
    <div
      className="min-h-screen bg-[#0f1b2e] relative transition-colors duration-700 ease-in-out"
      style={activeTheme.cssVars as React.CSSProperties}
      data-mood={mood || 'default'}
    >
      {/* Nature background when mood is selected */}
      <MoodBackground mood={mood} />

      {/* Page content */}
      <div className="relative z-10">
        {renderPage()}
      </div>

      {/* Navigation bar with settings button and mood-reactive styling */}
      <Navbar
        currentPage={page}
        onNavigate={setPage}
        onOpenSettings={() => setShowSettings(true)}
        userName={profile.name}
        mood={mood}
      />

      {/* First-time onboarding name prompt */}
      {!profile.onboardingDone && (
        <OnboardingCard onComplete={completeOnboarding} />
      )}

      {/* Settings modal to edit/clear name later */}
      {showSettings && (
        <SettingsModal
          currentName={profile.name}
          onSaveName={updateName}
          onClearName={clearName}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}
