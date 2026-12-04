import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampGalleryIndex,
  getAdjacentGalleryIndices,
  getGallerySlideLabel,
  stepGalleryIndex,
} from './galleryNav';

test('clampGalleryIndex clamps out-of-range and empty lengths safely', () => {
  assert.equal(clampGalleryIndex(-3, 5), 0);
  assert.equal(clampGalleryIndex(0, 5), 0);
  assert.equal(clampGalleryIndex(4, 5), 4);
  assert.equal(clampGalleryIndex(9, 5), 4);
  assert.equal(clampGalleryIndex(2, 0), 0);
});

test('stepGalleryIndex wraps forwards and backwards cleanly', () => {
  assert.equal(stepGalleryIndex(0, 1, 6), 1);
  assert.equal(stepGalleryIndex(5, 1, 6), 0);
  assert.equal(stepGalleryIndex(0, -1, 6), 5);
  assert.equal(stepGalleryIndex(2, -1, 6), 1);
  assert.equal(stepGalleryIndex(0, 1, 1), 0);
});

test('getAdjacentGalleryIndices returns deduplicated neighbor preload indices', () => {
  assert.deepEqual(getAdjacentGalleryIndices(0, 1), []);
  assert.deepEqual(getAdjacentGalleryIndices(0, 2), [1]);
  assert.deepEqual(getAdjacentGalleryIndices(0, 6), [1, 5]);
  assert.deepEqual(getAdjacentGalleryIndices(2, 6), [3, 1]);
});

test('getGallerySlideLabel distinguishes volume cover from interior manga pages', () => {
  assert.equal(getGallerySlideLabel(0, 1), '卷封面');
  assert.equal(getGallerySlideLabel(0, 6), '卷封面');
  assert.equal(getGallerySlideLabel(1, 6), '原漫画面');
  assert.equal(getGallerySlideLabel(5, 6), '原漫画面');
});
