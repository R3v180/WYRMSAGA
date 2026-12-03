'use client'
import { useGame } from '@/lib/store'
import { translate, type Lang } from '@/lib/i18n'

export function useT() {
  const lang = useGame((s) => s.profile.lang) as Lang
  const t = (key: string, vars?: Record<string, string | number>) => translate(lang, key, vars)
  return { t, lang }
}

export function useLang(): Lang {
  return useGame((s) => s.profile.lang) as Lang
}
