import { useState, useRef, useEffect } from 'react';
import { Leaf } from 'lucide-react';

interface OnboardingCardProps {
  onComplete: (name: string) => void; // empty string = skipped
}

export function OnboardingCard({ onComplete }: OnboardingCardProps) {
  const [name, setName] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-focus input on mount
  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), 300);
    return () => clearTimeout(t);
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onComplete(name.trim());
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-5
                 bg-stone-900/40 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
    >
      <div className="w-full max-w-sm">
        {/* Brand mark */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <Leaf size={24} className="text-sage-400" aria-hidden="true" />
          <span className="font-serif text-2xl text-cream-50 font-medium tracking-tight drop-shadow-sm">Quiet Space</span>
        </div>

        {/* Card */}
        <div className="card p-7 shadow-xl animate-slide-up bg-cream-50">
          <p className="label-small text-center mb-4">Welcome</p>

          <h1
            id="onboarding-title"
            className="font-serif text-2xl text-stone-700 text-center leading-snug mb-2"
          >
            What should we call you?
          </h1>
          <p className="text-stone-warm text-sm text-center font-light leading-relaxed mb-6">
            We'll use your name to personalize your experience. You can always change it later.
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <label htmlFor="user-name" className="sr-only">
              Your name (optional)
            </label>
            <input
              id="user-name"
              ref={inputRef}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value.slice(0, 40))}
              placeholder="Your name…"
              autoComplete="given-name"
              className="w-full px-4 py-3 rounded-xl border border-cream-300 bg-cream-100/60
                         text-stone-700 text-sm placeholder:text-cream-400 mb-4
                         focus:outline-none focus:ring-2 focus:ring-sage-400 focus:border-transparent
                         transition-all text-center font-normal"
            />

            <button
              id="onboarding-continue"
              type="submit"
              className="btn-primary w-full mb-3 cursor-pointer"
            >
              {name.trim() ? `Continue as ${name.trim()}` : 'Continue'}
            </button>

            <button
              id="onboarding-skip"
              type="button"
              onClick={() => onComplete('')}
              className="w-full py-2 text-sm text-stone-warm hover:text-stone-700
                         transition-colors font-light focus:outline-none focus:underline cursor-pointer"
            >
              Skip for now
            </button>
          </form>
        </div>

        {/* Reassurance */}
        <p className="text-center text-xs text-cream-200/90 mt-4 leading-relaxed drop-shadow-sm">
          Your name is stored only on this device.
        </p>
      </div>
    </div>
  );
}
