// src/theme/index.ts
import { DefaultTheme } from 'styled-components';

export const lightTheme: DefaultTheme = {
  background: '#ffffff',
  text: '#213547',
  muted: '#6b7280',
  cardBackground: '#ffffff',
  buttonBackground: '#f9f9f9',
  buttonText: '#213547',
  borderColor: '#e5e7eb',
  greenText: '#22c55e', // For performance returns
};

export const darkTheme: DefaultTheme = {
  background: '#1a1a1a',
  text: 'rgba(255, 255, 255, 0.87)',
  muted: '#a0a0a0',
  cardBackground: '#2a2a2a',
  buttonBackground: '#1a1a1a',
  buttonText: 'rgba(255, 255, 255, 0.87)',
  borderColor: '#444',
  greenText: '#22c55e', // Consistent green for performance returns
};

// Optional: Export the theme type for consistency
export type ThemeType = typeof lightTheme;