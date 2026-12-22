(function rotateFeaturedSpecies() {
  var COUNT = 6;
  var CATEGORIES = ['mammals', 'birds', 'reptiles', 'amphibians', 'marine-life', 'invertebrates'];
  var CATEGORY_TO_SLUG = {
    Mammals: 'mammals',
    Birds: 'birds',
    Reptiles: 'reptiles',
    Amphibians: 'amphibians',
    'Marine Life': 'marine-life',
    Invertebrates: 'invertebrates',
    mammals: 'mammals',
    birds: 'birds',
    reptiles: 'reptiles',
    amphibians: 'amphibians',
    'marine-life': 'marine-life',
    invertebrates: 'invertebrates'
  };
  var grid = document.getElementById('featured-species-grid');
  var poolEl = document.getElementById('featured-species-pool');
  if (!grid || !poolEl) return;

  var pool;
  try {
    pool = JSON.parse(poolEl.textContent || '[]');
  } catch (err) {
    return;
  }
  if (!Array.isArray(pool) || pool.length === 0) return;

  function utcDateKey(date) {
    var year = date.getUTCFullYear();
    var month = String(date.getUTCMonth() + 1).padStart(2, '0');
    var day = String(date.getUTCDate()).padStart(2, '0');
    return year + '-' + month + '-' + day;
  }

  function featuredCategorySlug(category) {
    return CATEGORY_TO_SLUG[category] || category;
  }

  function hashSeed(input) {
    var hash = 0x811c9dc5;
    for (var i = 0; i < input.length; i += 1) {
      hash ^= input.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    return hash >>> 0;
  }

  function compareSlug(a, b) {
    return a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0;
  }

  function pickBySeed(items, seed) {
    return items[hashSeed(seed) % items.length];
  }

  function shuffleByDate(items, dateKey) {
    var result = items.slice();
    for (var i = result.length - 1; i > 0; i -= 1) {
      var j = hashSeed(dateKey + ':order:' + i) % (i + 1);
      var current = result[i];
      result[i] = result[j];
      result[j] = current;
    }
    return result;
  }

  function selectDailyFeatured(items, date) {
    if (!items.length) return [];
    var dateKey = utcDateKey(date);
    var take = Math.min(COUNT, items.length);
    var byCategory = {};
    var i;
    for (i = 0; i < items.length; i += 1) {
      var slug = featuredCategorySlug(items[i].categorySlug || items[i].category);
      if (!byCategory[slug]) byCategory[slug] = [];
      byCategory[slug].push(items[i]);
    }
    Object.keys(byCategory).forEach(function (key) {
      byCategory[key].sort(compareSlug);
    });

    var selected = [];
    var selectedSlugs = {};
    for (i = 0; i < CATEGORIES.length; i += 1) {
      if (selected.length >= take) break;
      var group = byCategory[CATEGORIES[i]] || [];
      if (!group.length) continue;
      var pick = pickBySeed(group, dateKey + ':' + CATEGORIES[i]);
      selected.push(pick);
      selectedSlugs[pick.slug] = true;
    }

    if (selected.length < take) {
      var remaining = items.filter(function (item) {
        return !selectedSlugs[item.slug];
      }).sort(compareSlug);
      var fallbackIndex = 0;
      while (selected.length < take && remaining.length) {
        var pickIndex = hashSeed(dateKey + ':fallback:' + fallbackIndex) % remaining.length;
        var fallbackPick = remaining.splice(pickIndex, 1)[0];
        selected.push(fallbackPick);
        selectedSlugs[fallbackPick.slug] = true;
        fallbackIndex += 1;
      }
    }

    return shuffleByDate(selected, dateKey);
  }

  function fillCard(card, item) {
    var media = card.querySelector('.card-media');
    var img = card.querySelector('.card-media img');
    var badge = card.querySelector('.iucn-badge');
    var codeEl = card.querySelector('.iucn-code');
    var nameEl = badge ? badge.querySelector('span:last-child') : null;
    var meta = card.querySelectorAll('.card-meta span');
    var titleLink = card.querySelector('.card-title a');
    var latin = card.querySelector('.card-latin');
    var excerpt = card.querySelector('.card-excerpt');
    var footer = card.querySelector('.card-footer-link');

    card.setAttribute('data-featured-slug', item.slug);
    if (media) media.setAttribute('href', item.href);
    if (img) {
      img.setAttribute('src', item.photoSrc);
      img.setAttribute('alt', item.photoAlt);
    }
    if (badge) {
      badge.setAttribute(
        'style',
        'background: ' + item.iucnBg + '; color: ' + item.iucnColor + '; border: 1px solid ' + item.iucnBorder + ';'
      );
      badge.setAttribute('title', item.iucnTitle);
    }
    if (codeEl) codeEl.textContent = item.iucnCode;
    if (nameEl) nameEl.textContent = item.iucnName;
    if (meta[0]) meta[0].textContent = item.category;
    if (meta[2]) meta[2].textContent = item.region;
    if (meta[4]) meta[4].textContent = item.trend;
    if (titleLink) {
      titleLink.setAttribute('href', item.href);
      titleLink.textContent = item.name;
    }
    if (latin) latin.textContent = item.scientificName;
    if (excerpt) excerpt.textContent = item.oneLiner;
    if (footer) footer.setAttribute('href', item.href);
  }

  var selected = selectDailyFeatured(pool, new Date());
  var cards = grid.querySelectorAll('.card');
  if (cards.length !== selected.length) return;

  var alreadyCurrent = true;
  for (var n = 0; n < selected.length; n += 1) {
    if (cards[n].getAttribute('data-featured-slug') !== selected[n].slug) {
      alreadyCurrent = false;
      break;
    }
  }
  if (alreadyCurrent) return;

  for (var j = 0; j < selected.length; j += 1) {
    fillCard(cards[j], selected[j]);
  }
})();
