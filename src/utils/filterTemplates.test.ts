import test from 'node:test';
import assert from 'node:assert/strict';
import { CATEGORIES, TEMPLATES } from '../data/catalog';
import {
  DEFAULT_FILTER_STATE,
  countTemplatesByWebsiteType,
  filterTemplates,
  hasActiveFilters,
  normalizeVietnameseText,
} from './filterTemplates';
import { validateConsultationForm } from './inquiryValidation';
import {
  buildDemoFramePath,
  buildDemoPath,
  buildDetailPath,
  parseRoute,
} from './router';

test('Vietnamese text normalization handles diacritics and đ accurately', () => {
  assert.equal(normalizeVietnameseText('Nhà Hàng & Đồ Uống'), 'nha hang & do uong');
  assert.equal(normalizeVietnameseText('Đặt lịch Bất Động Sản'), 'dat lich bat dong san');
});

test('filterTemplates supports search, category, website type, and combined filtering', () => {
  assert.equal(filterTemplates(TEMPLATES, CATEGORIES, DEFAULT_FILTER_STATE).length, 45);
  assert.equal(hasActiveFilters(DEFAULT_FILTER_STATE), false);

  const byCategory = filterTemplates(TEMPLATES, CATEGORIES, {
    ...DEFAULT_FILTER_STATE,
    categoryId: 'restaurant-coffee',
  });
  assert.equal(byCategory.length, 3);
  assert.deepEqual(
    byCategory.map((t) => t.slug),
    ['restaurant', 'coffee-shop', 'bakery']
  );

  const byVietnameseSearch = filterTemplates(TEMPLATES, CATEGORIES, {
    ...DEFAULT_FILTER_STATE,
    searchQuery: 'nha khoa',
  });
  assert.equal(byVietnameseSearch.length, 1);
  assert.equal(byVietnameseSearch[0].slug, 'dental-clinic');

  const byEnglishSearch = filterTemplates(TEMPLATES, CATEGORIES, {
    ...DEFAULT_FILTER_STATE,
    searchQuery: 'Developer Portfolio',
  });
  assert.equal(byEnglishSearch.length, 1);
  assert.equal(byEnglishSearch[0].slug, 'developer-portfolio');

  const byType = filterTemplates(TEMPLATES, CATEGORIES, {
    ...DEFAULT_FILTER_STATE,
    websiteType: 'Thương mại điện tử',
  });
  assert.ok(byType.length >= 10);
  assert.ok(byType.every((t) => t.websiteType === 'Thương mại điện tử'));

  const noResults = filterTemplates(TEMPLATES, CATEGORIES, {
    ...DEFAULT_FILTER_STATE,
    searchQuery: 'khongtontaixyz123',
  });
  assert.equal(noResults.length, 0);

  const typeCounts = countTemplatesByWebsiteType(TEMPLATES);
  const totalCounted = Object.values(typeCounts).reduce((a, b) => a + b, 0);
  assert.equal(totalCounted, 45);
});

test('route parser correctly resolves gallery, detail, demo, and demo-frame paths', () => {
  assert.deepEqual(parseRoute('/'), { view: 'gallery' });
  assert.deepEqual(parseRoute('/unknown/path'), { view: 'gallery' });
  assert.deepEqual(parseRoute(buildDetailPath('restaurant')), {
    view: 'detail',
    slug: 'restaurant',
  });
  assert.deepEqual(parseRoute(buildDemoPath('coffee-shop')), {
    view: 'demo',
    slug: 'coffee-shop',
  });
  assert.deepEqual(parseRoute(buildDemoFramePath('law-firm')), {
    view: 'demo-frame',
    slug: 'law-firm',
  });

  // Subpath GitHub Pages deployment (e.g. https://user.github.io/anubis-web-studio/)
  const ghBase = '/anubis-web-studio/';
  assert.equal(buildDetailPath('bakery', ghBase), '/anubis-web-studio/templates/bakery');
  assert.equal(buildDemoFramePath('restaurant', ghBase), '/anubis-web-studio/demo-frame/restaurant');
  assert.deepEqual(parseRoute('/anubis-web-studio/', ghBase), { view: 'gallery' });
  assert.deepEqual(parseRoute('/anubis-web-studio/templates/bakery', ghBase), {
    view: 'detail',
    slug: 'bakery',
  });
  assert.deepEqual(parseRoute('/anubis-web-studio/demo-frame/restaurant', ghBase), {
    view: 'demo-frame',
    slug: 'restaurant',
  });
});

test('consultation form validation rejects empty/invalid inputs and accepts valid data', () => {
  const invalidResult = validateConsultationForm({
    fullName: '',
    email: 'invalid-email',
    phone: '123',
    companyName: '',
    templateSlug: '',
    packageScope: '',
    notes: '',
  });
  assert.equal(invalidResult.isValid, false);
  assert.ok(invalidResult.errors.fullName);
  assert.ok(invalidResult.errors.email);
  assert.ok(invalidResult.errors.phone);
  assert.ok(invalidResult.errors.packageScope);

  const validResult = validateConsultationForm({
    fullName: 'Nguyễn Minh Hoàng',
    email: 'hoang@congty.vn',
    phone: '0908 123 456',
    companyName: 'Hoàng Gia Studio',
    templateSlug: 'restaurant',
    packageScope: 'Tùy biến từ mẫu có sẵn',
    notes: 'Cần triển khai trong 2 tuần',
  });
  assert.equal(validResult.isValid, true);
  assert.deepEqual(validResult.errors, {});
});
