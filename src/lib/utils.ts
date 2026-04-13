import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/** Decode numeric HTML entities (&#128187;) into real characters for use in JSX. */
export function decodeEntities(str: string): string {
  return str.replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)));
}
