import type { NewsItem } from "../data/types";

export function parseLocalDate(isoDate: string) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, (month || 1) - 1, day || 1);
}

export function highlightEnds(item: NewsItem) {
  const end = parseLocalDate(item.publishedAt);
  end.setDate(end.getDate() + item.highlightDays);
  return end;
}

export function isPublished(item: NewsItem, now = new Date()) {
  return now >= parseLocalDate(item.publishedAt);
}

export function isHighlighted(item: NewsItem, now = new Date()) {
  return isPublished(item, now) && now < highlightEnds(item);
}

export function visibleNews(items: NewsItem[], now = new Date()) {
  return items.filter((item) => isPublished(item, now));
}
