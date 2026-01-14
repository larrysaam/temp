import React from 'react';
import { useTheme } from 'next-themes';

const LanguageToggle: React.FC = () => {
  const { theme, setTheme } = useTheme();
  return (
    <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      {theme === 'light' ? '🌞' : '🌜'}
    </button>
  );
};

export default LanguageToggle;
