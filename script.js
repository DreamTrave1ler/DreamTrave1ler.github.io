const state = { language: 'zh', workbook: null, activeSheet: 0 };
const englishSheetNames = {
  首页: 'Home', 科研项目: 'Research', 学生工作: 'Campus Roles', 社会实践: 'Community', 荣誉奖项: 'Honors'
};

const ui = {
  zh: {
    kicker: '上海交通大学 · 外国语学院', role: '英语专业本科生 <span>·</span> 比较文学与跨文化研究',
    explore: '探索我的经历', caption: '上海 · 中国', sectionKicker: '个人档案',
    sectionTitle: '学习与实践', description: '从语言与文学出发，保持好奇，认真参与真实世界。',
    closingKicker: '继续探索 · STAY CURIOUS', closingTitle: '谢谢你来到这里。',
    closingCopy: '这个页面记录我的学习与实践，也会随着新的经历继续更新。', backTop: '返回顶部 ↑', photo: '照片'
  },
  en: {
    kicker: 'SHANGHAI JIAO TONG UNIVERSITY · SCHOOL OF FOREIGN LANGUAGES',
    role: 'Undergraduate in English <span>·</span> Comparative Literature & Intercultural Studies',
    explore: 'Explore my work', caption: 'Shanghai · China', sectionKicker: 'PROFILE',
    sectionTitle: 'Learning & Practice', description: 'Curious about language and literature, engaged with the world around me.',
    closingKicker: 'STAY CURIOUS', closingTitle: 'Thank you for visiting.',
    closingCopy: 'This page gathers my learning and practice, and will grow with new experiences.', backTop: 'Back to top ↑', photo: 'Portrait'
  }
};

function localized(value, lang = state.language) {
  const text = String(value ?? '');
  const pieces = text.split(/\n\[\[EN\]\]\n/);
  return (lang === 'en' ? pieces[1] : pieces[0])?.trim() || pieces[0]?.trim() || '';
}

function localizedTitle(value, lang = state.language) {
  const parts = String(value ?? '').split(' / ');
  return (lang === 'en' ? parts[1] : parts[0])?.trim() || parts[0]?.trim() || '';
}

function readSheets(workbook) {
  return workbook.SheetNames.map(name => {
    const rows = XLSX.utils.sheet_to_json(workbook.Sheets[name], { header: 1, defval: '' });
    const modules = [];
    (rows[0] || []).forEach((title, col) => {
      if (!String(title).trim()) return;
      const items = rows.slice(1).map(row => String(row[col] ?? '').trim()).filter(Boolean);
      modules.push({ title: String(title), items });
    });
    return { name, modules };
  });
}

function navLabel(sheet) {
  return state.language === 'en' ? (englishSheetNames[sheet.name] || sheet.name) : sheet.name;
}

function setActive(index) {
  if (!state.workbook) return;
  state.activeSheet = index;
  const sheet = state.workbook[index];
  if (index === 0 && sheet.modules[0]?.items.length) {
    document.getElementById('hero-intro').textContent = localized(sheet.modules[0].items[0]);
  }
  document.querySelectorAll('[data-sheet-index]').forEach(el => {
    const active = Number(el.dataset.sheetIndex) === index;
    el.classList.toggle('active', active);
    if (el.getAttribute('role') === 'tab') el.setAttribute('aria-selected', String(active));
  });
  const cards = document.getElementById('cards');
  cards.replaceChildren();
  sheet.modules.forEach((module, moduleIndex) => {
    const title = localizedTitle(module.title);
    const imageItem = module.items.find(item => /^image\s*:/i.test(item));
    const textItems = module.items.filter(item => !/^image\s*:/i.test(item));
    const card = document.createElement('article');
    card.className = imageItem ? 'content-card image-card' : 'content-card';
    const number = document.createElement('span');
    number.className = 'card-number';
    number.textContent = `${String(moduleIndex + 1).padStart(2, '0')} / ${String(sheet.modules.length).padStart(2, '0')}`;
    card.appendChild(number);
    if (imageItem) {
      const img = document.createElement('img');
      img.src = `assets/${imageItem.replace(/^image\s*:/i, '').trim()}`;
      img.alt = title || ui[state.language].photo;
      card.appendChild(img);
    }
    const body = document.createElement('div');
    body.className = imageItem ? 'image-text' : '';
    if (title) {
      const h3 = document.createElement('h3');
      h3.textContent = title;
      body.appendChild(h3);
    }
    textItems.forEach(item => {
      const p = document.createElement('p');
      p.textContent = localized(item);
      body.appendChild(p);
    });
    if (body.childNodes.length) card.appendChild(body);
    cards.appendChild(card);
  });
  document.querySelector('.hero-index').innerHTML = `${String(index + 1).padStart(2, '0')} <i>/</i> ${String(state.workbook.length).padStart(2, '0')}`;
  document.getElementById('load-status').textContent = '';
}

function buildNavigation() {
  const nav = document.getElementById('nav');
  const tabs = document.getElementById('page-tabs');
  nav.replaceChildren();
  tabs.replaceChildren();
  state.workbook.forEach((sheet, index) => {
    const link = document.createElement('a');
    link.href = '#content';
    link.textContent = navLabel(sheet);
    link.dataset.sheetIndex = index;
    link.addEventListener('click', () => {
      setActive(index);
      nav.classList.remove('open');
      document.getElementById('menu').setAttribute('aria-expanded', 'false');
    });
    nav.appendChild(link);
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.role = 'tab';
    tab.id = `tab-${index}`;
    tab.setAttribute('aria-controls', 'cards');
    tab.setAttribute('aria-selected', 'false');
    tab.dataset.sheetIndex = index;
    tab.textContent = navLabel(sheet);
    tab.addEventListener('click', () => setActive(index));
    tabs.appendChild(tab);
  });
  setActive(0);
}

function setLanguage(lang) {
  state.language = lang;
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
  const labels = ui[lang];
  document.getElementById('hero-kicker').textContent = labels.kicker;
  document.getElementById('hero-name').innerHTML = lang === 'en' ? 'Jingyi Yang<span class="name-period">.</span>' : '杨静怡<span class="name-period">.</span>';
  document.getElementById('hero-role').innerHTML = labels.role;
  document.getElementById('explore-label').textContent = labels.explore;
  document.getElementById('portrait-caption').textContent = labels.caption;
  document.getElementById('section-kicker').textContent = labels.sectionKicker;
  document.getElementById('section-title').innerHTML = `${labels.sectionTitle}<span class="title-period">.</span>`;
  document.getElementById('section-desc').textContent = labels.description;
  document.getElementById('closing-kicker').textContent = labels.closingKicker;
  document.getElementById('closing-title').textContent = labels.closingTitle;
  document.getElementById('closing-copy').textContent = labels.closingCopy;
  document.getElementById('back-top').textContent = labels.backTop;
  document.getElementById('language').innerHTML = lang === 'zh' ? 'EN <span>↗</span>' : '中文 <span>↗</span>';
  document.getElementById('language').setAttribute('aria-label', lang === 'zh' ? 'Switch to English' : '切换到中文');
  if (state.workbook) {
    const activeSheet = state.activeSheet;
    buildNavigation();
    setActive(activeSheet);
  }
}

async function init() {
  document.getElementById('year').textContent = new Date().getFullYear();
  document.getElementById('language').addEventListener('click', () => setLanguage(state.language === 'zh' ? 'en' : 'zh'));
  document.getElementById('menu').addEventListener('click', event => {
    const open = document.getElementById('nav').classList.toggle('open');
    event.currentTarget.setAttribute('aria-expanded', String(open));
  });
  if (!window.XLSX) {
    document.getElementById('load-status').textContent = '未能加载表格解析组件，请重新加载页面。 / The spreadsheet reader did not load.';
    return;
  }
  try {
    const response = await fetch('网站内容.xlsx');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const workbook = XLSX.read(await response.arrayBuffer(), { type: 'array' });
    state.workbook = readSheets(workbook);
    buildNavigation();
  } catch (error) {
    console.error(error);
    document.getElementById('load-status').textContent = '内容表暂时无法读取，请按部署说明通过本地服务器预览。 / Could not load the content workbook.';
  }
}

init();
