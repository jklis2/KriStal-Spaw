import { beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';

process.env.NEXT_PUBLIC_GA_ID = 'G-TEST';
const { clearTrackingCookies, getConsent, setConsent, allowMap, areSettingsOpen, isMapAllowed, openConsentSettings, subscribeToConsent } = await import('../src/lib/consent.ts');

let store, writes, reloads, handlers;

beforeEach(() => {
  store = new Map();
  writes = [];
  reloads = 0;
  handlers = new Map();
  globalThis.localStorage = {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => store.set(key, value),
    removeItem: (key) => store.delete(key),
  };
  globalThis.location = { hostname: 'www.kristal-spaw.pl', reload: () => { reloads += 1; } };
  globalThis.document = {
    get cookie() { return '_ga=1; _ga_ABC=2; _gid=3; _clck=4; _clsk=5; session=6; _gallery=7'; },
    set cookie(value) { writes.push(value); },
  };
  Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { sendBeacon: () => 'sent' } });
  globalThis.XMLHttpRequest = class { send() { return 'sent'; } };
  globalThis.window = {
    addEventListener: (type, handler) => handlers.set(type, handler),
    removeEventListener: (type) => handlers.delete(type),
  };
});

test('no decision and unknown stored values do not count as consent', () => {
  assert.equal(getConsent(), null);
  store.set('cookie-consent', 'yes');
  assert.equal(getConsent(), null);
});

test('accepting is remembered and touches neither cookies nor the page', () => {
  setConsent('accepted');
  assert.equal(store.get('cookie-consent'), 'accepted');
  assert.equal(getConsent(), 'accepted');
  assert.deepEqual([writes.length, reloads], [0, 0]);
});

test('rejecting before anything loaded does not reload the page', () => {
  setConsent('rejected');
  assert.equal(getConsent(), 'rejected');
  assert.equal(reloads, 0);
});

test('withdrawing switches both tools off, clears cookies and reloads', () => {
  const calls = [];
  window.gtag = () => {};
  window.clarity = (...args) => calls.push(args);
  setConsent('rejected');
  assert.equal(window['ga-disable-G-TEST'], true);
  assert.deepEqual(calls, [['stop']]);
  assert.notEqual(navigator.sendBeacon(), 'sent');
  assert.notEqual(new XMLHttpRequest().send(), 'sent');
  assert.ok(writes.length > 0);
  assert.equal(reloads, 1);
});

test('only analytics cookies are expired, on the host and its parent domains', () => {
  clearTrackingCookies();
  assert.deepEqual([...new Set(writes.map((write) => write.split('=')[0]))], ['_ga', '_ga_ABC', '_gid', '_clck', '_clsk']);
  assert.ok(writes.every((write) => write.includes('expires=Thu, 01 Jan 1970')));
  assert.ok(writes.some((write) => write.startsWith('_ga=;') && write.endsWith('domain=kristal-spaw.pl')));
});

test('a withdrawal in another tab stops this one', () => {
  let notified = 0;
  const unsubscribe = subscribeToConsent(() => { notified += 1; });
  window.gtag = () => {};
  store.set('cookie-consent', 'rejected');
  handlers.get('storage')({ key: 'theme' });
  assert.deepEqual([notified, reloads], [0, 0]);
  handlers.get('storage')({ key: 'cookie-consent' });
  assert.deepEqual([notified, reloads], [1, 1]);
  unsubscribe();
  assert.equal(handlers.size, 0);
});

test('settings can be reopened and close with a decision', () => {
  openConsentSettings();
  assert.equal(areSettingsOpen(), true);
  setConsent('accepted');
  assert.equal(areSettingsOpen(), false);
});

test('the map needs consent, which can be given for the map alone', () => {
  setConsent('rejected');
  assert.equal(isMapAllowed(), false);
  allowMap();
  assert.equal(isMapAllowed(), true);
  assert.equal(getConsent(), 'rejected');
});

test('rejecting withdraws the permission for the map, accepting covers it', () => {
  allowMap();
  setConsent('rejected');
  assert.equal(isMapAllowed(), false);
  setConsent('accepted');
  assert.equal(isMapAllowed(), true);
  setConsent('rejected');
  assert.equal(isMapAllowed(), false);
});

test('blocked storage keeps the decision for the current page', () => {
  globalThis.localStorage = {
    getItem() { throw new Error('blocked'); },
    setItem() { throw new Error('blocked'); },
  };
  setConsent('rejected');
  assert.equal(getConsent(), 'rejected');
});
