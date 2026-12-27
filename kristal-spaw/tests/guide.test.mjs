import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { guideArticles } from '../src/consts/guideArticles.ts';
import { isCurrentSection } from '../src/consts/navigation.ts';

test('every article has a unique, clean address and complete data', () => {
  for (const key of ['slug', 'title', 'description']) {
    assert.equal(new Set(guideArticles.map((article) => article[key])).size, guideArticles.length, key);
  }
  for (const { slug, title, description, image, imageAlt, sections } of guideArticles) {
    assert.match(slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(title && description && imageAlt && sections.length > 0, slug);
    assert.ok(existsSync(join('public', image)), image);
  }
});

test('placeholder text is never published', () => {
  for (const { slug, published, sections } of guideArticles) {
    if (published) assert.doesNotMatch(JSON.stringify(sections), /lorem ipsum/i, slug);
  }
});

test('a section stays current on the pages below it', () => {
  assert.equal(isCurrentSection('/poradnik', '/poradnik'), true);
  assert.equal(isCurrentSection('/poradnik/jak-wybrac-ogrodzenie-do-domu', '/poradnik'), true);
  assert.equal(isCurrentSection('/poradnik-inny', '/poradnik'), false);
  assert.equal(isCurrentSection('/oferta', '/'), false);
  assert.equal(isCurrentSection('/', '/'), true);
});
