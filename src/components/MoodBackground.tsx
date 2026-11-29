import { useEffect, useState } from 'react';
import type { Mood } from '../types';
import { moodBackgrounds } from '../data';

interface MoodBackgroundProps {
  mood: Mood | null;
}

/** Default starry-ocean background shown when no mood is selected */
const DEFAULT_BG = {
  url: '/backgrounds/starry-ocean.svg',
  credit: 'Serene starry ocean under a peaceful twilight sky',
  overlayClass: 'bg-slate-950/12',
};

/**
 * Renders a full-screen nature background behind the app content.
 * Shows the starry ocean default when no mood is active, and cross-fades
 * smoothly to the mood-specific background when a mood is selected.
 */
export function MoodBackground({ mood }: MoodBackgroundProps) {
  const targetBg = mood ? moodBackgrounds[mood] : DEFAULT_BG;
  const targetUrl = targetBg?.url ?? DEFAULT_BG.url;

  const [activeBg, setActiveBg] = useState(targetBg ?? DEFAULT_BG);
  const [loaded, setLoaded] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const bg = mood ? moodBackgrounds[mood] : DEFAULT_BG;
    if (!bg) return;

    let cancelled = false;
    const img = new Image();

    const onReady = () => {
      if (!cancelled) {
        setActiveBg(bg);
        setLoaded(true);
        setVisible(true);
      }
    };

    img.onload = onReady;
    img.onerror = onReady; // still show — SVGs are local
    img.src = bg.url;

    if (img.complete) onReady();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetUrl]);

  return (
    <div
      aria-hidden="true"
      role="presentation"
      className={`fixed inset-0 z-0 transition-opacity duration-700 ease-in-out pointer-events-none ${
        visible && loaded ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Nature / ocean background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${activeBg.url})` }}
        aria-label={activeBg.credit}
      />
      {/* Colour overlay for readability */}
      <div className={`absolute inset-0 ${activeBg.overlayClass}`} />
      {/* Soft vignette to pull focus to centre */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.18) 100%)',
        }}
      />
    </div>
  );
}
