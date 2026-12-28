type SearchMode = 'landing' | 'category';
type SortMode = 'az' | 'threatened' | 'updated';

interface SearchItem {
  slug: string;
  name: string;
  scientific: string;
  summary: string;
  category: string;
  categoryLabel: string;
  region: string;
  regions: string[];
  iucnCode: string;
  iucnName: string;
  iucnBg: string;
  iucnColor: string;
  iucnBorder: string;
  severity: number;
  trend: string;
  trendLabel: string;
  lastUpdated: string;
  href: string;
  image: string;
  alt: string;
  searchText: string;
}

interface SearchConfig {
  mode: SearchMode;
  lang: string;
  showingSpecies: string;
  readSpeciesProfile: string;
  iucnRedList: string;
  currentCategory: string;
  encyclopediaHref: string;
  categoryHrefs: Record<string, string>;
}

function fold(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '');
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function readJson<T>(id: string, fallback: T): T {
  const el = document.getElementById(id);
  if (!el?.textContent) return fallback;
  try {
    return JSON.parse(el.textContent) as T;
  } catch {
    return fallback;
  }
}

function cardHtml(item: SearchItem, config: SearchConfig): string {
  const href = escapeHtml(item.href);
  const name = escapeHtml(item.name);
  return `
    <article class="card">
      <a href="${href}" class="card-media" tabindex="-1">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.alt)}" loading="lazy" />
        <div class="card-badge-overlay">
          <span
            class="iucn-badge"
            style="background: ${escapeHtml(item.iucnBg)}; color: ${escapeHtml(item.iucnColor)}; border: 1px solid ${escapeHtml(item.iucnBorder)};"
            title="${escapeHtml(config.iucnRedList)}: ${escapeHtml(item.iucnName)} (${escapeHtml(item.iucnCode)})"
          >
            <span class="iucn-code">${escapeHtml(item.iucnCode)}</span>
            <span>${escapeHtml(item.iucnName)}</span>
          </span>
        </div>
      </a>
      <div class="card-body">
        <div class="card-meta">
          <span>${escapeHtml(item.categoryLabel)}</span>
          <span>&middot;</span>
          <span>${escapeHtml(item.region)}</span>
          <span>&middot;</span>
          <span>${escapeHtml(item.trendLabel)}</span>
        </div>
        <h3 class="card-title"><a href="${href}">${name}</a></h3>
        <p class="card-latin">${escapeHtml(item.scientific)}</p>
        <p class="card-excerpt">${escapeHtml(item.summary)}</p>
        <a href="${href}" class="card-footer-link">
          ${escapeHtml(config.readSpeciesProfile)} <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </article>
  `;
}

function sortItems(items: SearchItem[], sort: SortMode, lang: string): SearchItem[] {
  const sorted = [...items];
  if (sort === 'threatened') {
    sorted.sort((a, b) => a.severity - b.severity || a.name.localeCompare(b.name, lang));
    return sorted;
  }
  if (sort === 'updated') {
    sorted.sort((a, b) => b.lastUpdated.localeCompare(a.lastUpdated) || a.name.localeCompare(b.name, lang));
    return sorted;
  }
  sorted.sort((a, b) => a.name.localeCompare(b.name, lang));
  return sorted;
}

export function initEncyclopediaSearch(): void {
  const root = document.querySelector<HTMLElement>('[data-encyclopedia-search]');
  if (!root) return;

  const config = readJson<SearchConfig>('encyclopedia-search-config', {
    mode: 'landing',
    lang: 'en',
    showingSpecies: 'Showing {visible} of {total} species',
    readSpeciesProfile: 'Read species profile',
    iucnRedList: 'IUCN Red List',
    currentCategory: '',
    encyclopediaHref: '/animals/',
    categoryHrefs: {},
  });
  const index = readJson<SearchItem[]>('encyclopedia-search-index', []);

  const searchInput = document.getElementById('search-input') as HTMLInputElement | null;
  const categorySelect = document.getElementById('category-select') as HTMLSelectElement | null;
  const regionSelect = document.getElementById('region-select') as HTMLSelectElement | null;
  const statusSelect = document.getElementById('status-select') as HTMLSelectElement | null;
  const sortSelect = document.getElementById('sort-select') as HTMLSelectElement | null;
  const resetBtn = document.getElementById('reset-filters') as HTMLButtonElement | null;
  const liveCount = document.getElementById('filter-live-count');
  const defaultView = document.getElementById('encyclopedia-default');
  const resultsView = document.getElementById('encyclopedia-results');
  const resultsGrid = document.getElementById('encyclopedia-results-grid');
  const emptyState = document.getElementById('empty-state');

  function currentState() {
    return {
      query: fold((searchInput?.value || '').trim()),
      category: config.mode === 'landing' ? (categorySelect?.value || '') : '',
      region: regionSelect?.value || '',
      status: statusSelect?.value || '',
      sort: (sortSelect?.value || 'az') as SortMode,
    };
  }

  function isActive(state: ReturnType<typeof currentState>): boolean {
    return Boolean(state.query || state.category || state.region || state.status);
  }

  function navigateToCategory(value: string) {
    const href = value ? config.categoryHrefs[value] : config.encyclopediaHref;
    if (href) window.location.assign(href);
  }

  function applyFilters() {
    const state = currentState();
    const active = isActive(state);

    if (resetBtn) resetBtn.hidden = !active;
    if (liveCount) liveCount.hidden = !active;

    if (!active) {
      if (defaultView) defaultView.hidden = false;
      if (resultsView) resultsView.hidden = true;
      if (resultsGrid) resultsGrid.innerHTML = '';
      return;
    }

    const matches = sortItems(
      index.filter((item) => {
        const matchText = !state.query || item.searchText.includes(state.query);
        const matchCategory = !state.category || item.category === state.category;
        const matchRegion = !state.region || item.regions.includes(state.region);
        const matchStatus = !state.status || item.iucnCode === state.status;
        return matchText && matchCategory && matchRegion && matchStatus;
      }),
      config.mode === 'landing' ? state.sort : 'az',
      config.lang,
    );

    if (defaultView) defaultView.hidden = true;
    if (resultsView) resultsView.hidden = false;
    if (resultsGrid) {
      resultsGrid.innerHTML = matches.map((item) => cardHtml(item, config)).join('');
      resultsGrid.hidden = matches.length === 0;
    }
    if (emptyState) emptyState.hidden = matches.length > 0;
    if (liveCount) {
      liveCount.textContent = config.showingSpecies
        .replace('{visible}', String(matches.length))
        .replace('{total}', String(index.length));
    }
  }

  searchInput?.addEventListener('input', applyFilters);
  categorySelect?.addEventListener('change', () => {
    if (config.mode === 'category') {
      navigateToCategory(categorySelect.value);
      return;
    }
    applyFilters();
  });
  regionSelect?.addEventListener('change', applyFilters);
  statusSelect?.addEventListener('change', applyFilters);
  sortSelect?.addEventListener('change', applyFilters);
  resetBtn?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    if (categorySelect) {
      categorySelect.value = config.mode === 'category' ? config.currentCategory : '';
    }
    if (regionSelect) regionSelect.value = '';
    if (statusSelect) statusSelect.value = '';
    if (sortSelect) sortSelect.value = 'az';
    applyFilters();
    searchInput?.focus();
  });
}
