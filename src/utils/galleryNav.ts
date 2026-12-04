/**
 * Pure navigation helpers for the detail-page manga gallery viewer & lightbox.
 */

export function clampGalleryIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return Math.min(Math.max(Math.trunc(index), 0), length - 1);
}

export function stepGalleryIndex(current: number, delta: number, length: number): number {
  if (length <= 1) return 0;
  const safe = clampGalleryIndex(current, length);
  return ((safe + delta) % length + length) % length;
}

/**
 * Returns the adjacent image indices (next, prev) to warm up in browser cache
 * so switching manga pages feels instantaneous even over remote connections.
 */
export function getAdjacentGalleryIndices(current: number, length: number): number[] {
  if (length <= 1) return [];
  const next = stepGalleryIndex(current, 1, length);
  const prev = stepGalleryIndex(current, -1, length);
  return next === prev ? [next] : [next, prev];
}

export function getGallerySlideLabel(index: number, total: number): string {
  if (total <= 1 || index === 0) {
    return '卷封面';
  }
  return '原漫画面';
}
