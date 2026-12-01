import { Cormorant_Garamond, Inter, JetBrains_Mono, Lora } from 'next/font/google';

/**
 * Self-hosted fonts (next/font). Each exposes a CSS variable that globals.css maps:
 * - Cormorant Garamond + Lora: the public site (Classical design, --font-heading / --font-body)
 * - Inter + JetBrains Mono: dashboard and admin (--font-primary / --font-mono)
 */
export const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-cormorant',
});

export const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-lora',
});

export const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-jetbrains',
});

export const fontVariables = [cormorant.variable, lora.variable, inter.variable, jetbrainsMono.variable].join(' ');
