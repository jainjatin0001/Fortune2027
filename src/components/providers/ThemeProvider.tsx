'use client';

import { usePathname } from 'next/navigation';
import { ThemeProvider as NextThemesProvider } from 'next-themes';

/** The dashboard and admin follow the user's theme; the public site is light-only. */
const THEMED_PATHS = ['/dashboard', '/admin'];

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? '';
  const themed = THEMED_PATHS.some((p) => pathname === p || pathname.startsWith(p + '/'));
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      forcedTheme={themed ? undefined : 'light'}
      disableTransitionOnChange={false}
    >
      {children}
    </NextThemesProvider>
  );
}
