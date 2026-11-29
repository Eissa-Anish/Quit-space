import { useState } from 'react';
import { Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { moodData, getMoodTheme, allMoods } from '../data';
import type { JournalEntry, Mood, MoodTheme } from '../types';

interface JournalPageProps {
  entries: JournalEntry[];
  onAddEntry: (content: string, mood?: Mood) => void;
  onDeleteEntry: (id: string) => void;
  currentMood: Mood | null;
}

const moods = allMoods;

function formatDate(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatTime(isoString: string): string {
  return new Date(isoString).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
}

interface EntryCardProps {
  entry: JournalEntry;
  onDelete: (id: string) => void;
  theme: MoodTheme;
}

function EntryCard({ entry, onDelete, theme }: EntryCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const moodInfo = entry.mood ? moodData[entry.mood] : null;
  const isLong = entry.content.length > 200;
  const preview = isLong && !expanded ? entry.content.slice(0, 200) + '…' : entry.content;

  return (
    <article
      className="card p-5 flex flex-col gap-3 group transition-all duration-500"
      style={{
        backgroundColor: theme.cardBg,
        borderColor: theme.cardBorder,
        boxShadow: theme.cardShadow,
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p
            className="font-medium text-sm transition-colors duration-500"
            style={{ color: theme.authorText }}
          >
            {formatDate(entry.date)}
          </p>
          <div className="flex items-center gap-2 mt-0.5">
            <p
              className="text-xs transition-colors duration-500"
              style={{ color: theme.metaText }}
            >
              {formatTime(entry.date)}
            </p>
            {moodInfo && (
              <>
                <span style={{ color: theme.dotDivider }} aria-hidden="true">·</span>
                <span
                  className="text-xs transition-colors duration-500"
                  style={{ color: theme.metaText }}
                >
                  <span aria-hidden="true">{moodInfo.emoji}</span> {moodInfo.label}
                </span>
              </>
            )}
          </div>
        </div>

        {confirmDelete ? (
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={() => onDelete(entry.id)}
              className="text-xs text-red-600 font-medium hover:text-red-700 transition-colors cursor-pointer"
              aria-label="Confirm delete"
            >
              Delete
            </button>
            <button
              onClick={() => setConfirmDelete(false)}
              className="text-xs transition-colors cursor-pointer"
              style={{ color: theme.metaText }}
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            onClick={() => setConfirmDelete(true)}
            aria-label="Delete this entry"
            className="flex-shrink-0 p-1.5 rounded-full hover:bg-black/5 transition-all duration-200 opacity-60 group-hover:opacity-100 focus:opacity-100 focus:outline-none cursor-pointer"
            style={{ color: theme.metaText }}
          >
            <Trash2 size={14} />
          </button>
        )}
      </div>

      <p
        className="text-sm leading-relaxed whitespace-pre-wrap font-light transition-colors duration-500"
        style={{ color: theme.quoteText }}
      >
        {preview}
      </p>

      {isLong && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-xs font-medium transition-colors self-start focus:outline-none rounded cursor-pointer"
          style={{ color: theme.btnPrimaryBg }}
          aria-expanded={expanded}
        >
          {expanded ? (
            <>
              <ChevronUp size={12} /> Show less
            </>
          ) : (
            <>
              <ChevronDown size={12} /> Read more
            </>
          )}
        </button>
      )}
    </article>
  );
}

export function JournalPage({
  entries,
  onAddEntry,
  onDeleteEntry,
  currentMood,
}: JournalPageProps) {
  const [content, setContent] = useState('');
  const [entryMood, setEntryMood] = useState<Mood | null>(currentMood);
  const [justSaved, setJustSaved] = useState(false);
  const theme = getMoodTheme(currentMood);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim()) return;
    onAddEntry(content, entryMood ?? undefined);
    setContent('');
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2500);
  }

  const charCount = content.length;
  const maxChars = 2000;

  return (
    <main className="max-w-2xl mx-auto px-4 pt-10 pb-[calc(104px+env(safe-area-inset-bottom,0px))] animate-fade-in">
      {/* Header */}
      <header className="mb-8">
        <h1
          className="section-title mb-1 drop-shadow-sm"
          style={{ color: theme.sectionTitle }}
        >
          Reflection Journal
        </h1>
        <p
          className="text-sm font-light drop-shadow-sm"
          style={{ color: theme.headerSubtitle }}
        >
          Your private space for thoughts and reflections. Stored locally on this device.
        </p>
      </header>

      {/* New entry form */}
      <section aria-labelledby="new-entry-label" className="mb-8">
        <form onSubmit={handleSubmit} noValidate>
          <div
            className="card p-5 flex flex-col gap-4 transition-all duration-500"
            style={{
              backgroundColor: theme.cardBg,
              borderColor: theme.cardBorder,
              boxShadow: theme.cardShadow,
            }}
          >
            <label
              id="new-entry-label"
              htmlFor="journal-entry"
              className="label-small transition-colors duration-500"
              style={{ color: theme.metaText }}
            >
              Write a reflection
            </label>

            {/* Mood selector for entry */}
            <div className="flex flex-wrap gap-2" role="group" aria-label="Set mood for this entry">
              <button
                type="button"
                onClick={() => setEntryMood(null)}
                className="px-3 py-1 rounded-full text-xs font-medium border transition-all duration-300 cursor-pointer"
                style={
                  entryMood === null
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
                aria-pressed={entryMood === null}
              >
                No mood
              </button>
              {moods.map((mood) => {
                const info = moodData[mood];
                const isActive = entryMood === mood;
                return (
                  <button
                    key={mood}
                    type="button"
                    onClick={() => setEntryMood(isActive ? null : mood)}
                    className="px-3 py-1 rounded-full text-xs font-medium border transition-all duration-300 cursor-pointer"
                    style={
                      isActive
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
                    aria-pressed={isActive}
                    aria-label={`Tag entry as ${info.label}`}
                  >
                    <span aria-hidden="true">{info.emoji}</span> {info.label}
                  </button>
                );
              })}
            </div>

            <div className="relative">
              <textarea
                id="journal-entry"
                value={content}
                onChange={(e) => setContent(e.target.value.slice(0, maxChars))}
                placeholder="What's on your mind? Let your thoughts flow freely…"
                rows={6}
                aria-describedby="char-count"
                className="w-full resize-none rounded-xl p-4 text-sm leading-relaxed border focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all duration-300 font-light"
                style={{
                  backgroundColor: theme.inputBg,
                  borderColor: theme.inputBorder,
                  color: theme.inputText,
                }}
              />
              <p
                id="char-count"
                className="text-right text-xs mt-1 transition-colors duration-500"
                style={{ color: theme.metaText }}
                aria-live="polite"
              >
                {charCount}/{maxChars}
              </p>
            </div>

            <div className="flex items-center justify-between">
              {justSaved && (
                <p
                  className="text-sm font-medium animate-fade-in"
                  style={{ color: theme.heartActive }}
                  role="status"
                >
                  ✓ Entry saved
                </p>
              )}
              {!justSaved && <span />}
              <button
                id="save-entry-btn"
                type="submit"
                disabled={!content.trim()}
                className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                style={{
                  backgroundColor: theme.btnPrimaryBg,
                  color: theme.btnPrimaryText,
                }}
                aria-label="Save journal entry"
              >
                Save Entry
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* Entries history */}
      <section aria-labelledby="history-heading">
        <h2
          id="history-heading"
          className="section-title mb-4 drop-shadow-sm"
          style={{ color: theme.sectionTitle }}
        >
          Past Reflections
        </h2>

        {entries.length > 0 ? (
          <div className="flex flex-col gap-4">
            {entries.map((entry) => (
              <EntryCard key={entry.id} entry={entry} onDelete={onDeleteEntry} theme={theme} />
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
            <p className="text-4xl mb-3" aria-hidden="true">📖</p>
            <p
              className="font-serif text-lg mb-1 transition-colors duration-500"
              style={{ color: theme.authorText }}
            >
              Your journal is empty
            </p>
            <p
              className="text-sm leading-relaxed max-w-xs mx-auto transition-colors duration-500"
              style={{ color: theme.metaText }}
            >
              Begin by writing your first reflection above. There is no right or wrong way — just honest words.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
