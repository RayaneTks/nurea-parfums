"use client";

import type { ReactNode } from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  return (
    <NextThemesProvider
      attribute="class"
      /*
       * Clair à la première visite, quel que soit le réglage du téléphone (gérant, 30/11/2026). Le choix
       * fait au bouton est gardé (localStorage). Le HTML part déjà en `.light` (`app/layout.tsx`) : pas de flash sombre.
       */
      defaultTheme="light"
      enableSystem={false}
      /*
       * Sans animation au changement de thème. Chaque carte anime sa couleur (160 ms, charte) : au
       * basculement, c'était plus de cent transitions simultanées, que les téléphones rendaient par
       * à-coups pendant plus d'une seconde (vidéos du 28/09/2026). Le survol garde son animation.
       */
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
};

