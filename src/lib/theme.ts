export type ThemePreference = 'light' | 'dark' | 'system'

export function normalizeTheme(value: string | null): ThemePreference {
  return value === 'dark' || value === 'system' ? value : 'light'
}

export function resolveTheme(preference: ThemePreference, systemDark: boolean): 'light' | 'dark' {
  return preference === 'dark' || (preference === 'system' && systemDark) ? 'dark' : 'light'
}
