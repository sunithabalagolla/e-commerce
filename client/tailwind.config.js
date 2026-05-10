/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0F172A',
        slate: '#1E293B',
        indigo: {
          DEFAULT: '#6366F1',
          hover: '#4F46E5',
        },
        teal: '#14B8A6',
        amber: '#F59E0B',
        danger: '#EF4444',
        snow: '#F8FAFC',
        'slate-gray': '#94A3B8',
        'muted': '#64748B',
      },
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'gradient-hero': 'linear-gradient(135deg, #0F172A 0%, #1E293B 60%, #0F172A 100%)',
        'gradient-btn': 'linear-gradient(135deg, #6366F1, #4F46E5)',
      },
    },
  },
  plugins: [],
};
