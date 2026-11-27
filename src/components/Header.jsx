import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme, toggleSound, THEMES } from '../app/store';
import { Coffee, Sun, Moon, Volume2, VolumeX } from 'lucide-react';

export const Header = () => {
  const dispatch = useDispatch();
  const { theme, soundOn, baristaName, isRunning } = useSelector((state) => state.brew);
  const colors = THEMES[theme];

  return (
    <header
      style={{
        height: '64px',
        backgroundColor: colors.card,
        borderBottom: `1px solid ${colors.border}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        position: 'sticky',
        top: 0,
        zIndex: 10,
      }}
    >
      {/* Brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            backgroundColor: colors.accent,
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Coffee size={20} />
        </div>
        <div>
          <span style={{ fontSize: '18px', fontWeight: '700', color: colors.text, display: 'block' }}>
            BrewStudio
          </span>
          <span style={{ fontSize: '11px', color: colors.muted }}>Artisan Coffee Timer</span>
        </div>
      </div>

      {/* Right Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {/* Status Indicator */}
        <span
          style={{
            fontSize: '12px',
            fontWeight: '600',
            padding: '4px 10px',
            borderRadius: '12px',
            backgroundColor: isRunning ? '#E8F5E9' : colors.surface,
            color: isRunning ? '#2E7D32' : colors.muted,
          }}
        >
          {isRunning ? '● Brewing' : 'Idle'}
        </span>

        {/* Sound Toggle */}
        <button
          onClick={() => dispatch(toggleSound())}
          title={soundOn ? 'Sound On' : 'Muted'}
          style={{
            padding: '8px',
            borderRadius: '8px',
            border: `1px solid ${colors.border}`,
            backgroundColor: colors.surface,
            color: colors.text,
            cursor: 'pointer',
          }}
        >
          {soundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>

        {/* Theme Toggle */}
        <button
          onClick={() => dispatch(toggleTheme())}
          title="Toggle Light/Dark Theme"
          style={{
            padding: '8px',
            borderRadius: '8px',
            border: `1px solid ${colors.border}`,
            backgroundColor: colors.surface,
            color: colors.text,
            cursor: 'pointer',
          }}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* User Badge */}
        <span
          style={{
            fontSize: '13px',
            fontWeight: '600',
            color: colors.text,
            backgroundColor: colors.surface,
            padding: '6px 12px',
            borderRadius: '14px',
            border: `1px solid ${colors.border}`,
          }}
        >
          {baristaName}
        </span>
      </div>
    </header>
  );
};
