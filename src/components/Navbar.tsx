import { Home, Compass, Heart, BookOpen, Settings, type LucideIcon } from 'lucide-react';
import type { Page, Mood } from '../types';
import { getMoodTheme } from '../data';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  onOpenSettings: () => void;
  userName?: string;
  mood?: Mood | null;
}

const navItems: { id: Page; label: string; Icon: LucideIcon }[] = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'quotes', label: 'Explore', Icon: Compass },
  { id: 'favorites', label: 'Favorites', Icon: Heart },
  { id: 'journal', label: 'Journal', Icon: BookOpen },
];

export function Navbar({ currentPage, onNavigate, onOpenSettings, userName, mood = null }: NavbarProps) {
  const theme = getMoodTheme(mood);

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 pointer-events-none px-3 md:px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2"
      aria-label="Main navigation"
    >
      <div
        className="max-w-md mx-auto pointer-events-auto flex items-center justify-around px-2 py-1.5 rounded-2xl md:rounded-full border backdrop-blur-xl shadow-lg transition-all duration-500"
        style={{
          backgroundColor: theme.navbarBg,
          borderColor: theme.navbarBorder,
          boxShadow: '0 8px 30px -4px rgba(0, 0, 0, 0.14), 0 2px 8px rgba(0, 0, 0, 0.06)',
        }}
      >
        {navItems.map(({ id, label, Icon }) => {
          const isActive = currentPage === id;
          return (
            <button
              key={id}
              id={`nav-${id}`}
              onClick={() => onNavigate(id)}
              className={`nav-link relative transition-all duration-300 rounded-xl md:rounded-full px-3 py-1.5 flex flex-col items-center gap-0.5 text-xs font-medium cursor-pointer ${
                isActive ? 'scale-105' : 'hover:opacity-85'
              }`}
              style={
                isActive
                  ? {
                      backgroundColor: theme.navActiveBg,
                      color: theme.navActiveText,
                    }
                  : {
                      color: theme.navInactiveText,
                    }
              }
              aria-label={label}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon size={19} className="transition-transform duration-200" />
              <span className="text-[11px] leading-tight tracking-tight">{label}</span>
            </button>
          );
        })}

        {/* Settings button */}
        <button
          id="nav-settings"
          onClick={onOpenSettings}
          className="nav-link relative transition-all duration-300 rounded-xl md:rounded-full px-3 py-1.5 flex flex-col items-center gap-0.5 text-xs font-medium cursor-pointer hover:opacity-85"
          style={{ color: theme.navInactiveText }}
          aria-label={userName ? `Settings — signed in as ${userName}` : 'Settings'}
        >
          <Settings size={19} className="transition-transform duration-200" />
          <span className="text-[11px] leading-tight tracking-tight">Settings</span>
        </button>
      </div>
    </nav>
  );
}
