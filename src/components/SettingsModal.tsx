import { useState, useEffect, useRef } from 'react';
import { X, User, Trash2 } from 'lucide-react';

interface SettingsModalProps {
  currentName: string;
  onSaveName: (name: string) => void;
  onClearName: () => void;
  onClose: () => void;
}

export function SettingsModal({
  currentName,
  onSaveName,
  onClearName,
  onClose,
}: SettingsModalProps) {
  const [nameInput, setNameInput] = useState(currentName);
  const [saved, setSaved] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setNameInput(currentName);
  }, [currentName]);

  // Trap focus / close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    inputRef.current?.focus();
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    onSaveName(nameInput.trim());
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 600);
  }

  function handleClear() {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    onClearName();
    onClose();
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-stone-900/30 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
        className="fixed inset-x-4 bottom-24 md:inset-auto md:right-6 md:bottom-24
                   z-50 max-w-sm md:w-80 mx-auto md:mx-0
                   card shadow-xl p-6 animate-slide-up"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <h2
            id="settings-title"
            className="font-serif text-lg transition-colors duration-500"
            style={{ color: 'var(--theme-author-text, #44403c)' }}
          >
            Settings
          </h2>
          <button
            onClick={onClose}
            aria-label="Close settings"
            className="p-1.5 rounded-full hover:bg-black/5 transition-colors
                       focus:outline-none focus:ring-2"
          >
            <X size={16} className="text-stone-warm" />
          </button>
        </div>

        {/* Name section */}
        <form onSubmit={handleSave}>
          <label htmlFor="settings-name" className="label-small mb-2 flex items-center gap-1.5">
            <User size={11} aria-hidden="true" />
            Your name
          </label>
          <input
            id="settings-name"
            ref={inputRef}
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value.slice(0, 40))}
            placeholder="Enter your name…"
            className="w-full px-4 py-2.5 rounded-xl border mb-3
                       text-sm focus:outline-none focus:ring-2 focus:border-transparent
                       transition-all font-light"
            style={{
              backgroundColor: 'var(--theme-input-bg, #fdfcf8)',
              borderColor: 'var(--theme-input-border, #ede0cc)',
              color: 'var(--theme-input-text, #292524)',
            }}
          />

          <button
            id="settings-save"
            type="submit"
            className="btn-primary w-full mb-3 text-sm cursor-pointer"
          >
            {saved ? '✓ Saved!' : 'Save name'}
          </button>
        </form>

        {/* Clear name */}
        {currentName && (
          <button
            onClick={handleClear}
            className="w-full flex items-center justify-center gap-1.5 py-2 text-sm
                       rounded-full border border-cream-300 text-stone-warm
                       hover:border-red-300 hover:text-red-500 transition-all duration-200
                       focus:outline-none focus:ring-2 focus:ring-red-300"
          >
            <Trash2 size={13} aria-hidden="true" />
            {confirmClear ? 'Tap again to confirm' : 'Remove name'}
          </button>
        )}

        <p className="text-xs text-cream-400 text-center mt-4 leading-relaxed">
          Everything is stored privately on your device.
        </p>
      </div>
    </>
  );
}
