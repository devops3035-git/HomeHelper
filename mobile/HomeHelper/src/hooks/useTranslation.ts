import { useCallback } from 'react';
import { useSelector } from 'react-redux';

import { selectLanguage } from '../features/settings/settingsSlice';
import { translate, TranslationKey } from '../i18n';

/** const {t, language} = useTranslation(); t('dashboard.remaining') */
export function useTranslation() {
  const language = useSelector(selectLanguage);
  const t = useCallback(
    (key: TranslationKey, params: Record<string, string | number> = {}) =>
      translate(key, language, params),
    [language],
  );
  return { t, language };
}

export default useTranslation;