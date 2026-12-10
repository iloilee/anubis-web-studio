import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CATEGORIES,
  TEMPLATES,
  getAdjacentTemplates,
  getCategoryById,
  getRelatedTemplates,
  getTemplateBySlug,
  getTemplatesByCategory,
} from './catalog';

test('catalog contains exactly 15 categories and 45 templates (3 per category)', () => {
  assert.equal(CATEGORIES.length, 15);
  assert.equal(TEMPLATES.length, 45);

  for (const cat of CATEGORIES) {
    const items = getTemplatesByCategory(cat.id);
    assert.equal(
      items.length,
      3,
      `Category ${cat.number}. ${cat.name} should have exactly 3 templates`
    );
    assert.equal(cat.templateCount, 3);
  }
});

test('all 45 templates have unique identifiers, slugs, routes, and brand names', () => {
  const ids = new Set(TEMPLATES.map((t) => t.id));
  const slugs = new Set(TEMPLATES.map((t) => t.slug));
  const routes = new Set(TEMPLATES.map((t) => t.demoRoute));
  const brands = new Set(TEMPLATES.map((t) => t.demoConfig.brandName));

  assert.equal(ids.size, 45);
  assert.equal(slugs.size, 45);
  assert.equal(routes.size, 45);
  assert.equal(brands.size, 45);

  for (const tpl of TEMPLATES) {
    assert.equal(tpl.demoRoute, `/demo/${tpl.slug}`);
    assert.ok(getCategoryById(tpl.category), `Missing category for ${tpl.slug}`);
    assert.equal(getTemplateBySlug(tpl.slug)?.id, tpl.id);
    assert.equal(getRelatedTemplates(tpl).length, 2);
  }
});

test('all 45 templates have rich, real non-Lorem-Ipsum content and genuine layout diversity', () => {
  const heroArchetypes = new Set<string>();
  const interactiveModules = new Set<string>();
  const fontStyles = new Set<string>();
  let darkCount = 0;
  let lightCount = 0;

  for (const tpl of TEMPLATES) {
    const fullText = JSON.stringify(tpl).toLowerCase();
    assert.equal(fullText.includes('lorem ipsum'), false, `Lorem ipsum found in ${tpl.slug}`);
    assert.ok(tpl.description.length > 40, `Description too short for ${tpl.slug}`);
    assert.ok(tpl.features.length >= 4, `Need at least 4 features for ${tpl.slug}`);
    assert.ok(tpl.pages.length >= 5, `Need at least 5 pages for ${tpl.slug}`);
    assert.ok(tpl.demoConfig.items.length >= 3, `Need at least 3 demo items for ${tpl.slug}`);
    assert.ok(tpl.demoConfig.metrics.length === 4, `Need 4 metrics for ${tpl.slug}`);
    assert.ok(tpl.demoConfig.testimonials.length >= 1, `Need testimonial for ${tpl.slug}`);

    heroArchetypes.add(tpl.demoConfig.heroArchetype);
    interactiveModules.add(tpl.demoConfig.interactiveModule);
    fontStyles.add(tpl.demoConfig.theme.fontStyle);
    if (tpl.demoConfig.theme.isDark) darkCount += 1;
    else lightCount += 1;
  }

  assert.equal(heroArchetypes.size, 8, 'All 8 hero archetypes should be used');
  assert.equal(interactiveModules.size, 9, 'All 9 interactive modules should be used');
  assert.equal(fontStyles.size, 4, 'All 4 typography styles should be used');
  assert.ok(darkCount >= 8, 'Should include a strong variety of dark-themed templates');
  assert.ok(lightCount >= 25, 'Should include a strong variety of light-themed templates');
});

test('adjacent template lookup wraps smoothly across boundaries', () => {
  const firstAdj = getAdjacentTemplates(TEMPLATES[0].slug);
  assert.equal(firstAdj.index, 0);
  assert.equal(firstAdj.prev.slug, TEMPLATES[44].slug);
  assert.equal(firstAdj.next.slug, TEMPLATES[1].slug);

  const lastAdj = getAdjacentTemplates(TEMPLATES[44].slug);
  assert.equal(lastAdj.index, 44);
  assert.equal(lastAdj.prev.slug, TEMPLATES[43].slug);
  assert.equal(lastAdj.next.slug, TEMPLATES[0].slug);
});
