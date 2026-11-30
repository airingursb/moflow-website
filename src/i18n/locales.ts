// Locale registry for the marketing pages.
//
// zh-Hans keeps the site root ("/") so existing links and the store listings
// that point at moflow.ursb.me keep working. Every other locale lives under a
// lowercase prefix. x-default points at English.

export const LOCALES = ["zh-Hans", "zh-Hant", "en", "ja", "ko"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "zh-Hans";
export const X_DEFAULT_LOCALE: Locale = "en";

const APP_ID = "6737146258";

export interface LocaleInfo {
  /** URL prefix without slashes; "" for the root locale. */
  prefix: string;
  /** Value for <html lang> and hreflang. */
  htmlLang: string;
  /** og:locale */
  ogLocale: string;
  /** Name shown in the language switcher (always in its own language). */
  label: string;
  /** App Store storefront used for the download links. */
  storefront: string;
}

export const LOCALE_INFO: Record<Locale, LocaleInfo> = {
  "zh-Hans": { prefix: "", htmlLang: "zh-Hans", ogLocale: "zh_CN", label: "简体中文", storefront: "cn" },
  "zh-Hant": { prefix: "zh-hant", htmlLang: "zh-Hant", ogLocale: "zh_TW", label: "繁體中文", storefront: "tw" },
  en: { prefix: "en", htmlLang: "en", ogLocale: "en_US", label: "English", storefront: "us" },
  ja: { prefix: "ja", htmlLang: "ja", ogLocale: "ja_JP", label: "日本語", storefront: "jp" },
  ko: { prefix: "ko", htmlLang: "ko", ogLocale: "ko_KR", label: "한국어", storefront: "kr" },
};

/** Path of a locale's homepage, e.g. "/" or "/en" (the site uses trailingSlash: "never"). */
export function homePath(locale: Locale): string {
  const { prefix } = LOCALE_INFO[locale];
  return prefix ? `/${prefix}` : "/";
}

export function appStoreUrl(locale: Locale): string {
  return `https://apps.apple.com/${LOCALE_INFO[locale].storefront}/app/id${APP_ID}`;
}

/** Legal pages exist only in Simplified Chinese; every locale links to them. */
export const LEGAL_LOCALE: Locale = "zh-Hans";
