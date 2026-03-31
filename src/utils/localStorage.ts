import type { RemixResult } from "../types";

const SAVED_REMIXES_KEY = "saved-remixes";

export function getSavedRemixes(): RemixResult[] {
  try {
    const raw = localStorage.getItem(SAVED_REMIXES_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as RemixResult[];
  } catch {
    return [];
  }
}

export function saveRemix(remix: RemixResult): void {
  const existing = getSavedRemixes().filter((item) => item.id !== remix.id);
  const next = [remix, ...existing];
  localStorage.setItem(SAVED_REMIXES_KEY, JSON.stringify(next));
}

export function deleteRemix(id: string): void {
  const next = getSavedRemixes().filter((item) => item.id !== id);
  localStorage.setItem(SAVED_REMIXES_KEY, JSON.stringify(next));
}
