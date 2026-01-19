/**
 * i18n module exports
 */

import i18n, {
  changeLanguage,
  getCurrentLanguage,
  SUPPORTED_LANGUAGES,
} from './i18n.config';
import type { SupportedLanguage } from './i18n.config';

export {
  i18n as default,
  changeLanguage,
  getCurrentLanguage,
  SUPPORTED_LANGUAGES,
};
export type { SupportedLanguage };
