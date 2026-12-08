(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const sourceLabels = { official: '官方来源', community: '社区项目', unverified: '归属待核', platform: '平台内服务' };
  const personalLabels = { yes: '可读个人数据', limited: '可读部分个人数据', no: '公开查询 / 无个人查询', unknown: '个人数据范围待核' };
  const evidenceLabels = { code: '已核关键源码', docs: '已核公开文档', platform: '平台内能力', pending: '仍待进一步核实' };
  const icons = {
    all: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    travel: '<rect x="5" y="3" width="14" height="15" rx="3"/><path d="M5 10h14M9 18l-3 4m9-4 3 4M9 3V1m6 2V1"/><circle cx="9" cy="14" r=".7"/><circle cx="15" cy="14" r=".7"/>',
    shopping: '<path d="M3 7h18l-2 14H5L3 7Z"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/>',
    food: '<path d="M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Zm13 1h2a3 3 0 0 1 0 6h-2M3 22h17M8 2v3m5-3v3"/>',
    maps: '<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    entertainment: '<path d="M3 4h5c2 0 4 2 4 3 0-1 2-3 4-3h5v16h-5c-2 0-4 1-4 2-1-1-2-2-4-2H3V4Zm9 3v15"/>',
    work: '<rect x="3" y="6" width="18" height="15" rx="2"/><path d="M8 6V3h8v3M3 11h18m-11 0v3h4v-3"/>',
    storage: '<path d="M3 7V4h7l2 3h9v14H3V7Z"/><path d="M3 10h18"/>',
    payment: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>'
  };
  const params = new URLSearchParams(location.search);
  const state = { category: params.get('category') || 'all', query: params.get('q') || '', personal: params.get('personal') || 'all', source: params.get('source') || 'all' };
  let data;
  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function icon(id) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = icons[id] || icons.all;
    return svg;
  }
  function sourceLink(label, url) {
    const link = element('a', '', label);
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:') throw new Error('Invalid source URL');
    link.href = parsed.href; link.target = '_blank'; link.rel = 'noopener noreferrer';
    return link;
  }
  function detailRow(label, text) {
    const row = element('div'); row.append(element('dt', '', label), element('dd', '', text || '尚未核实'));
    return row;
  }
  function toolRow(tool) {
    const article = element('article', 'tool-row'); article.id = tool.id;
    const main = element('div', 'tool-main');
    const titleLine = element('div', 'tool-title-line');
    const heading = element('h4'); heading.append(sourceLink(tool.name, tool.url));
    titleLine.append(heading, element('span', `source-badge ${tool.sourceType}`, sourceLabels[tool.sourceType]));
    const meta = element('div', 'tool-meta');
    tool.formats.forEach(format => meta.append(element('span', 'format', format)));
    meta.append(element('span', `personal-tag ${tool.personal}`, personalLabels[tool.personal]));
    main.append(titleLine, element('p', 'tool-summary', tool.summary), meta);
    const details = element('details', 'tool-details');
    const summary = element('summary', '', '接入与能力范围');
    const content = element('div', 'detail-content'); const list = element('dl');
    list.append(detailRow('个人数据', tool.personalNote), detailRow('如何授权', tool.auth), detailRow('使用边界', tool.limits));
    const links = element('div', 'source-links');
    const sources = [{ label: '查看官网 / 项目', url: tool.url }, ...(tool.links || [])];
    const seen = new Set(); sources.forEach(item => { if (!seen.has(item.url)) { seen.add(item.url); links.append(sourceLink(item.label, item.url)); } });
    content.append(list, element('p', 'evidence-note', `${evidenceLabels[tool.evidence]} · 个人账号尚未实测`), links);
    details.append(summary, content); article.append(main, details); return article;
  }
  function buildCategories() {
    const fragment = document.createDocumentFragment();
    [{ id: 'all', name: '全部场景' }, ...data.categories].forEach(category => {
      const button = element('button', 'category-button'); button.type = 'button'; button.dataset.category = category.id;
      const count = category.id === 'all' ? data.tools.length : data.tools.filter(tool => tool.category === category.id).length;
      button.setAttribute('aria-pressed', String(state.category === category.id));
      button.append(icon(category.id), element('span', '', category.name), element('span', 'category-count', String(count)));
      button.addEventListener('click', () => { state.category = category.id; render(); });
      fragment.append(button);
    });
    $('categories').replaceChildren(fragment);
  }
  function saveState() {
    const query = new URLSearchParams();
    if (state.category !== 'all') query.set('category', state.category);
    if (state.query.trim()) query.set('q', state.query.trim());
    if (state.personal !== 'all') query.set('personal', state.personal);
    if (state.source !== 'all') query.set('source', state.source);
    history.replaceState(null, '', `${location.pathname}${query.size ? '?' + query : ''}${location.hash}`);
  }
  function render() {
    if (!data) return;
    const words = state.query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
    const visible = data.tools.filter(tool => {
      const haystack = [tool.name, tool.summary, tool.personalNote, tool.auth, tool.limits, ...(tool.keywords || []), ...tool.formats].join(' ').toLocaleLowerCase();
      const personal = state.personal === 'all' || (state.personal === 'available' ? ['yes', 'limited'].includes(tool.personal) : state.personal === tool.personal);
      return (state.category === 'all' || tool.category === state.category) && personal && (state.source === 'all' || tool.sourceType === state.source) && words.every(word => haystack.includes(word));
    });
    const category = data.categories.find(item => item.id === state.category);
    $('view-title').textContent = category ? category.name : '全部生活场景';
    $('view-description').textContent = category ? category.description : '把日常需求与工具能力对上号。';
    $('result-count').textContent = `${visible.length} / ${data.tools.length} 个方案`;
    $('clear-filters').hidden = !(state.query || state.category !== 'all' || state.personal !== 'all' || state.source !== 'all');
    document.querySelectorAll('[data-category]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === state.category)));
    const fragment = document.createDocumentFragment();
    data.categories.forEach(category => {
      const tools = visible.filter(tool => tool.category === category.id).sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
      if (!tools.length) return;
      const group = element('section', 'tool-group'); group.setAttribute('aria-labelledby', `heading-${category.id}`);
      const header = element('div', 'group-heading'); const heading = element('h3', '', category.name); heading.id = `heading-${category.id}`;
      header.append(icon(category.id), heading, element('span', '', `${tools.length} 个方案`));
      const list = element('div', 'tool-list'); tools.forEach(tool => list.append(toolRow(tool)));
      group.append(header, list); fragment.append(group);
    });
    $('results').replaceChildren(fragment); $('empty').hidden = visible.length !== 0;
    saveState();
  }
  function reset() {
    Object.assign(state, { category: 'all', query: '', personal: 'all', source: 'all' });
    $('search').value = ''; $('personal-filter').value = 'all'; $('source-filter').value = 'all'; render();
  }
  async function load() {
    $('loading').hidden = false; $('load-error').hidden = true; $('retry').disabled = true;
    try {
      const response = await fetch('./catalog.json'); if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const next = await response.json();
      if (!Array.isArray(next.tools) || !next.tools.length || !Array.isArray(next.categories)) throw new Error('Invalid catalog');
      data = next;
      if (!['all', ...data.categories.map(item => item.id)].includes(state.category)) state.category = 'all';
      if (!['all', 'available', 'no', 'unknown'].includes(state.personal)) state.personal = 'all';
      if (!['all', ...Object.keys(sourceLabels)].includes(state.source)) state.source = 'all';
      $('search').value = state.query; $('personal-filter').value = state.personal; $('source-filter').value = state.source;
      buildCategories();
      $('updated').textContent = data.updated; $('updated').dateTime = data.updated;
      $('directories').replaceChildren(...(data.directories || []).map(item => { const div = element('div'); div.append(sourceLink(item.name, item.url), element('p', '', item.summary)); return div; }));
      $('scope-notes').replaceChildren(...(data.notes || []).map(item => { const section = element('section'); section.append(element('h3', '', item.title), element('p', '', item.text)); return section; }));
      render(); $('toolbar').hidden = false;
    } catch (error) {
      $('load-error').hidden = false; $('result-count').textContent = '加载未完成';
      console.error('Catalog could not load:', error.message);
    } finally { $('loading').hidden = true; $('retry').disabled = false; }
  }
  $('search').addEventListener('input', () => { state.query = $('search').value; render(); });
  $('search').addEventListener('search', () => { state.query = $('search').value; render(); });
  $('personal-filter').addEventListener('change', () => { state.personal = $('personal-filter').value; render(); });
  $('source-filter').addEventListener('change', () => { state.source = $('source-filter').value; render(); });
  $('clear-filters').addEventListener('click', reset); $('empty-reset').addEventListener('click', reset); $('retry').addEventListener('click', load);
  document.querySelectorAll('[data-query]').forEach(button => button.addEventListener('click', () => {
    Object.assign(state, { category: 'all', source: 'all', query: button.dataset.query, personal: button.dataset.personal || 'all' });
    $('search').value = state.query; $('personal-filter').value = state.personal; $('source-filter').value = 'all'; render();
  }));
  document.addEventListener('keydown', event => {
    const target = event.target; const editing = target.isContentEditable || /^(INPUT|SELECT|TEXTAREA)$/.test(target.tagName);
    if (event.key === '/' && !editing && !event.metaKey && !event.ctrlKey && !event.altKey) { event.preventDefault(); $('search').focus(); }
    if (event.key === 'Escape' && document.activeElement === $('search')) { $('search').value = ''; state.query = ''; render(); }
  });
  load();
})();
