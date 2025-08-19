'use client';
import { createContext, useContext, useState, ReactNode, Dispatch, SetStateAction } from "react";
import dynamic from "next/dynamic";

// Types (you can also import these from types.ts if you created that file)
export type Movie = {
  imdbID: string;
  [key: string]: any;
};

export type ThemeContextType = {
  isDarkTheme: boolean;
  setIsDarkTheme: Dispatch<SetStateAction<boolean>>;
};

export type FavContextType = {
  favs: Movie[];
  addToFavs: (movie: Movie) => void;
};

// Create contexts
const ThemeContext = createContext<ThemeContextType | null>(null);
const FavContext = createContext<FavContextType | null>(null);

// Dynamic import for Radix Theme
const ThemeProvider = dynamic(
  () => import("@radix-ui/themes").then((mod) => mod.Theme),
  { ssr: false }
);

// Custom hooks for safe context access
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a Providers component');
  }
  return context;
};

export const useFavorites = () => {
  const context = useContext(FavContext);
  if (!context) {
    throw new Error('useFavorites must be used within a Providers component');
  }
  return context;
};

// Main Providers component
export function Providers({ children }: { children: ReactNode }) {
  const [isDarkTheme, setIsDarkTheme] = useState(true);
  const [favs, setFavs] = useState<Movie[]>([]);

  const addToFavs = (movie: Movie) => {
    setFavs((prev) => {
      if (prev.find((item) => item.imdbID === movie.imdbID)) return prev;
      return [...prev, movie];
    });
  };

  return (
    <ThemeProvider appearance={isDarkTheme ? "dark" : "light"}>
      <ThemeContext.Provider value={{ isDarkTheme, setIsDarkTheme }}>
        <FavContext.Provider value={{ favs, addToFavs }}>
          {children}
        </FavContext.Provider>
      </ThemeContext.Provider>
    </ThemeProvider>
  );
}