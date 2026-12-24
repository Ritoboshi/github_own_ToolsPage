// 在这里填写仓库信息。留空时，GitHub Pages 会根据当前网页地址自动识别仓库。
const SITE_CONFIG = {
  githubRepo: '',
  releaseTag: 'svn_csv_ID_v3.0',
};

const tools = [
  {
    id: 'csv-id', name: 'SVN_CSV 改动 ID 提取工具', category: '数据工具', symbol: 'ID', accent: '#e5a52a', status: '已发布', version: 'v3.0.0', date: '2026.11.23', platform: 'Windows', size: 'EXE', asset: 'SVN_CSV_ID_v3.0_.exe', releaseTag: SITE_CONFIG.releaseTag, downloadUrl: 'https://github.com/Ritoboshi/Tools_package_Group/releases/download/svn_csv_ID_v3.0/SVN_CSV_ID_v3.0_.exe',
    description: '从 SVN 和 CSV 工作流中提取改动 ID，减少人工整理提交范围的时间。', tags: ['SVN', 'CSV', 'ID 提取'], detail: '面向表格变更和版本提交的辅助工具，适合把重复的 ID 整理过程收进一个明确的操作入口。',
  },
  {
    id: 'sprite-import-sync', name: '图集批量导入/同步', category: 'Unity 工具', symbol: 'SPR', accent: '#dc5a8a', status: '已发布', version: 'v1.4.3', date: '持续更新', platform: 'Windows', size: 'EXE', asset: '_v1.4.3.exe', releaseTag: 'auto_sprite_asset_input_v1.4.3', downloadUrl: 'https://github.com/Ritoboshi/Tools_package_Group/releases/download/auto_sprite_asset_input_v1.4.3/_v1.4.3.exe',
    description: '批量导入和同步图集资源，减少重复配置和手动整理资源的时间。', tags: ['Unity', '图集', '批量处理'], detail: '面向 Unity 图集资源的批量导入与同步工具，适合把重复的资源处理步骤集中到一个操作入口。',
  },
  {
    id: 'prefab-dependency-search', name: '预制体依赖查询和提交', category: 'Unity 工具', symbol: 'PFB', accent: '#8e5de7', status: '已发布', version: 'v1.0', date: '持续更新', platform: 'Windows', size: 'EXE', asset: 'UnityPrefabDependencySync_DragDrop.exe', releaseTag: 'Unity_Prefab_Depend_SearchAndCommit_v1.0', downloadUrl: 'https://github.com/Ritoboshi/Tools_package_Group/releases/download/Unity_Prefab_Depend_SearchAndCommit_v1.0/UnityPrefabDependencySync_DragDrop.exe',
    description: '查询 Unity 预制体依赖，复制同步相关资源，并提供 SVN 查询和提交入口。', tags: ['Unity', 'Prefab', 'SVN 提交'], detail: '支持分析 Prefab 依赖、同步资源和 .meta 文件，并提供 SVN 状态预览与提交操作。',
  },
];

function inferGithubRepo() {
  const host = window.location.hostname;
  const pathParts = window.location.pathname.split('/').filter(Boolean);
  const githubPagesMatch = host.match(/^(.+)\.github\.io$/i);
  if (!githubPagesMatch) return '';
  const repositoryName = pathParts[0] || (githubPagesMatch[1] + '.github.io');
  return githubPagesMatch[1] + '/' + repositoryName;
}

const GITHUB_REPO = SITE_CONFIG.githubRepo || inferGithubRepo();
const isConfigured = Boolean(GITHUB_REPO);
const repoUrl = GITHUB_REPO ? 'https://github.com/' + GITHUB_REPO : '';
const releasesUrl = repoUrl ? repoUrl + '/releases' : '#tools';
const toolGrid = document.querySelector('#tool-grid');
const filterList = document.querySelector('#filter-list');
const searchInput = document.querySelector('#tool-search');
const noResults = document.querySelector('#no-results');
const dialog = document.querySelector('#detail-dialog');
const dialogContent = document.querySelector('#dialog-content');
const dialogClose = document.querySelector('#dialog-close');
let activeCategory = '全部';
let searchTerm = '';

function iconSvg() {
  return '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v8m0 0 3-3m-3 3L5 7M3 13.5h10" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}

function assetUrl(asset, tag = 'latest') {
  if (!repoUrl) return '#tools';
  return repoUrl + '/releases/download/' + tag + '/' + encodeURIComponent(asset);
}

function releaseUrl(tool) {
  return tool.downloadUrl || (tool.asset ? assetUrl(tool.asset, tool.releaseTag || 'latest') : releasesUrl);
}

function safeText(value) {
  return String(value).replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[character]));
}

function renderFilters() {
  const categories = ['全部', ...new Set(tools.map((tool) => tool.category))];
  filterList.innerHTML = categories.map((category) => {
    const activeClass = category === activeCategory ? 'is-active' : '';
    return '<button class="filter-button ' + activeClass + '" type="button" data-category="' + safeText(category) + '">' + safeText(category) + '</button>';
  }).join('');
}

function getVisibleTools() {
  const normalizedSearch = searchTerm.trim().toLowerCase();
  return tools.filter((tool) => {
    const inCategory = activeCategory === '全部' || tool.category === activeCategory;
    const searchable = [tool.name, tool.category, tool.description, ...tool.tags].join(' ').toLowerCase();
    return inCategory && (!normalizedSearch || searchable.includes(normalizedSearch));
  });
}

function renderTools() {
  const visibleTools = getVisibleTools();
  noResults.hidden = visibleTools.length !== 0;
  toolGrid.innerHTML = visibleTools.map((tool) => {
    const isUpcoming = tool.status !== '已发布';
    const tagMarkup = tool.tags.map((tag) => '<span class="tool-tag">' + safeText(tag) + '</span>').join('');
    const actionMarkup = isUpcoming
      ? '<span class="tool-download is-disabled">准备中</span>'
      : '<a class="tool-download" data-download="' + safeText(tool.id) + '" data-direct-download="true" href="' + releaseUrl(tool) + '">' + iconSvg() + '下载</a>';
    return '<article class="tool-card" style="--accent:' + tool.accent + '">' +
      '<div class="tool-card-top"><span class="tool-category">' + safeText(tool.category.toUpperCase()) + '</span><span class="tool-status ' + (isUpcoming ? 'upcoming' : '') + '">' + safeText(tool.status) + '</span></div>' +
      '<div class="tool-card-title"><span class="symbol" style="background:' + tool.accent + '">' + safeText(tool.symbol) + '</span><div><h3>' + safeText(tool.name) + '</h3><p>' + safeText(tool.description) + '</p></div></div>' +
      '<div class="tool-tags">' + tagMarkup + '</div>' +
      '<div class="tool-card-footer"><div class="tool-meta"><span class="tool-version">' + safeText(tool.version) + '</span><span>·</span><span class="tool-date">' + safeText(tool.date) + '</span></div><div class="tool-actions"><button class="tool-link" type="button" data-detail="' + safeText(tool.id) + '">查看说明</button>' + actionMarkup + '</div></div>' +
      '</article>';
  }).join('');
}

function openDetail(toolId) {
  const tool = tools.find((item) => item.id === toolId);
  if (!tool) return;
  const tagMarkup = tool.tags.map((tag) => '<span class="tool-tag">' + safeText(tag) + '</span>').join('');
  const downloadMarkup = tool.status === '已发布'
    ? '<a class="button primary" href="' + releaseUrl(tool) + '" data-download="' + safeText(tool.id) + '" data-direct-download="true">' + iconSvg() + '前往下载</a>'
    : '<span class="button secondary">安装包准备中</span>';
  dialogContent.innerHTML = '<div class="dialog-body"><span class="symbol" style="background:' + tool.accent + '">' + safeText(tool.symbol) + '</span><h2>' + safeText(tool.name) + '</h2><p>' + safeText(tool.detail) + '</p><div class="dialog-details"><div class="dialog-detail"><span>版本</span><strong>' + safeText(tool.version) + '</strong></div><div class="dialog-detail"><span>平台</span><strong>' + safeText(tool.platform) + '</strong></div><div class="dialog-detail"><span>文件</span><strong>' + safeText(tool.size) + '</strong></div><div class="dialog-detail"><span>状态</span><strong>' + safeText(tool.status) + '</strong></div></div><div class="dialog-tags">' + tagMarkup + '</div>' + downloadMarkup + '</div>';
  if (!dialog.open) dialog.showModal();
}

function showConfigNotice() {
  dialogContent.innerHTML = '<div class="dialog-body"><span class="symbol blue">CFG</span><h2>先替换一个配置项</h2><p>这是演示站，当前还没有绑定具体 GitHub 仓库。打开 <code>script.js</code>，把顶部的 <code>GITHUB_REPO</code> 改成你的“用户名/仓库名”，所有 GitHub 和下载按钮就会自动生效。</p><div class="config-chip" style="margin-top:22px;color:#41506a;border-color:#dce4ef;background:#f5f8fc"><i style="background:#2c5bf4"></i><code>GITHUB_REPO = "your-name/your-tools"</code></div><button class="button primary" type="button" data-close-dialog style="margin-top:22px;width:100%">知道了</button></div>';
  if (!dialog.open) dialog.showModal();
}

filterList.addEventListener('click', (event) => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  activeCategory = button.dataset.category;
  renderFilters();
  renderTools();
});

toolGrid.addEventListener('click', (event) => {
  const detailButton = event.target.closest('[data-detail]');
  if (detailButton) return openDetail(detailButton.dataset.detail);
  const downloadLink = event.target.closest('[data-download]');
  if (downloadLink && !isConfigured && !downloadLink.dataset.directDownload) {
    event.preventDefault();
    showConfigNotice();
  }
});

dialog.addEventListener('click', (event) => {
  if (event.target === dialog || event.target.closest('[data-close-dialog]')) return dialog.close();
  const downloadLink = event.target.closest('[data-download]');
  if (downloadLink && !isConfigured && !downloadLink.dataset.directDownload) {
    event.preventDefault();
    showConfigNotice();
  }
});

dialogClose.addEventListener('click', () => dialog.close());
searchInput.addEventListener('input', (event) => { searchTerm = event.target.value; renderTools(); });
document.addEventListener('keydown', (event) => { if (event.key === '/' && document.activeElement !== searchInput) { event.preventDefault(); searchInput.focus(); } if (event.key === 'Escape' && dialog.open) dialog.close(); });
renderFilters();
renderTools();
