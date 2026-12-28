const API_BASE = 'https://ashvigil-rank.cloud.run';
const CLOUD_HOME_API = 'https://ashvigil-game.cloud.run/api/release';
const GITHUB_LATEST_API = 'https://api.github.com/repos/fanjiashu/AshVigil-Downloads/releases/latest';
const FIXED_DOWNLOAD_URL =
  'https://github.com/fanjiashu/AshVigil-Downloads/releases/latest/download/AshVigil-macOS-arm64.dmg';
const SHA256_RE = /^[0-9a-f]{64}$/i;

const ROLE_LABELS = {
  warden: '蜀山剑侠',
  knight: '圣殿骑士',
  ranger: '龙骧游侠',
  caller: '死灵法师',
  necromancer: '死灵法师',
  paladin: '圣殿骑士',
};

const ELEMENT_LABELS = {
  wind: '风',
  flame: '火',
  fire: '火',
  thunder: '雷',
  current: '电',
  lightning: '电',
  light: '光明',
  shadow: '黑暗',
  dark: '黑暗',
};

const WORLDS = {
  overworld: {
    kicker: 'OPEN WORLD',
    title: '万里山河',
    image: './assets/world-map.jpg',
    alt: '万里山河全境舆图',
    desc: '长安与罗马隔六境相望，丝路、盐路与驿道车队按同一只世界时钟穿行。集齐六枚异印，即可叩响逆星塔。',
    facts: ['737,280 × 491,520 大世界', '10 座互通驿站', '1536× 无级缩放山河图', '六境首领 · 逆星塔六层'],
  },
  changan: {
    kicker: 'EASTERN CAPITAL',
    title: '长安司天台',
    image: './assets/horizon-changan.jpg',
    alt: '长安司天台远景',
    desc: '漕仓一夜少了三千石粮。13 × 11 街区、重檐大殿与西市摊贩皆可通行，剑侠与龙骧游侠自此踏入争渡。',
    facts: ['13 × 11 主城街区', '主线「千石无声」', '剑侠 · 游侠出身地', '480 格互通仓库'],
  },
  roma: {
    kicker: 'WESTERN CAPITAL',
    title: '罗马守誓军',
    image: './assets/horizon-roma.jpg',
    alt: '罗马守誓军远景',
    desc: '同一夜发出三千石军饷，收粮人却已阵亡十二年。圣殿骑士与死灵法师从尖塔圣阶启程，追查第七旗旧案。',
    facts: ['13 × 11 主城街区', '主线「第七旗的军饷」', '骑士 · 死灵法师出身地', '东门攻防前线'],
  },
  bell: {
    kicker: 'THREE-ACT CAMPAIGN',
    title: '第七声钟',
    image: './assets/chapter-bell.jpg',
    alt: '渡灯港与悬钟概念图',
    desc: '三幕独立征途横跨渡灯港、断雪长桥与降火阶。调查遗物、抉择分支，决定敲钟留城或断索救人。',
    facts: ['三幕独立检查点', '3 件关键遗物', '多结局周目继承', '3 大守关首领'],
  },
  undertide: {
    kicker: 'UNDERTIDE STREET',
    title: '潮下长街',
    image: './assets/chapter-undertide.jpg',
    alt: '潮下长街章节主视觉',
    desc: '在钟印间按 X 留影、七秒内踏上对印。六重深度递进，半血断链击破首领「刻漏」，带回专属项链与居民助力。',
    facts: ['6 重潮汐深度', 'X 留影回身断链', '3 位获救居民助力', '专属锁定项链'],
  },
};

// 严格对齐 Sources/Roles.swift、Rules.swift、Arsenal.swift、Mysteries.swift、Paths.swift、Elements.swift
const CLASSES = {
  warden: {
    name: '蜀山剑侠',
    origin: '长安司天台',
    primaryElement: '火',
    signature: '万剑归宗',
    motto: '御剑连斩 · 乾坤剑阵',
    stats: [
      ['力量', 5],
      ['敏捷', 5],
      ['体魄', 5],
      ['精神', 5],
    ],
    core: [
      ['左键', '御剑诀', '命中回 4 法力，第三击引燃 3 秒', '分裂为三矢，侧矢伤害 40%'],
      ['Q', '太极剑阵', '周身寒阵冻结敌人', '每冻结一人回 4 法力'],
      ['E', '七星连斩', '连续突斩多名敌人，碎冰伤害 +80%', '每跳衰减由 10% 降至 3%'],
      ['R', '万剑归宗', '大范围剑雨轰击，引爆燃烧 +60%', '余焰持续时间翻倍'],
      ['空格', '踏云步', '突进位移，含 0.3 秒无敌', '沿途冻结 1 秒'],
    ],
    arts: [
      ['2', '三才护剑', '16 法力', '三柄飞剑随身环斩，持续三秒'],
      ['3', '天剑镇海', '100 战意', '目标区落下五轮巨剑'],
    ],
    mysteries: [
      ['6', '飞光破阵', '11 法力 · 3.7s', '剑光穿过前方敌人，剑锋落点再爆发一次。'],
      ['7', '六合剑轮', '16 法力 · 6.2s', '六剑随身环绕，四次切割近敌并拨开飞弹。'],
      ['8', '搬山诀', '21 法力 · 8.8s', '三道山脊在目标处接连升起，震晕并击退敌人。'],
      ['9', '苍龙渡江', '30 法力 · 15s', '苍龙沿剑路疾行，穿透敌阵，在尽头爆裂。'],
    ],
    paths: [
      { name: '御剑', root: ['剑心', '飞剑伤害 +25%'], branches: [['穿云', '飞剑穿透两人'], ['分光', '额外两道四成剑气']] },
      { name: '太极', root: ['两仪', '剑阵半径 +48'], branches: [['寒潭', '定身延长 1 秒'], ['惊鸿', '飞剑连斩多跳 3 人']] },
      { name: '天罡', root: ['天门', '万剑归宗伤害 +30%'], branches: [['覆海', '剑雨半径 +70'], ['登仙', '万剑冷却缩短 35%']] },
    ],
    sets: [
      ['风', '御风剑匣'],
      ['火', '离火剑诀'],
      ['雷', '九霄雷印'],
      ['电', '紫电青霜'],
      ['光明', '太初归元'],
      ['黑暗', '幽冥剑影'],
    ],
  },
  knight: {
    name: '圣殿骑士',
    origin: '罗马守誓军',
    primaryElement: '雷',
    signature: '日轮回旋',
    motto: '战锤审判 · 圣盾冲锋',
    stats: [
      ['力量', 7],
      ['敏捷', 3],
      ['体魄', 8],
      ['精神', 2],
    ],
    core: [
      ['左键', '审判锤', '正面挥斩，命中回复 6 法力', '斩击距离延长 45'],
      ['Q', '日轮回旋', '周身横扫，命中回复 3% 生命', '横扫半径增加 60'],
      ['E', '圣裁重击', '震裂前方并眩晕敌人', '额外震击附近敌人'],
      ['R', '狮心圣盾', '近身震击，获得 35% 生命护盾持续 4 秒', '护盾从 35% 提升至 55% 生命'],
      ['空格', '无畏冲锋', '击伤沿途敌人，0.3 秒无敌', '冲锋使敌人眩晕 1 秒'],
    ],
    arts: [
      ['2', '不落圣域', '16 法力', '护体三秒，减伤 55% 并拦截飞弹'],
      ['3', '天使降临', '100 战意', '清除飞弹，震退敌军并获得无敌'],
    ],
    mysteries: [
      ['6', '破晓圣枪', '11 法力 · 3.7s', '圣枪从天而降，击中落点及前方整条直线。'],
      ['7', '逆光盾', '16 法力 · 6.2s', '获得护盾并震开近敌，护盾越厚，反震越强。'],
      ['8', '忏罪锁链', '21 法力 · 8.8s', '用锁链把周围敌人拖至身前，随后重击。'],
      ['9', '炽天降临', '30 法力 · 15s', '展开光翼，三次治疗自身并焚烧周围敌人。'],
    ],
    paths: [
      { name: '裁决', root: ['审判', '战锤伤害 +25%'], branches: [['长柄', '挥击距离 +65'], ['热忱', '普攻间隔缩短 25%']] },
      { name: '圣域', root: ['日轮', '回旋伤害 +25%'], branches: [['庇护', '回旋每击治疗翻倍'], ['焚邪', '回旋引燃敌人']] },
      { name: '誓盾', root: ['铁壁', '护甲增加 45'], branches: [['坚守', '圣盾持续 7 秒'], ['先锋', '冲锋伤害翻倍']] },
    ],
    sets: [
      ['风', '风暴铁骑'],
      ['火', '赤炉战铠'],
      ['雷', '撼岳之锤'],
      ['电', '雷光战阵'],
      ['光明', '圣堂壁垒'],
      ['黑暗', '黯刃征服'],
    ],
  },
  ranger: {
    name: '龙骧游侠',
    origin: '长安司天台',
    primaryElement: '风',
    signature: '贯日箭',
    motto: '连珠穿杨 · 飞羽落阵',
    stats: [
      ['力量', 4],
      ['敏捷', 9],
      ['体魄', 4],
      ['精神', 3],
    ],
    core: [
      ['左键', '贯日箭', '穿透 2 人，命中回复 3 法力', '可穿透 5 人'],
      ['Q', '连珠散射', '扇形齐射 5 箭，每箭独立命中', '每支箭可穿透 1 人'],
      ['E', '缚虎阵', '放置陷阱，禁锢范围内敌人', '陷阱爆发半径增加 70'],
      ['R', '千羽落', '在目标区落下 6 轮箭雨', '箭雨延长至 5 秒'],
      ['空格', '飞燕步', '移速提高 35%，持续 2 秒，0.3 秒无敌', '起点留下陷阱'],
    ],
    arts: [
      ['2', '猎鹰印记', '16 法力', '标记目标五秒，增伤 35% 并派鹰追击'],
      ['3', '赤羽贯城', '100 战意', '凤凰沿瞄准方向贯穿并点燃敌人'],
    ],
    mysteries: [
      ['6', '分星矢', '11 法力 · 3.7s', '三支星矢同时射出，近距离可多箭命中。'],
      ['7', '猎隼回旋', '16 法力 · 6.2s', '猎隼先扑向猎物，再沿原路折返，各造成一次伤害。'],
      ['8', '霜棘伏击', '21 法力 · 8.8s', '两轮冰棘破土，先冻结，再击碎冰封。'],
      ['9', '天河倒卷', '30 法力 · 15s', '在目标区倾泻六轮星雨，最后一轮引燃。'],
    ],
    paths: [
      { name: '连珠', root: ['贯日', '箭矢伤害 +20%'], branches: [['追月', '散射增加 4 箭'], ['破竹', '普攻额外穿透 3 人']] },
      { name: '猎阵', root: ['伏虎', '陷阱半径 +52'], branches: [['缚龙', '禁锢延长 1 秒'], ['骤雨', '箭雨每秒落下 4 轮']] },
      { name: '飞骑', root: ['踏燕', '基础移速 +42'], branches: [['逐影', '位移冷却缩短 40%'], ['百步', '暴击伤害 +55%']] },
    ],
    sets: [
      ['风', '长风万里'],
      ['火', '朱雀焚天'],
      ['雷', '震天弓弦'],
      ['电', '流电飞矢'],
      ['光明', '白虹贯日'],
      ['黑暗', '朔夜潜行'],
    ],
  },
  caller: {
    name: '死灵法师',
    origin: '罗马守誓军',
    primaryElement: '黑暗',
    signature: '骸灵契约',
    motto: '诅咒增伤 · 亡魂协战',
    stats: [
      ['力量', 4],
      ['敏捷', 3],
      ['体魄', 4],
      ['精神', 9],
    ],
    core: [
      ['左键', '冥火', '命中回蓝，命中诅咒目标吸血', '命中使诅咒延长 1 秒'],
      ['Q', '衰亡咒', '诅咒周身，4 秒内额外承伤 35%', '诅咒范围扩大 60'],
      ['E', '骸灵契约', '召唤 2 只骸灵，自动攻击 8 秒', '额外召唤 1 只骸灵'],
      ['R', '夺魂葬仪', '引爆诅咒，额外伤害 70%', '每次击中回复 5% 生命'],
      ['空格', '鸦渡', '位移并在原地留下骸灵 3 秒，0.3 秒无敌', '额外召唤 1 只骸灵'],
    ],
    arts: [
      ['2', '收魂镰', '16 法力', '收割附近的诅咒，召来骸灵并治疗'],
      ['3', '骨龙吐息', '100 战意', '持续两秒向前方扇形喷吐魂火'],
    ],
    mysteries: [
      ['6', '夺魄手', '11 法力 · 3.7s', '鬼爪撕裂前方扇区，按命中数恢复生命。'],
      ['7', '幽冥涡旋', '16 法力 · 6.2s', '制造持续吸引敌人的漩涡，终结时施加诅咒。'],
      ['8', '骨狱', '21 法力 · 8.8s', '三重骨刺封住目标的退路并麻痹敌人。'],
      ['9', '死神裁决', '30 法力 · 15s', '收割周围敌人，生命低于四成或受诅咒者伤害翻倍。'],
    ],
    paths: [
      { name: '咒印', root: ['蚀骨', '诅咒增伤提高至 55%'], branches: [['长夜', '诅咒持续 8 秒'], ['血祭', '冥火吸血翻倍']] },
      { name: '亡者', root: ['灵媒', '骸灵伤害 +25%'], branches: [['军团', '契约多召唤 2 只'], ['狂骨', '骸灵攻击间隔缩至 0.34 秒']] },
      { name: '冥渡', root: ['渡鸦', '鸦渡距离 +58'], branches: [['招魂', '鸦渡多留 2 只骸灵'], ['收割', '夺魂伤害 +45%']] },
    ],
    sets: [
      ['风', '荒风招魂'],
      ['火', '冥焰葬仪'],
      ['雷', '丧钟唤雷'],
      ['电', '幽电锁魂'],
      ['光明', '净魂礼装'],
      ['黑暗', '深渊王冠'],
    ],
  },
};

const GALLERY = [
  { src: './assets/shot-siege.jpg', title: '双城列阵 · 240 vs 240 攻防' },
  { src: './assets/shot-streets.jpg', title: '双城街巷 · 百姓与巡防' },
  { src: './assets/shot-worldmap.jpg', title: '万里山河 · 1536× 实景缩放' },
  { src: './assets/shot-overview.jpg', title: '周边实景 · 自动寻路' },
  { src: './assets/shot-mount.jpg', title: '骑乘探索 · 踏雪乌骓与玉角麒麟' },
  { src: './assets/shot-combat.jpg', title: '太极剑阵 · 实时 Metal 光效' },
  { src: './assets/shot-creator.jpg', title: '角色创建 · 八套 3D 蒙皮模型' },
  { src: './assets/shot-bazaar.jpg', title: '渡口商行 · 灵宠坐骑与秘籍' },
];

const state = {
  world: 'overworld',
  role: 'warden',
  gender: 'm',
  kitTab: 'core',
  board: 'campaign',
  lightboxIndex: -1,
  requestSeq: 0,
};

let toastTimer = null;

function showToast(text) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = text;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 2200);
}

function formatNumber(n) {
  return Number(n || 0).toLocaleString('zh-CN');
}

function normalizeLabel(value, map) {
  const raw = String(value || '').trim();
  if (!raw) return '—';
  const hit = map[raw.toLowerCase()];
  return hit || raw;
}

function renderWorld(key) {
  const data = WORLDS[key];
  if (!data) return;
  state.world = key;

  document.querySelectorAll('#world-tabs .tab-btn').forEach((btn) => {
    const active = btn.dataset.world === key;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  const img = document.getElementById('world-image');
  img.src = data.image;
  img.alt = data.alt;
  document.getElementById('world-kicker').textContent = data.kicker;
  document.getElementById('world-title').textContent = data.title;
  document.getElementById('world-desc').textContent = data.desc;

  const list = document.getElementById('world-facts');
  list.innerHTML = '';
  for (const fact of data.facts) {
    const li = document.createElement('li');
    if (/[0-9×]/.test(fact)) li.className = 'mono';
    li.textContent = fact;
    list.appendChild(li);
  }
}

function makeSkillCard(key, title, desc, metaText, masteryText) {
  const card = document.createElement('article');
  card.className = 'skill-card';

  const head = document.createElement('div');
  head.className = 'skill-card-head';

  const titleWrap = document.createElement('div');
  titleWrap.className = 'skill-card-title';
  const keyBadge = document.createElement('span');
  keyBadge.className = 'skill-key';
  keyBadge.textContent = key;
  const nameEl = document.createElement('span');
  nameEl.textContent = title;
  titleWrap.append(keyBadge, nameEl);
  head.appendChild(titleWrap);

  if (metaText) {
    const meta = document.createElement('span');
    meta.className = 'skill-meta mono';
    meta.textContent = metaText;
    head.appendChild(meta);
  }

  const descEl = document.createElement('p');
  descEl.className = 'skill-desc';
  descEl.textContent = desc;
  card.append(head, descEl);

  if (masteryText) {
    const mastery = document.createElement('p');
    mastery.className = 'skill-mastery';
    mastery.textContent = `三阶精通：${masteryText}`;
    card.appendChild(mastery);
  }

  return card;
}

function renderClassKit() {
  const data = CLASSES[state.role];
  const stage = document.getElementById('kit-stage');
  if (!data || !stage) return;

  document.querySelectorAll('#kit-tabs .subtab-btn').forEach((btn) => {
    const active = btn.dataset.kit === state.kitTab;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  stage.innerHTML = '';

  if (state.kitTab === 'core') {
    const grid = document.createElement('div');
    grid.className = 'skill-cards-grid';
    for (const [key, title, desc, mastery] of data.core) {
      grid.appendChild(makeSkillCard(key, title, desc, '', mastery));
    }
    stage.appendChild(grid);
    return;
  }

  if (state.kitTab === 'arts') {
    const label1 = document.createElement('p');
    label1.className = 'kit-group-label mono';
    label1.textContent = '职业战技（2）· 终结技（3）';
    const artsGrid = document.createElement('div');
    artsGrid.className = 'skill-cards-grid';
    for (const [key, title, cost, desc] of data.arts) {
      artsGrid.appendChild(makeSkillCard(key, title, desc, cost, ''));
    }

    const label2 = document.createElement('p');
    label2.className = 'kit-group-label mono';
    label2.textContent = '四大绝学（6 · 7 · 8 · 9）';
    const mysGrid = document.createElement('div');
    mysGrid.className = 'skill-cards-grid';
    for (const [key, title, meta, desc] of data.mysteries) {
      mysGrid.appendChild(makeSkillCard(key, title, desc, meta, ''));
    }

    stage.append(label1, artsGrid, label2, mysGrid);
    return;
  }

  // tree & sets
  const treeLabel = document.createElement('p');
  treeLabel.className = 'kit-group-label mono';
  treeLabel.textContent = '技能树三条路线（K · 每路先点起点，再二选一）';
  const treeGrid = document.createElement('div');
  treeGrid.className = 'tree-grid';

  for (const path of data.paths) {
    const box = document.createElement('article');
    box.className = 'tree-path';

    const title = document.createElement('h4');
    title.className = 'tree-path-name';
    title.textContent = path.name;

    const root = document.createElement('div');
    root.className = 'tree-node tree-node-root';
    const rName = document.createElement('strong');
    rName.textContent = path.root[0];
    const rDesc = document.createElement('span');
    rDesc.textContent = path.root[1];
    root.append(rName, rDesc);

    const branchWrap = document.createElement('div');
    branchWrap.className = 'tree-branches';
    for (const [bNameText, bDescText] of path.branches) {
      const bNode = document.createElement('div');
      bNode.className = 'tree-node';
      const bName = document.createElement('strong');
      bName.textContent = bNameText;
      const bDesc = document.createElement('span');
      bDesc.textContent = bDescText;
      bNode.append(bName, bDesc);
      branchWrap.appendChild(bNode);
    }

    box.append(title, root, branchWrap);
    treeGrid.appendChild(box);
  }

  const setLabel = document.createElement('p');
  setLabel.className = 'kit-group-label mono';
  setLabel.textContent = '六系九部位职业套装（2件 +12 元素 · 4件招牌技 +35% · 6件三击共鸣）';
  const setList = document.createElement('div');
  setList.className = 'set-list';
  for (const [el, setName] of data.sets) {
    const chip = document.createElement('div');
    chip.className = 'set-chip';
    const elTag = document.createElement('span');
    elTag.className = 'set-el';
    elTag.textContent = el;
    const nameEl = document.createElement('span');
    nameEl.textContent = setName;
    chip.append(elTag, nameEl);
    setList.appendChild(chip);
  }

  stage.append(treeLabel, treeGrid, setLabel, setList);
}

function renderClass() {
  const data = CLASSES[state.role];
  if (!data) return;

  document.querySelectorAll('#class-tabs .tab-btn').forEach((btn) => {
    const active = btn.dataset.role === state.role;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  document.querySelectorAll('.gender-btn').forEach((btn) => {
    const active = btn.dataset.gender === state.gender;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  const portrait = document.getElementById('class-portrait');
  portrait.src = `./assets/class-${state.role}-${state.gender}.jpg`;
  portrait.alt = `${data.name} ${state.gender === 'm' ? '男性' : '女性'}三维头像`;

  document.getElementById('class-origin').textContent = data.origin;
  document.getElementById('class-name').textContent = data.name;
  document.getElementById('class-primary-el').textContent = `初始主系 · ${data.primaryElement}`;
  document.getElementById('class-signature').textContent = `4件招牌技 · ${data.signature}`;
  document.getElementById('class-motto').textContent = data.motto;

  const statsEl = document.getElementById('class-stats');
  statsEl.innerHTML = '';
  for (const [label, value] of data.stats) {
    const row = document.createElement('div');
    row.className = 'stat-row';

    const nameSpan = document.createElement('span');
    nameSpan.textContent = label;

    const track = document.createElement('div');
    track.className = 'bar-track';
    const fill = document.createElement('div');
    fill.className = 'bar-fill';
    fill.style.width = `${Math.min(100, value * 10)}%`;
    track.appendChild(fill);

    const num = document.createElement('strong');
    num.className = 'mono';
    num.textContent = String(value);

    row.append(nameSpan, track, num);
    statsEl.appendChild(row);
  }

  renderClassKit();
}

function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  grid.innerHTML = '';
  GALLERY.forEach((item, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'gallery-tile';
    btn.dataset.index = String(index);

    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.title;
    img.loading = 'lazy';

    const caption = document.createElement('span');
    caption.textContent = item.title;

    btn.append(img, caption);
    btn.addEventListener('click', () => openLightbox(index));
    grid.appendChild(btn);
  });
}

function openLightbox(index) {
  const item = GALLERY[index];
  if (!item) return;
  state.lightboxIndex = index;
  const box = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  img.src = item.src;
  img.alt = item.title;
  document.getElementById('lightbox-caption').textContent = item.title;
  box.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').hidden = true;
  state.lightboxIndex = -1;
  document.body.style.overflow = '';
}

function stepLightbox(delta) {
  if (state.lightboxIndex < 0) return;
  const next = (state.lightboxIndex + delta + GALLERY.length) % GALLERY.length;
  openLightbox(next);
}

function compareSemver(a, b) {
  const pa = String(a || '').replace(/^v/i, '').split('.').map((n) => Number(n) || 0);
  const pb = String(b || '').replace(/^v/i, '').split('.').map((n) => Number(n) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length, 3); i += 1) {
    const diff = (pa[i] || 0) - (pb[i] || 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

function cleanNotes(raw, fallback = '') {
  const lines = String(raw || '')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trim())
    .filter(
      (line) =>
        line &&
        !/^安装包\s/.test(line) &&
        !/^SHA-256\b/i.test(line) &&
        !/^校验值\b/.test(line)
    );
  return lines.join('\n') || String(fallback || '').trim();
}

function parseGitHubRelease(raw) {
  if (!raw || !raw.tag_name) return null;
  const tag = String(raw.tag_name).trim();
  const version = tag.replace(/^v/i, '');
  const assets = Array.isArray(raw.assets) ? raw.assets : [];
  const dmg = assets.find((a) => a && a.name === 'AshVigil-macOS-arm64.dmg') || null;
  const sizeBytes = Number(dmg?.size || 0);
  const fileSize = sizeBytes > 0 ? `${(sizeBytes / 1048576).toFixed(1)} MiB` : '';
  const digestMatch = String(dmg?.digest || '').match(/([0-9a-f]{64})/i);
  const bodyMatch = String(raw.body || '').match(/SHA-256[^0-9a-f]{1,12}([0-9a-f]{64})/i);
  return {
    ok: true,
    version,
    fileSize,
    sha256: (digestMatch?.[1] || bodyMatch?.[1] || '').toLowerCase(),
    minMacOS: 'macOS 14.0+ (Apple Silicon)',
    notes: cleanNotes(raw.body, raw.name || tag),
    releaseUrl: raw.html_url || '',
    downloadUrl: FIXED_DOWNLOAD_URL,
  };
}

async function fetchJsonWithTimeout(url, timeoutMs = 6000, headers = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { mode: 'cors', headers, signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function applyDownloadCount(count) {
  if (typeof count !== 'number') return;
  const countText = formatNumber(count);
  document.getElementById('hero-stat-downloads').textContent = countText;
  document.getElementById('spec-downloads').textContent = countText;
}

function applyRelease(data) {
  if (data.version) {
    const vClean = String(data.version).replace(/^v/i, '');
    const vText = `v${vClean}`;
    document.getElementById('hero-stat-version').textContent = vText;
    document.getElementById('hero-version-badge').textContent = `${vText} · macOS 原生 Metal`;
    document.getElementById('spec-version').textContent = vClean;
    document.getElementById('footer-version').textContent = vText;
  }
  if (data.fileSize) {
    document.getElementById('hero-stat-size').textContent = data.fileSize;
    document.getElementById('spec-size').textContent = data.fileSize;
  }
  if (data.minMacOS) {
    document.getElementById('spec-os').textContent = data.minMacOS;
  }
  applyDownloadCount(data.downloadCount);

  const shaEl = document.getElementById('release-sha256');
  const copyBtn = document.getElementById('copy-sha-btn');
  const sha = String(data.sha256 || '').trim();
  if (SHA256_RE.test(sha)) {
    shaEl.textContent = sha.toLowerCase();
    copyBtn.disabled = false;
  } else {
    shaEl.textContent = '请点击「发行说明」查看校验值';
    copyBtn.disabled = true;
  }

  if (data.downloadUrl) {
    document.getElementById('download-direct-btn').href = data.downloadUrl;
  }
  if (data.releaseUrl) {
    const pageLink = document.getElementById('release-page-link');
    if (pageLink) pageLink.href = data.releaseUrl;
  }
  if (data.notes) {
    document.getElementById('release-notes').textContent = data.notes;
  }
}

async function fetchRelease() {
  const host = window.location.hostname;
  const isSelfHosted =
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host.endsWith('.cloud.run') ||
    host.endsWith('.run.app');
  const primaryUrl = isSelfHosted ? './api/release' : CLOUD_HOME_API;

  try {
    const primary = await fetchJsonWithTimeout(primaryUrl, 6500);
    if (primary && primary.ok && primary.version) {
      applyRelease(primary);
      if (typeof primary.downloadCount !== 'number') {
        fetchJsonWithTimeout(`${API_BASE}/api/release`, 3500)
          .then((rank) => applyDownloadCount(rank?.downloadCount))
          .catch(() => {});
      }
      return;
    }
  } catch {
    // Fall through to direct GitHub Releases + Rank API fallback.
  }

  const [ghRes, rankRes] = await Promise.allSettled([
    fetchJsonWithTimeout(GITHUB_LATEST_API, 6000, { Accept: 'application/vnd.github+json' }),
    fetchJsonWithTimeout(`${API_BASE}/api/release`, 4500),
  ]);

  const gh = ghRes.status === 'fulfilled' ? parseGitHubRelease(ghRes.value) : null;
  const rank = rankRes.status === 'fulfilled' && rankRes.value?.ok ? rankRes.value : null;

  let chosen = null;
  if (gh && rank?.version) {
    chosen = compareSemver(gh.version, rank.version) >= 0 ? gh : rank;
  } else {
    chosen = gh || (rank?.version ? rank : null);
  }

  if (chosen) {
    applyRelease({
      ...chosen,
      downloadCount: typeof rank?.downloadCount === 'number' ? rank.downloadCount : undefined,
    });
    return;
  }

  document.getElementById('hero-stat-version').textContent = '最新版';
  document.getElementById('release-notes').textContent = '点击「发行说明」查看最新版本与更新内容。';
  document.getElementById('release-sha256').textContent = '点击「发行说明」查看校验值';
  document.getElementById('copy-sha-btn').disabled = true;
}

async function fetchLeaderboard(board) {
  state.board = board;
  const seq = ++state.requestSeq;

  document.querySelectorAll('.board-tabs .tab-btn').forEach((btn) => {
    const active = btn.dataset.board === board;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  document.getElementById('board-col-primary').textContent =
    board === 'tower' ? '塔层' : '周目 / 等级';
  document.getElementById('board-status').textContent = '正在读取实时榜单…';

  const wrap = document.getElementById('board-table-wrap');
  const empty = document.getElementById('board-empty');
  const countEl = document.getElementById('board-count');

  try {
    const res = await fetch(
      `${API_BASE}/api/leaderboard?board=${encodeURIComponent(board)}&limit=10`,
      { mode: 'cors' }
    );
    if (seq !== state.requestSeq) return;
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (seq !== state.requestSeq) return;

    const entries = Array.isArray(data.entries) ? data.entries : [];
    const total = Number(data.totalPlayers || entries.length || 0);
    countEl.textContent = `上榜 ${formatNumber(total)} 名`;

    if (entries.length === 0) {
      wrap.hidden = true;
      empty.hidden = false;
      document.getElementById('board-empty-title').textContent =
        board === 'tower' ? '逆星塔榜首虚位以待' : '三幕征途榜首虚位以待';
      document.getElementById('board-status').textContent = '实时同步 · 暂无记录';
      return;
    }

    const tbody = document.getElementById('board-tbody');
    tbody.innerHTML = '';

    for (const entry of entries) {
      const tr = document.createElement('tr');

      const tdRank = document.createElement('td');
      tdRank.className = 'mono rank-num';
      tdRank.textContent = `#${entry.rank}`;

      const tdName = document.createElement('td');
      tdName.textContent = entry.nickname || '无名守望者';

      const tdRole = document.createElement('td');
      const roleBadge = document.createElement('span');
      roleBadge.className = 'badge badge-role';
      roleBadge.textContent = normalizeLabel(entry.role, ROLE_LABELS);
      tdRole.appendChild(roleBadge);

      const tdElem = document.createElement('td');
      const elemBadge = document.createElement('span');
      elemBadge.className = 'badge';
      elemBadge.textContent = normalizeLabel(entry.element, ELEMENT_LABELS);
      tdElem.appendChild(elemBadge);

      const tdPrimary = document.createElement('td');
      tdPrimary.className = 'mono';
      tdPrimary.textContent =
        board === 'tower'
          ? `第 ${entry.towerFloor || 0} 层`
          : `C${entry.cycle || 1} · Lv.${entry.level || 1}`;

      const tdScore = document.createElement('td');
      tdScore.className = 'mono text-right';
      tdScore.textContent = formatNumber(entry.score);

      tr.append(tdRank, tdName, tdRole, tdElem, tdPrimary, tdScore);
      tbody.appendChild(tr);
    }

    empty.hidden = true;
    wrap.hidden = false;
    document.getElementById('board-status').textContent = '实时同步 · 前 10 名';
  } catch {
    if (seq !== state.requestSeq) return;
    wrap.hidden = true;
    empty.hidden = false;
    countEl.textContent = '离线';
    document.getElementById('board-empty-title').textContent = '暂时无法连接榜单服务';
    document.getElementById('board-status').textContent = '请稍后重试或打开完整榜单';
  }
}

function bindEvents() {
  const navWrap = document.querySelector('.site-nav-wrap');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  const setMenuOpen = (open) => {
    if (!navWrap || !navToggle) return;
    navWrap.classList.toggle('is-menu-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? '收起导航菜单' : '展开导航菜单');
  };

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      setMenuOpen(!navWrap.classList.contains('is-menu-open'));
    });
    navLinks.addEventListener('click', (e) => {
      if (e.target.closest('a')) setMenuOpen(false);
    });
    document.addEventListener('click', (e) => {
      if (navWrap.classList.contains('is-menu-open') && !navWrap.contains(e.target)) {
        setMenuOpen(false);
      }
    });
  }

  document.getElementById('world-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-world]');
    if (btn) renderWorld(btn.dataset.world);
  });

  document.getElementById('class-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-role]');
    if (!btn) return;
    state.role = btn.dataset.role;
    renderClass();
  });

  document.getElementById('kit-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-kit]');
    if (!btn) return;
    state.kitTab = btn.dataset.kit;
    renderClassKit();
  });

  document.querySelector('.gender-toggle').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-gender]');
    if (!btn) return;
    state.gender = btn.dataset.gender;
    renderClass();
  });

  document.querySelector('.board-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-board]');
    if (btn) fetchLeaderboard(btn.dataset.board);
  });

  document.getElementById('copy-sha-btn').addEventListener('click', async () => {
    const value = document.getElementById('release-sha256').textContent.trim();
    if (!SHA256_RE.test(value)) return;
    try {
      await navigator.clipboard.writeText(value);
      showToast('已复制 SHA-256 校验值');
    } catch {
      showToast('复制失败，请手动选中复制');
    }
  });

  const lightboxEl = document.getElementById('lightbox');
  let touchStartX = null;
  let touchStartY = null;
  lightboxEl.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true }
  );
  lightboxEl.addEventListener(
    'touchend',
    (e) => {
      if (touchStartX === null || touchStartY === null || e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      touchStartX = null;
      touchStartY = null;
      if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        stepLightbox(dx < 0 ? 1 : -1);
      }
    },
    { passive: true }
  );

  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev').addEventListener('click', () => stepLightbox(-1));
  document.getElementById('lightbox-next').addEventListener('click', () => stepLightbox(1));
  document.querySelector('[data-close-lightbox]').addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navWrap?.classList.contains('is-menu-open')) {
      setMenuOpen(false);
    }
    if (state.lightboxIndex < 0) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });
}

renderWorld('overworld');
renderClass();
renderGallery();
bindEvents();
fetchRelease();
fetchLeaderboard('campaign');
