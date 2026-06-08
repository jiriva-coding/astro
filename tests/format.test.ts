import { describe, it, expect } from 'vitest';
import { formatDate, timeAgo, slugify, truncate, readingTime } from '../src/utils/format';

describe('formatDate', () => {
  it('formats a date as "Month Day, Year"', () => {
    const result = formatDate(new Date('2025-01-15T00:00:00Z'));
    expect(result).toContain('January');
    expect(result).toContain('15');
    expect(result).toContain('2025');
  });

  it('handles a different month', () => {
    const result = formatDate(new Date('2024-12-25T00:00:00Z'));
    expect(result).toContain('December');
    expect(result).toContain('25');
    expect(result).toContain('2024');
  });
});

describe('timeAgo', () => {
  const now = new Date('2025-06-01T12:00:00Z');

  it('returns "just now" for < 60 seconds', () => {
    const date = new Date(now.getTime() - 30 * 1000);
    expect(timeAgo(date, now)).toBe('just now');
  });

  it('returns minutes', () => {
    const date = new Date(now.getTime() - 5 * 60 * 1000);
    expect(timeAgo(date, now)).toBe('5 minutes ago');
  });

  it('returns singular minute', () => {
    const date = new Date(now.getTime() - 1 * 60 * 1000);
    expect(timeAgo(date, now)).toBe('1 minute ago');
  });

  it('returns hours', () => {
    const date = new Date(now.getTime() - 3 * 60 * 60 * 1000);
    expect(timeAgo(date, now)).toBe('3 hours ago');
  });

  it('returns singular hour', () => {
    const date = new Date(now.getTime() - 1 * 60 * 60 * 1000);
    expect(timeAgo(date, now)).toBe('1 hour ago');
  });

  it('returns days', () => {
    const date = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    expect(timeAgo(date, now)).toBe('7 days ago');
  });

  it('returns singular day', () => {
    const date = new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000);
    expect(timeAgo(date, now)).toBe('1 day ago');
  });

  it('returns singular month', () => {
    const date = new Date(now.getTime() - 31 * 24 * 60 * 60 * 1000);
    expect(timeAgo(date, now)).toBe('1 month ago');
  });

  it('returns months', () => {
    const date = new Date(now.getTime() - 60 * 24 * 60 * 60 * 1000);
    expect(timeAgo(date, now)).toBe('2 months ago');
  });

  it('returns years', () => {
    const date = new Date(now.getTime() - 400 * 24 * 60 * 60 * 1000);
    expect(timeAgo(date, now)).toBe('1 year ago');
  });

  it('returns plural years', () => {
    const date = new Date(now.getTime() - 800 * 24 * 60 * 60 * 1000);
    expect(timeAgo(date, now)).toBe('2 years ago');
  });

  it('returns "in the future" for future dates', () => {
    const date = new Date(now.getTime() + 60 * 1000);
    expect(timeAgo(date, now)).toBe('in the future');
  });
});

describe('slugify', () => {
  it('lowercases and hyphenates', () => {
    expect(slugify('Hello World')).toBe('hello-world');
  });

  it('strips special characters', () => {
    expect(slugify('Hello, World!')).toBe('hello-world');
  });

  it('collapses multiple spaces and hyphens', () => {
    expect(slugify('foo   bar--baz')).toBe('foo-bar-baz');
  });

  it('trims leading/trailing hyphens', () => {
    expect(slugify('  --hello--  ')).toBe('hello');
  });

  it('handles empty string', () => {
    expect(slugify('')).toBe('');
  });

  it('replaces underscores with hyphens', () => {
    expect(slugify('hello_world')).toBe('hello-world');
  });
});

describe('truncate', () => {
  it('returns the original string when shorter than maxLength', () => {
    expect(truncate('hello', 10)).toBe('hello');
  });

  it('returns the original string when equal to maxLength', () => {
    expect(truncate('hello', 5)).toBe('hello');
  });

  it('truncates and adds ellipsis', () => {
    expect(truncate('hello world', 5)).toBe('hello…');
  });

  it('returns just ellipsis for maxLength 0', () => {
    expect(truncate('hello', 0)).toBe('…');
  });

  it('throws for negative maxLength', () => {
    expect(() => truncate('hello', -1)).toThrow(RangeError);
  });

  it('trims trailing whitespace before ellipsis', () => {
    expect(truncate('hello world foo', 6)).toBe('hello…');
  });
});

describe('readingTime', () => {
  it('returns 1 minute for short text', () => {
    expect(readingTime('Hello world')).toBe(1);
  });

  it('calculates correctly for longer text', () => {
    const text = Array(400).fill('word').join(' ');
    expect(readingTime(text)).toBe(2);
  });

  it('returns 1 for empty text', () => {
    expect(readingTime('')).toBe(1);
  });

  it('respects custom wordsPerMinute', () => {
    const text = Array(100).fill('word').join(' ');
    expect(readingTime(text, 100)).toBe(1);
    expect(readingTime(text, 50)).toBe(2);
  });
});
