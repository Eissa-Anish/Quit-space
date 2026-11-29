import { useState, useCallback } from 'react';
import type { Mood, JournalEntry, Quote, UserProfile } from './types';

const FAVORITES_KEY = 'qs_favorites';
const JOURNAL_KEY = 'qs_journal';
const PROFILE_KEY = 'qs_profile';

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage unavailable — fail silently
  }
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>(() =>
    loadFromStorage<string[]>(FAVORITES_KEY, [])
  );

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id];
      saveToStorage(FAVORITES_KEY, next);
      return next;
    });
  }, []);

  const isFavorite = useCallback(
    (id: string) => favorites.includes(id),
    [favorites]
  );

  return { favorites, toggleFavorite, isFavorite };
}

export function useJournal() {
  const [entries, setEntries] = useState<JournalEntry[]>(() =>
    loadFromStorage<JournalEntry[]>(JOURNAL_KEY, [])
  );

  const addEntry = useCallback((content: string, mood?: Mood) => {
    const entry: JournalEntry = {
      id: `j${Date.now()}`,
      date: new Date().toISOString(),
      content: content.trim(),
      mood,
    };
    setEntries((prev) => {
      const next = [entry, ...prev];
      saveToStorage(JOURNAL_KEY, next);
      return next;
    });
    return entry;
  }, []);

  const deleteEntry = useCallback((id: string) => {
    setEntries((prev) => {
      const next = prev.filter((e) => e.id !== id);
      saveToStorage(JOURNAL_KEY, next);
      return next;
    });
  }, []);

  return { entries, addEntry, deleteEntry };
}

const MOOD_KEY = 'qs_selected_mood';

export function useSelectedMood() {
  const [mood, setMoodState] = useState<Mood | null>(() =>
    loadFromStorage<Mood | null>(MOOD_KEY, null)
  );

  const setMood = useCallback(
    (action: Mood | null | ((prev: Mood | null) => Mood | null)) => {
      setMoodState((prev) => {
        const next = typeof action === 'function' ? action(prev) : action;
        saveToStorage(MOOD_KEY, next);
        return next;
      });
    },
    []
  );

  return { mood, setMood };
}

// Keeps track of a random "explore" quote independent of the daily one
export function useExploreQuote(initial: Quote) {
  const [quote, setQuote] = useState<Quote>(initial);
  return { quote, setQuote };
}

// ─── User profile (name + onboarding) ────────────────────────────────────────

const DEFAULT_PROFILE: UserProfile = { name: '', onboardingDone: false };

export function useUserProfile() {
  const [profile, setProfile] = useState<UserProfile>(() =>
    loadFromStorage<UserProfile>(PROFILE_KEY, DEFAULT_PROFILE)
  );

  const completeOnboarding = useCallback((name: string) => {
    const next: UserProfile = { name: name.trim(), onboardingDone: true };
    setProfile(next);
    saveToStorage(PROFILE_KEY, next);
  }, []);

  const updateName = useCallback((name: string) => {
    setProfile((prev) => {
      const next = { ...prev, name: name.trim() };
      saveToStorage(PROFILE_KEY, next);
      return next;
    });
  }, []);

  const clearName = useCallback(() => {
    setProfile((prev) => {
      const next = { ...prev, name: '' };
      saveToStorage(PROFILE_KEY, next);
      return next;
    });
  }, []);

  return { profile, completeOnboarding, updateName, clearName };
}
