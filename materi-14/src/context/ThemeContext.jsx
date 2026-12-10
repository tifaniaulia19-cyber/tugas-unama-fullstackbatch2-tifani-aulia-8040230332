import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

const ThemeContext = createContext(null);

/**
 * Provider tema terang/gelap. Nilai tema dipasang pada <html data-tema>
 * agar seluruh halaman mengikuti, dan juga dibagikan lewat context.
 */
export function ThemeProvider({ children }) {
  const [tema, setTema] = useState('terang');

  useEffect(() => {
    document.documentElement.dataset.tema = tema;
  }, [tema]);

  const toggleTema = useCallback(() => {
    setTema((nilai) => (nilai === 'gelap' ? 'terang' : 'gelap'));
  }, []);

  const value = useMemo(
    () => ({
      tema,
      gelap: tema === 'gelap',
      toggleTema,
    }),
    [tema, toggleTema]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useTheme harus dipakai di dalam ThemeProvider.');
  }

  return context;
}
