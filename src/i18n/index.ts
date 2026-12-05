import { en, type Copy } from './en';
import { sv } from './sv';

export type Locale = 'en' | 'sv';
export const locales: Locale[] = ['en', 'sv'];
const dict: Record<Locale, Copy> = { en, sv };

export const getCopy = (locale: Locale): Copy => dict[locale];
export const localeFromPath = (pathname: string): Locale => (pathname === '/sv' || pathname.startsWith('/sv/') ? 'sv' : 'en');

/** Path of `path` ("/", "/disclosure") in a locale: "/" -> "/sv/". */
export function pathFor(path: string, locale: Locale): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'en') return clean;
  return clean === '/' ? '/sv/' : `/sv${clean}`;
}

/** Strip the locale prefix: "/sv/disclosure" -> "/disclosure", "/sv/" -> "/". */
export function stripLocale(pathname: string): string {
  const p = pathname.replace(/^\/sv(?=\/|$)/, '') || '/';
  return p.length > 1 ? p.replace(/\/$/, '') : p;
}
