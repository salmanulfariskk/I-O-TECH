'use client'

import { useAppSelector } from '@/lib/redux/hooks'
import { getTranslations, type Locale } from '@/lib/i18n/config'

export function useTranslation() {
  const language = useAppSelector((state) => state.language.currentLanguage)
  const translations = getTranslations(language as Locale)
  const isRTL = language === 'ar'

  return {
    t: translations,
    language,
    isRTL,
  }
}

