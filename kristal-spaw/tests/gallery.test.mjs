import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { galleryItems, categories } from '../src/consts/galleryItems.ts';
import { publicImageSize } from '../src/lib/image-size.ts';
import { photoCountLabel } from '../src/lib/photo-count.ts';

test('every gallery photo exists and has a readable size', () => {
  for (const { images, category } of galleryItems) {
    assert.ok(images.length > 0);
    assert.ok(categories.includes(category));
    for (const src of images) {
      assert.ok(existsSync(join('public', src)), src);
      const { width, height } = publicImageSize(src);
      assert.ok(width > 100 && width < 10000 && height > 100 && height < 10000, `${src}: ${width}x${height}`);
    }
  }
});

test('image size is read from WebP and JPEG headers', () => {
  assert.deepEqual(publicImageSize('/images/weldingHero.webp'), { width: 2560, height: 1707 });
  assert.deepEqual(publicImageSize('/portfolio/realizacja_40/WhatsApp Image 2026-12-20 at 11.56.12.jpeg'), { width: 1600, height: 1200 });
});

test('photo count uses Polish plural forms', () => {
  assert.deepEqual([1, 2, 5, 12, 14, 22, 25].map(photoCountLabel),
    ['1 zdjęcie', '2 zdjęcia', '5 zdjęć', '12 zdjęć', '14 zdjęć', '22 zdjęcia', '25 zdjęć']);
});
