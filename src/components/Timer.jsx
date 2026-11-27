import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  tick,
  addHistory,
  startTimer,
  pauseTimer,
  resetTimer,
  THEMES,
  formatTime,
  playChime
} from '../app/store';
import { Play, Pause, RotateCcw } from 'lucide-react';

export const Timer = () => {
  const dispatch = useDispatch();
  const { selectedMethod, timeLeft, isRunning, soundOn, theme } = useSelector((state) => state.brew);
  const colors = THEMES[theme];

  // 1-second countdown effect
  useEffect(() => {
    let interval = null;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        dispatch(tick());
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      if (soundOn) playChime();
      dispatch(addHistory({
        name: selectedMethod.name,
        time: formatTime(selectedMethod.time)
      }));
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timeLeft, soundOn, selectedMethod, dispatch]);

  const elapsed = selectedMethod.time - timeLeft;
  const progress = Math.min(100, Math.max(0, (elapsed / selectedMethod.time) * 100));
  const size = 230;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div
      style={{
        backgroundColor: colors.card,
        borderRadius: '20px',
        border: `1px solid ${colors.border}`,
        padding: '30px 20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px',
      }}
    >
      <h2 style={{ margin: 0, fontSize: '20px', color: colors.text }}>
        {selectedMethod.name} Timer
      </h2>

      {/* Progress Ring */}
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={colors.border} strokeWidth={strokeWidth} />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={colors.accent}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 0.5s ease' }}
          />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: '42px', fontWeight: '700', color: colors.text, fontFamily: 'monospace' }}>
            {formatTime(timeLeft)}
          </span>
          <span style={{ fontSize: '13px', color: colors.muted }}>
            Ratio {selectedMethod.ratio}
          </span>
        </div>
      </div>

      {/* Control Buttons */}
      <div style={{ display: 'flex', gap: '12px' }}>
        {!isRunning ? (
          <button
            onClick={() => dispatch(startTimer())}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: colors.accent,
              color: '#FFFFFF',
              border: 'none',
              padding: '10px 24px',
              borderRadius: '12px',
              fontSize: '15px',
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            <Play size={18} /> Start
          </button>
        ) : (
          <button
            onClick={() => dispatch(pauseTimer())}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: colors.surface,
              color: colors.text,
              border: `1px solid ${colors.border}`,
              padding: '10px 24px',
              borderRadius: '12px',
              fontSize: '15px',
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            <Pause size={18} /> Pause
          </button>
        )}

        <button
          onClick={() => dispatch(resetTimer())}
          title="Reset Timer"
          style={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: colors.surface,
            color: colors.text,
            border: `1px solid ${colors.border}`,
            padding: '10px 14px',
            borderRadius: '12px',
            cursor: 'pointer',
          }}
        >
          <RotateCcw size={18} />
        </button>
      </div>
    </div>
  );
};
