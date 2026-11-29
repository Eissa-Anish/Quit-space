export type Mood =
  | 'peaceful'
  | 'happy'
  | 'lost'
  | 'anxious'
  | 'hopeful'
  | 'motivated'
  | 'romantic'
  | 'sad'
  | 'lonely'
  | 'curious'
  | 'unstoppable';
export type Page = 'home' | 'quotes' | 'favorites' | 'journal';

export interface UserProfile {
  name: string;          // empty string means "skipped / no name"
  onboardingDone: boolean;
}

export interface MoodBackground {
  url: string;
  credit: string;        // photographer name for aria-label
  overlayClass: string;  // tailwind classes for the colour overlay
}

export type PhilosophicalTradition =
  | 'Stoicism'
  | 'Buddhism'
  | 'Existentialism'
  | 'Taoism'
  | 'Humanism'
  | 'Transcendentalism'
  | 'Romanticism'
  | 'Ancient Greek'
  | 'Modern Philosophy';

export interface Quote {
  id: string;
  text: string;
  author: string;
  moods: Mood[];
  theme: string;
  tradition: PhilosophicalTradition;
}

export interface JournalEntry {
  id: string;
  date: string; // ISO string
  content: string;
  mood?: Mood;
}

export interface MoodMessage {
  insight: string;
  reflection: string;
}

export interface MoodInfo {
  label: string;
  emoji: string;
  insight: string;
  reflection: string;
  messages: MoodMessage[];
  color: string;
  activeClass: string;
}

export interface MoodTheme {
  id: Mood | 'default';
  label: string;
  // Card styles
  cardBg: string;
  cardBorder: string;
  cardShadow: string;
  // Typography inside cards
  quoteText: string;
  authorText: string;
  metaText: string;
  quoteMark: string;
  dotDivider: string;
  // Badges & Pills
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  // Primary buttons (e.g. Save Entry, Explore, Refresh)
  btnPrimaryBg: string;
  btnPrimaryText: string;
  btnPrimaryHover: string;
  // Heart favorite button
  heartActive: string;
  heartInactive: string;
  // Insight card specific
  insightBorder: string;
  insightLabel: string;
  insightText: string;
  reflectionTitle: string;
  reflectionText: string;
  dividerLine: string;
  // Outer text on nature background
  headerTitle: string;
  headerSubtitle: string;
  sectionTitle: string;
  refreshBtnBg: string;
  // Navbar
  navbarBg: string;
  navbarBorder: string;
  navActiveBg: string;
  navActiveText: string;
  navInactiveText: string;
  // Inputs (search, journal composer)
  inputBg: string;
  inputBorder: string;
  inputText: string;
  inputPlaceholder: string;
  // CSS variables for global cascade
  cssVars: Record<string, string>;
}
