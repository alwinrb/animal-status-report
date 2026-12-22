(function rotateFeaturedSpecies() {
  var COUNT = 6;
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

  function utcDayIndex(date) {
    return Math.floor(
      Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) / 86400000
    );
  }

  function selectDailyFeatured(items, date) {
    var sorted = items.slice().sort(function (a, b) {
      return a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0;
    });
    var poolSize = sorted.length;
    var take = Math.min(COUNT, poolSize);
    var start = (utcDayIndex(date) * take) % poolSize;
    var selected = [];
    for (var i = 0; i < take; i += 1) {
      selected.push(sorted[(start + i) % poolSize]);
    }
    return selected;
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
  for (var i = 0; i < selected.length; i += 1) {
    if (cards[i].getAttribute('data-featured-slug') !== selected[i].slug) {
      alreadyCurrent = false;
      break;
    }
  }
  if (alreadyCurrent) return;

  for (var j = 0; j < selected.length; j += 1) {
    fillCard(cards[j], selected[j]);
  }
})();
