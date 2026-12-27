import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Estimated reading time in minutes. Thai has no spaces between words, so
 * splitting on whitespace undercounts badly; Intl.Segmenter handles both.
 */
export function readingMinutes(text: string, wordsPerMinute = 200) {
  const segmenter = new Intl.Segmenter("th", { granularity: "word" })
  let words = 0
  for (const s of segmenter.segment(text)) if (s.isWordLike) words++
  return Math.max(1, Math.ceil(words / wordsPerMinute))
}
