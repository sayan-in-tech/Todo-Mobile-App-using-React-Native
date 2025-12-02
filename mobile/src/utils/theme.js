export const colors = {
  // Primary indigo/blue palette
  primary: '#4F46E5', // indigo-600
  primaryLight: '#6366F1', // indigo-500
  primaryDark: '#4338CA', // indigo-700

  // Accent for success / highlights
  accent: '#10B981', // emerald-500

  // Neutrals
  background: '#F3F4F6', // gray-100
  surface: '#FFFFFF',
  surfaceAlt: '#F9FAFB', // gray-50
  border: '#E5E7EB', // gray-200

  // Text
  textPrimary: '#111827', // gray-900
  textSecondary: '#6B7280', // gray-500
  textMuted: '#9CA3AF', // gray-400

  // Status
  success: '#10B981',
  danger: '#EF4444', // red-500
  dangerBackground: '#FEF2F2', // red-50
  dangerBorder: '#FCA5A5', // red-300
  dangerText: '#B91C1C', // red-700
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
};

export const radius = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 20,
  full: 999,
};

export const shadow = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  sheet: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 8,
  },
};

export const theme = {
  colors,
  spacing,
  radius,
  shadow,
};


