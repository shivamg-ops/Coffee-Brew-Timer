import { configureStore, createSlice } from '@reduxjs/toolkit';

// Clean Theme Palettes
export const THEMES = {
  light: {
    bg: '#F3EFE7',
    card: '#FFFFFF',
    text: '#30241D',
    muted: '#7D6A5D',
    border: '#E3D7C9',
    accent: '#B88B5E',
    surface: '#FAF8F5',
  },
  dark: {
    bg: '#1C1510',
    card: '#261C15',
    text: '#F5ECE3',
    muted: '#B8A89A',
    border: '#3F3025',
    accent: '#C99E73',
    surface: '#2D221A',
  }
};

// Helper: Format seconds to MM:SS
export const formatTime = (seconds) => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

// Helper: Web Audio API chime on complete
export const playChime = () => {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = ctx.currentTime + i * 0.12;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.2, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 1.3);
    });
  } catch (e) {}
};

// Brewing Presets exactly matching requirement
export const METHODS = [
  {
    id: 'espresso',
    name: 'Espresso',
    time: 30,
    ratio: '1:2',
    image: 'https://images.unsplash.com/photo-1579992357154-faf4bde95b3d?auto=format&fit=crop&w=700&q=80',
    desc: 'Rich 30-second concentrated shot with golden crema.'
  },
  {
    id: 'french-press',
    name: 'French Press',
    time: 240,
    ratio: '1:15',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=700&q=80',
    desc: '4-minute traditional immersion brew with full body.'
  },
  {
    id: 'aeropress',
    name: 'AeroPress',
    time: 120,
    ratio: '1:14',
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=700&q=80',
    desc: 'Smooth 2-minute steep-and-press cup with clean finish.'
  }
];

// Load saved history
const loadHistory = () => {
  try {
    const data = localStorage.getItem('coffee_history');
    return data ? JSON.parse(data) : [
      { id: 1, name: 'Espresso', time: '00:30', date: '10:30 AM' },
      { id: 2, name: 'French Press', time: '04:00', date: '08:15 AM' }
    ];
  } catch (e) {
    return [];
  }
};

const brewSlice = createSlice({
  name: 'brew',
  initialState: {
    selectedMethod: METHODS[0],
    timeLeft: 30,
    isRunning: false,
    theme: 'light',
    soundOn: true,
    baristaName: 'Shivam Gupta',
    history: loadHistory()
  },
  reducers: {
    setMethod: (state, action) => {
      const found = METHODS.find((m) => m.id === action.payload);
      if (found) {
        state.selectedMethod = found;
        state.timeLeft = found.time;
        state.isRunning = false;
      }
    },
    tick: (state) => {
      if (state.timeLeft > 0) {
        state.timeLeft -= 1;
      } else {
        state.isRunning = false;
      }
    },
    startTimer: (state) => {
      if (state.timeLeft === 0) {
        state.timeLeft = state.selectedMethod.time;
      }
      state.isRunning = true;
    },
    pauseTimer: (state) => {
      state.isRunning = false;
    },
    resetTimer: (state) => {
      state.timeLeft = state.selectedMethod.time;
      state.isRunning = false;
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    toggleSound: (state) => {
      state.soundOn = !state.soundOn;
    },
    setBaristaName: (state, action) => {
      state.baristaName = action.payload;
    },
    addHistory: (state, action) => {
      state.history.unshift({
        id: Date.now(),
        name: action.payload.name,
        time: action.payload.time,
        date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
      localStorage.setItem('coffee_history', JSON.stringify(state.history));
    },
    deleteHistoryItem: (state, action) => {
      state.history = state.history.filter((item) => item.id !== action.payload);
      localStorage.setItem('coffee_history', JSON.stringify(state.history));
    },
    clearHistory: (state) => {
      state.history = [];
      localStorage.removeItem('coffee_history');
    }
  }
});

export const {
  setMethod,
  tick,
  startTimer,
  pauseTimer,
  resetTimer,
  toggleTheme,
  toggleSound,
  setBaristaName,
  addHistory,
  deleteHistoryItem,
  clearHistory
} = brewSlice.actions;

export const store = configureStore({
  reducer: { brew: brewSlice.reducer }
});
