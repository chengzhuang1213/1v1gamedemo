const BASE_CHARACTERS = {
  "南小鸟": {
    name: "南小鸟",
    hp: 115,
    maxHp: 115,
    atk: 20,
    def: 11,
    spd: 18,
    mp: 1,
    skillName: "治愈之羽",
  },
  "唐可可": {
    name: "唐可可",
    hp: 95,
    maxHp: 95,
    atk: 24,
    def: 8,
    spd: 25,
    mp: 1,
    skillName: "幸运连击",
  },
  "小原鞠莉": {
    name: "小原鞠莉",
    hp: 105,
    maxHp: 105,
    atk: 24,
    def: 9,
    spd: 17,
    mp: 1,
    skillName: "烈焰爆裂",
  },
  "黑泽黛雅": {
    name: "黑泽黛雅",
    hp: 115,
    maxHp: 115,
    atk: 22,
    def: 12,
    spd: 16,
    mp: 1,
    skillName: "居合斩",
  },
  "上原步梦": {
    name: "上原步梦",
    hp: 100,
    maxHp: 100,
    atk: 20,
    def: 9,
    spd: 20,
    mp: 1,
    skillName: "粉色守护",
  },
  "矢泽妮可": {
    name: "矢泽妮可",
    hp: 90,
    maxHp: 90,
    atk: 25,
    def: 7,
    spd: 23,
    mp: 1,
    skillName: "妮可的微笑",
  },
};

const ACTION_LABELS = {
  attack: "攻击",
  defend: "防御",
  skill: "释放技能",
  ultimate: "必杀技",
};

const AVATARS = {
  "南小鸟": "assets/minami-kotori.png",
  "唐可可": "assets/tang-keke.png",
  "小原鞠莉": "assets/ohara-mari.png",
  "黑泽黛雅": "assets/kurosawa-dia.png",
  "上原步梦": "assets/uehara-ayumu.png",
  "矢泽妮可": "assets/yazawa-nico.png",
};

const FULL_ARTS = {
  "南小鸟": "assets/full-minami-kotori.png",
  "唐可可": "assets/full-tang-keke.png",
  "小原鞠莉": "assets/full-ohara-mari.png",
  "黑泽黛雅": "assets/full-kurosawa-dia.png",
  "上原步梦": "assets/full-uehara-ayumu.png",
  "矢泽妮可": "assets/full-yazawa-nico.png",
};

const SKINS = {
  "南小鸟": [
    { id: "default", name: "默认皮肤", status: "可使用", preview: "assets/full-minami-kotori.png" },
    { id: "coming-soon", name: "新皮肤", status: "敬请期待", preview: "assets/minami-kotori.png", disabled: true },
  ],
  "唐可可": [
    { id: "default", name: "默认皮肤", status: "可使用", preview: "assets/full-tang-keke.png" },
    { id: "coming-soon", name: "新皮肤", status: "敬请期待", preview: "assets/tang-keke.png", disabled: true },
  ],
  "小原鞠莉": [
    { id: "default", name: "默认皮肤", status: "可使用", preview: "assets/full-ohara-mari.png" },
    { id: "coming-soon", name: "新皮肤", status: "敬请期待", preview: "assets/ohara-mari.png", disabled: true },
  ],
  "黑泽黛雅": [
    { id: "default", name: "默认皮肤", status: "可使用", preview: "assets/full-kurosawa-dia.png" },
    { id: "coming-soon", name: "新皮肤", status: "敬请期待", preview: "assets/kurosawa-dia.png", disabled: true },
  ],
  "上原步梦": [
    { id: "default", name: "默认皮肤", status: "可使用", preview: "assets/full-uehara-ayumu.png" },
    { id: "rose", name: "玫瑰礼装", status: "可使用", preview: "assets/uehara-ayumu-rose-full.png" },
  ],
  "矢泽妮可": [
    { id: "default", name: "默认皮肤", status: "可使用", preview: "assets/full-yazawa-nico.png" },
    { id: "coming-soon", name: "新皮肤", status: "敬请期待", preview: "assets/yazawa-nico.png", disabled: true },
  ],
};

const SKIN_FULL_ARTS = {
  "上原步梦": {
    rose: "assets/uehara-ayumu-rose-card.png",
  },
};

const BATTLE_SPRITES = {
  "唐可可": {
    idle: "assets/sprite-tang-keke-idle.gif",
    attack: "assets/sprite-tang-keke-attack.gif",
    hit: "assets/sprite-tang-keke-hit.gif",
    defeat: "assets/sprite-tang-keke-defeat.gif",
    defend: "assets/sprite-tang-keke-defend.png",
  },
  "黑泽黛雅": {
    idle: "assets/sprite-kurosawa-dia-idle.gif",
    attack: "assets/sprite-kurosawa-dia-attack.gif",
    hit: "assets/sprite-kurosawa-dia-hit.png",
    defeat: "assets/sprite-kurosawa-dia-defeat.gif",
    defend: "assets/sprite-kurosawa-dia-defend.png",
  },
};

const ACTION_IMAGES = {
  "南小鸟": {
    attack: "assets/minami-kotori-action-attack.png",
    defend: "assets/minami-kotori-action-defend.png",
    skill: "assets/minami-kotori-action-skill.png",
  },
  "唐可可": {
    attack: "assets/tang-keke-action-attack.png",
    defend: "assets/tang-keke-action-defend.png",
    skill: "assets/tang-keke-action-skill.png",
  },
  "小原鞠莉": {
    attack: "assets/ohara-mari-action-attack.png",
    defend: "assets/ohara-mari-action-defend.png",
    skill: "assets/ohara-mari-action-skill.png",
  },
  "黑泽黛雅": {
    attack: "assets/kurosawa-dia-action-attack.png",
    defend: "assets/kurosawa-dia-action-defend.png",
    skill: "assets/kurosawa-dia-action-skill.png",
  },
  "上原步梦": {
    attack: "assets/uehara-ayumu-action-attack.png",
    defend: "assets/uehara-ayumu-action-defend.png",
    skill: "assets/uehara-ayumu-action-skill.png",
  },
  "矢泽妮可": {
    attack: "assets/yazawa-nico-action-attack.png",
    defend: "assets/yazawa-nico-action-defend.png",
    skill: "assets/yazawa-nico-action-skill.png",
  },
};

const SKIN_ACTION_IMAGES = {
  "上原步梦": {
    rose: {
      attack: "assets/uehara-ayumu-rose-action-attack.png",
      defend: "assets/uehara-ayumu-rose-action-defend.png",
      skill: "assets/uehara-ayumu-rose-action-skill.png",
    },
  },
};

const ULTIMATE_IMAGES = {
  "南小鸟": "assets/minami-kotori-ultimate.png",
  "唐可可": "assets/tang-keke-ultimate.png",
  "小原鞠莉": "assets/ohara-mari-ultimate.png",
  "黑泽黛雅": "assets/kurosawa-dia-ultimate.png",
  "上原步梦": "assets/uehara-ayumu-ultimate.png",
  "矢泽妮可": "assets/yazawa-nico-ultimate.png",
};

const SKIN_ULTIMATE_IMAGES = {
  "上原步梦": {
    rose: "assets/uehara-ayumu-rose-ultimate.png",
  },
};

const RESULT_IMAGES = {
  "南小鸟": {
    victory: "assets/minami-kotori-result-victory.png",
    defeat: "assets/minami-kotori-result-defeat.png",
  },
  "唐可可": {
    victory: "assets/tang-keke-result-victory.png",
    defeat: "assets/tang-keke-result-defeat.png",
  },
  "小原鞠莉": {
    victory: "assets/ohara-mari-result-victory.png",
    defeat: "assets/ohara-mari-result-defeat.png",
  },
  "黑泽黛雅": {
    victory: "assets/kurosawa-dia-result-victory.png",
    defeat: "assets/kurosawa-dia-result-defeat.png",
  },
  "上原步梦": {
    victory: "assets/uehara-ayumu-result-victory.png",
    defeat: "assets/uehara-ayumu-result-defeat.png",
  },
  "矢泽妮可": {
    victory: "assets/yazawa-nico-result-victory.png",
    defeat: "assets/yazawa-nico-result-defeat.png",
  },
};

const SKIN_RESULT_IMAGES = {
  "上原步梦": {
    rose: {
      victory: "assets/uehara-ayumu-rose-result-victory.png",
      defeat: "assets/uehara-ayumu-rose-result-defeat.png",
    },
  },
};

const CARD_THEMES = {
  "南小鸟": { accent: "#9c9c9c", soft: "#e5e5e2", dark: "#3c3d3d" },
  "唐可可": { accent: "#8f949a", soft: "#e2e4e5", dark: "#383b3f" },
  "小原鞠莉": { accent: "#8f54c7", soft: "#eadff5", dark: "#3c264d" },
  "黑泽黛雅": { accent: "#202020", soft: "#dedede", dark: "#171717" },
  "上原步梦": { accent: "#e9799d", soft: "#f8dfea", dark: "#5b2638" },
  "矢泽妮可": { accent: "#f05aa8", soft: "#fbdced", dark: "#5d2147" },
};

const MAX_MP = 4;
const MAX_MAGIC_CRYSTAL = 2;
const MP_RECOVERY_TURNS = 3;
const MAGIC_CRYSTAL_TOOLTIP = "2点魔力水晶恢复1MP，防御获得1点魔力水晶。MP满则消耗MP后立刻回复。";
const COMMENTARY_DURATION_MS = 2500;
const SHORT_COMMENTARY_DURATION_MS = 1000;

const SKILL_DETAILS = {
  "南小鸟": "被动技能：逆境之羽。HP高于50%时SPD+3；HP低于或等于50%时ATK+3。\n技能：治愈之羽。消耗1MP，造成140%攻击伤害，并恢复实际HP伤害的40%。\n必杀技：奇迹之羽。消耗4MP，无视DEF吸取目标18点生命，南小鸟恢复18点生命。",
  "唐可可": "被动技能：极速冲刺。战斗开始SPD+12；每次自己的行动结束后SPD-3，最低13。\n技能：幸运连击。消耗2MP，连续攻击2次；每击为100%攻击力，并独立进行30%暴击判定。\n必杀技：绝命一刺。消耗3MP和5HP，攻击前目标DEF-3，造成150%攻击伤害；若目标生命≤12则斩杀。",
  "小原鞠莉": "被动技能：冰火之魂。目标回合结束时，火凤每层造成5真实伤害，冰晶每层造成8真实伤害；同时拥有两种魂时额外受到2真实伤害。\n技能：烈焰爆裂。消耗1MP，造成130%攻击伤害，并附加火凤之魂+2。\n必杀技：极寒审判。消耗3MP，造成150%攻击伤害，并附加冰晶之魂+3。",
  "黑泽黛雅": "被动技能：剑意。普通攻击和技能给予目标1层剑意，最多3层；每层使受到伤害+5%。\n技能：居合斩。消耗1MP，双方DEF-1，并造成140%攻击伤害。\n必杀技：天陨斩。消耗4MP，50%造成28伤害并自损9HP，若击杀目标则不自损；50%造成28真实伤害。",
  "上原步梦": "被动技能：守护意志。拥有护盾时ATK+4。\n技能：粉色守护。消耗1MP，DEF+1，并获得10点护盾；护盾被攻击打破时，对攻击者造成8点真实反伤。\n必杀技：守护转化。消耗4MP，记录当前DEF并令DEF变为0；每损失3DEF获得1ATK，之后每回合开始获得floor(记录DEF×0.5)护盾。",
  "矢泽妮可": "被动技能：偶像连发。释放技能时25%概率额外释放一次，不消耗MP；每回合最多触发一次，额外释放不会再次触发。\n技能：妮可的微笑。消耗2MP，随机造成130%、150%或180%攻击伤害。\n必杀技：妮可妮可妮。消耗3MP，获得10点护盾，然后随机造成200%或250%强化技能伤害；必杀技期间被动失效。",
};

const CHARACTER_PROFILES = {
  "唐可可": {
    no: "NO.01",
    role: "高速爆发 / 来自上海的天才偶像",
    emblem: "⚡",
    description: "来自上海的天才偶像。拥有全角色顶尖的速度与攻击力，能够在一个回合内发动多次连击，将爆发伤害发挥到极致。",
    quote: "「胜利的秘诀？当然是可可最厉害啦！」——唐可可",
    stars: 5,
    rating: { atk: 5, def: 2, spd: 5 },
  },
  "南小鸟": {
    no: "NO.02",
    role: "吸血续航 / 温柔体贴的治愈系偶像",
    emblem: "✦",
    description: "温柔体贴的治愈系偶像。擅长在战斗中持续吸取敌人的生命力，将伤害转化为自身的续航能力。随着体力变化，她也会切换不同的战斗节奏，在迅捷与强攻之间自由转换。",
    quote: "「大家的笑容，就由我来守护吧。」——南小鸟",
    stars: 4,
    rating: { atk: 3, def: 4, spd: 4 },
  },
  "小原鞠莉": {
    no: "NO.03",
    role: "冰火持续伤害 / 自由奔放的天才偶像",
    emblem: "☾",
    description: "自由奔放的天才偶像。不依赖瞬间爆发击败对手，而是擅长施加各种持续效果，让敌人在不知不觉间陷入绝境。面对持久战时，她往往能凭借层层累积的伤害掌控全场。",
    quote: "「Oh my gosh♪ 你不会以为这样就结束了吧？」——小原鞠莉",
    stars: 4,
    rating: { atk: 4, def: 3, spd: 3 },
  },
  "黑泽黛雅": {
    no: "NO.04",
    role: "剑意压制 / 严谨自律的学生会长",
    emblem: "◆",
    description: "严谨自律的学生会长。凭借冷静的判断与强大的统率力掌控战局，通过各种限制手段打乱敌人的节奏。无论是阻止行动还是干扰计划，她都能让对手在她制定的规则下战斗。",
    quote: "「不准违反规则！」——黑泽黛雅",
    stars: 4,
    rating: { atk: 4, def: 4, spd: 2 },
  },
  "上原步梦": {
    no: "NO.05",
    role: "成长护盾 / 温柔而坚定的追梦者",
    emblem: "♥",
    description: "温柔而坚定的追梦者。她总能在保护自己的同时积蓄力量，将不安化为前进的勇气。通过不断强化自身建立优势，并在关键时刻给予敌人沉重一击。",
    quote: "「只要继续向前，我一定能做到。」——上原步梦",
    stars: 4,
    rating: { atk: 3, def: 4, spd: 4 },
  },
  "矢泽妮可": {
    no: "NO.06",
    role: "随机爆发 / 永不认输的偶像明星",
    emblem: "★",
    description: "永不认输的偶像明星。她的战斗风格正如舞台上的表演一样充满惊喜与变数。没人能预测她下一次攻击会有怎样的结果，但当幸运女神站在她这边时，她将爆发出无人能及的破坏力。",
    quote: "「最闪耀的偶像，当然是妮可啦！」——矢泽妮可",
    stars: 5,
    rating: { atk: 5, def: 2, spd: 5 },
  },
};

const SELECT_STAT_ROWS = [
  { key: "atk", label: "攻击力", max: 30 },
  { key: "def", label: "防御", max: 16 },
  { key: "spd", label: "速度", max: 30 },
];

const state = {
  player: null,
  ai: null,
  mode: null,
  selectPhase: null,
  tournament: null,
  custom: null,
  pendingCharacterConfirmation: null,
  pendingSkinSelection: null,
  selectedPreviewName: "唐可可",
  round: 0,
  pendingActions: null,
  logPages: [],
  currentLogPage: 0,
  narrationQueue: [],
  narrationTimer: null,
  currentDamageTotal: 0,
  currentHealTotal: 0,
  gameOver: false,
  waitingForPlayer: false,
};

const elements = {
  modeScreen: document.querySelector("#mode-screen"),
  selectScreen: document.querySelector("#select-screen"),
  skinScreen: document.querySelector("#skin-screen"),
  battleScreen: document.querySelector("#battle-screen"),
  selectTitle: document.querySelector("#select-title"),
  selectStatus: document.querySelector("#select-status"),
  skinTitle: document.querySelector("#skin-title"),
  skinStatus: document.querySelector("#skin-status"),
  skinGrid: document.querySelector("#skin-grid"),
  selectionEmblem: document.querySelector("#selection-emblem"),
  selectionProfileName: document.querySelector("#selection-profile-name"),
  selectionProfileNumber: document.querySelector("#selection-profile-number"),
  selectionProfileRole: document.querySelector("#selection-profile-role"),
  selectionProfileDesc: document.querySelector("#selection-profile-desc"),
  selectionProfileQuote: document.querySelector("#selection-profile-quote"),
  selectionStars: document.querySelector("#selection-stars"),
  selectionStatBars: document.querySelector("#selection-stat-bars"),
  selectionSkillDetailBtn: document.querySelector("#selection-skill-detail-btn"),
  characterConfirmModal: document.querySelector("#character-confirm-modal"),
  characterConfirmTitle: document.querySelector("#character-confirm-title"),
  characterConfirmClose: document.querySelector("#character-confirm-close"),
  characterConfirmArt: document.querySelector("#confirm-character-art"),
  characterConfirmName: document.querySelector("#confirm-character-name"),
  characterConfirmStats: document.querySelector("#confirm-character-stats"),
  characterConfirmSkill: document.querySelector("#confirm-character-skill"),
  characterConfirmText: document.querySelector("#character-confirm-text"),
  characterConfirmBack: document.querySelector("#character-confirm-back"),
  characterConfirmOk: document.querySelector("#character-confirm-ok"),
  skillDetailModal: document.querySelector("#skill-detail-modal"),
  skillDetailClose: document.querySelector("#skill-detail-close"),
  skillDetailTitle: document.querySelector("#skill-detail-title"),
  skillDetailIcon: document.querySelector("#skill-detail-icon"),
  skillDetailName: document.querySelector("#skill-detail-name"),
  skillDetailText: document.querySelector("#skill-detail-text"),
  singleModeBtn: document.querySelector("#single-mode-btn"),
  tournamentModeBtn: document.querySelector("#tournament-mode-btn"),
  customModeBtn: document.querySelector("#custom-mode-btn"),
  backModeBtn: document.querySelector("#back-mode-btn"),
  backCharacterBtn: document.querySelector("#back-character-btn"),
  matchTitle: document.querySelector("#match-title"),
  roundStatus: document.querySelector("#round-status"),
  battleNarration: document.querySelector("#battle-narration"),
  playerAvatar: document.querySelector("#player-avatar"),
  playerFullArt: document.querySelector("#player-full-art"),
  playerStage: document.querySelector(".stage-player"),
  playerName: document.querySelector("#player-name"),
  playerHpText: document.querySelector("#player-hp-text"),
  playerHpFill: document.querySelector("#player-hp-fill"),
  playerMpFill: document.querySelector("#player-mp-fill"),
  playerAtk: document.querySelector("#player-atk"),
  playerDef: document.querySelector("#player-def"),
  playerSpd: document.querySelector("#player-spd"),
  playerCrystal: document.querySelector("#player-crystal"),
  playerMagicCrystals: document.querySelector("#player-magic-crystals"),
  playerStatus: document.querySelector("#player-status"),
  playerSkill: document.querySelector("#player-skill"),
  aiAvatar: document.querySelector("#ai-avatar"),
  aiFullArt: document.querySelector("#ai-full-art"),
  aiStage: document.querySelector(".stage-ai"),
  aiName: document.querySelector("#ai-name"),
  aiHpText: document.querySelector("#ai-hp-text"),
  aiHpFill: document.querySelector("#ai-hp-fill"),
  aiMpFill: document.querySelector("#ai-mp-fill"),
  aiAtk: document.querySelector("#ai-atk"),
  aiDef: document.querySelector("#ai-def"),
  aiSpd: document.querySelector("#ai-spd"),
  aiCrystal: document.querySelector("#ai-crystal"),
  aiMagicCrystals: document.querySelector("#ai-magic-crystals"),
  aiStatus: document.querySelector("#ai-status"),
  aiSkill: document.querySelector("#ai-skill"),
  resultBanner: document.querySelector("#result-banner"),
  tournamentModal: document.querySelector("#tournament-modal"),
  tournamentModalTitle: document.querySelector("#tournament-modal-title"),
  tournamentResultImage: document.querySelector("#tournament-result-image"),
  tournamentModalText: document.querySelector("#tournament-modal-text"),
  viewLogBtn: document.querySelector("#view-log-btn"),
  continueTournamentBtn: document.querySelector("#continue-tournament-btn"),
  tournamentLogActions: document.querySelector("#tournament-log-actions"),
  continueAfterLogBtn: document.querySelector("#continue-after-log-btn"),
  attackBtn: document.querySelector("#attack-btn"),
  defendBtn: document.querySelector("#defend-btn"),
  skillBtn: document.querySelector("#skill-btn"),
  ultimateBtn: document.querySelector("#ultimate-btn"),
  restartBtn: document.querySelector("#restart-btn"),
  battleHomeBtn: document.querySelector("#battle-home-btn"),
  logPrevBtn: document.querySelector("#log-prev-btn"),
  logNextBtn: document.querySelector("#log-next-btn"),
  logPageLabel: document.querySelector("#log-page-label"),
  roundActions: document.querySelector("#round-actions"),
  roundNumberDisplay: document.querySelector("#round-number-display"),
  battleCommentary: document.querySelector("#battle-commentary"),
  battleLog: document.querySelector("#battle-log"),
};

document.querySelectorAll("[data-character]").forEach((button) => {
  button.addEventListener("click", () => handleCharacterClick(button.dataset.character));
  button.addEventListener("mouseenter", () => updateSelectionPreview(button.dataset.character));
  button.addEventListener("focus", () => updateSelectionPreview(button.dataset.character));
});

elements.singleModeBtn.addEventListener("click", startSingleMode);
elements.tournamentModeBtn.addEventListener("click", startTournamentMode);
elements.customModeBtn.addEventListener("click", startCustomMode);
elements.backModeBtn.addEventListener("click", resetToMode);
elements.backCharacterBtn.addEventListener("click", backToCharacterSelection);
elements.characterConfirmClose.addEventListener("click", closeCharacterConfirmation);
elements.characterConfirmBack.addEventListener("click", closeCharacterConfirmation);
elements.characterConfirmOk.addEventListener("click", confirmCharacterSelection);
elements.selectionSkillDetailBtn.addEventListener("click", () => openSkillDetail(state.selectedPreviewName));
elements.skillDetailClose.addEventListener("click", closeSkillDetail);
elements.attackBtn.addEventListener("click", () => submitPlayerAction("attack"));
elements.defendBtn.addEventListener("click", () => submitPlayerAction("defend"));
elements.skillBtn.addEventListener("click", () => submitPlayerAction("skill"));
elements.ultimateBtn.addEventListener("click", () => submitPlayerAction("ultimate"));
elements.restartBtn.addEventListener("click", resetToSelection);
elements.battleHomeBtn.addEventListener("click", resetToMode);
elements.logPrevBtn.addEventListener("click", () => showLogPage(state.currentLogPage - 1));
elements.logNextBtn.addEventListener("click", () => showLogPage(state.currentLogPage + 1));
elements.viewLogBtn.addEventListener("click", viewCurrentTournamentLog);
elements.continueTournamentBtn.addEventListener("click", continueTournament);
elements.continueAfterLogBtn.addEventListener("click", continueTournament);

hydrateCharacterCards();
updateSelectionPreview(state.selectedPreviewName);

function hydrateCharacterCards() {
  document.querySelectorAll("[data-character]").forEach((button, index) => {
    const name = button.dataset.character;
    const profile = CHARACTER_PROFILES[name];
    const character = BASE_CHARACTERS[name];
    if (!profile || !character) return;

    const theme = CARD_THEMES[name];
    if (theme) {
      button.style.setProperty("--card-accent", theme.accent);
    }

    button.innerHTML = `
      <span class="select-card-number">${profile.no.replace("NO.", "") || String(index + 1).padStart(2, "0")}</span>
      <img class="character-avatar" src="${AVATARS[name]}" alt="${name}头像">
      <span class="character-name">${name}</span>
      <span class="select-card-role">${profile.role.split(" / ")[0]}</span>
    `;
  });
}

function updateSelectionPreview(name) {
  const profile = CHARACTER_PROFILES[name];
  const character = BASE_CHARACTERS[name];
  if (!profile || !character) return;

  state.selectedPreviewName = name;
  elements.selectionEmblem.textContent = profile.emblem;
  elements.selectionProfileName.textContent = name;
  elements.selectionProfileNumber.textContent = profile.no;
  elements.selectionProfileRole.textContent = profile.role;
  elements.selectionProfileDesc.textContent = profile.description;
  elements.selectionProfileQuote.textContent = profile.quote;
  elements.selectionSkillDetailBtn.style.setProperty("--skill-icon", `url("${getActionImage({ name }, "skill")}")`);
  elements.selectionStars.innerHTML = `${"★".repeat(profile.stars)}${"☆".repeat(5 - profile.stars)}`;
  elements.selectionStatBars.innerHTML = SELECT_STAT_ROWS.map((row) => {
    const rawValue = character[row.key];
    const ratingValue = profile.rating[row.key];
    const width = Math.min(100, Math.round((rawValue / row.max) * 100));
    return `
      <div class="selection-stat-row">
        <span>${row.label}</span>
        <div class="selection-stat-track"><i style="width:${width}%"></i></div>
        <strong>${rawValue}</strong>
        <small>${"■".repeat(ratingValue)}${"□".repeat(5 - ratingValue)}</small>
      </div>
    `;
  }).join("");

  document.querySelectorAll("[data-character]").forEach((button) => {
    button.classList.toggle("is-previewed", button.dataset.character === name);
  });
}

function openSkillDetail(name) {
  const profile = CHARACTER_PROFILES[name];
  if (!profile) return;

  elements.skillDetailTitle.textContent = `${name}：技能详情`;
  elements.skillDetailIcon.src = getActionImage({ name }, "skill") || AVATARS[name];
  elements.skillDetailIcon.alt = `${name}技能图标`;
  elements.skillDetailName.textContent = `${profile.role.split(" / ")[0]} · ${name}`;
  elements.skillDetailText.textContent = SKILL_DETAILS[name];
  elements.skillDetailModal.classList.remove("hidden");
}

function closeSkillDetail() {
  elements.skillDetailModal.classList.add("hidden");
}

function startSingleMode() {
  closeCharacterConfirmation();
  state.mode = "single";
  state.selectPhase = "single-select";
  state.tournament = null;
  elements.modeScreen.classList.add("hidden");
  elements.selectScreen.classList.remove("hidden");
  elements.skinScreen.classList.add("hidden");
  elements.battleScreen.classList.add("hidden");
  elements.selectTitle.textContent = "单场决胜：选择角色";
  elements.selectStatus.textContent = "请选择你的角色，AI会随机选择另一名角色。";
  renderCharacterSelection();
}

function startTournamentMode() {
  closeCharacterConfirmation();
  const names = getCharacterNames();
  const systemBan = names[Math.floor(Math.random() * names.length)];

  state.mode = "tournament";
  state.selectPhase = "tournament-ban";
  state.tournament = {
    systemBan,
    playerBan: null,
    playerName: null,
    opponents: [],
    currentMatchIndex: 0,
    wins: 0,
  };

  elements.modeScreen.classList.add("hidden");
  elements.selectScreen.classList.remove("hidden");
  elements.skinScreen.classList.add("hidden");
  elements.battleScreen.classList.add("hidden");
  elements.selectTitle.textContent = "锦标赛：玩家Ban人";
  elements.selectStatus.textContent = `系统已Ban：${systemBan}。请选择1名角色Ban掉。`;
  renderCharacterSelection();
}

function startCustomMode() {
  closeCharacterConfirmation();
  state.mode = "custom";
  state.selectPhase = "custom-player";
  state.tournament = null;
  state.custom = {
    playerName: null,
  };

  elements.modeScreen.classList.add("hidden");
  elements.selectScreen.classList.remove("hidden");
  elements.skinScreen.classList.add("hidden");
  elements.battleScreen.classList.add("hidden");
  elements.selectTitle.textContent = "指定对战：选择玩家角色";
  elements.selectStatus.textContent = "请选择你的出战角色。";
  renderCharacterSelection();
}

function handleCharacterClick(name) {
  if (state.mode === "single") {
    openCharacterConfirmation(name, "single");
    return;
  }

  if (state.mode === "custom" && state.custom) {
    if (state.selectPhase === "custom-player") {
      openCharacterConfirmation(name, "custom-player");
      return;
    }

    if (state.selectPhase === "custom-ai") {
      if (name === state.custom.playerName) return;
      startBattle(state.custom.playerName, name, state.custom.playerSkin);
    }

    return;
  }

  if (state.mode !== "tournament" || !state.tournament) return;

  if (state.selectPhase === "tournament-ban") {
    if (name === state.tournament.systemBan) return;

    state.tournament.playerBan = name;
    state.selectPhase = "tournament-select";
    elements.selectTitle.textContent = "锦标赛：选择角色";
    elements.selectStatus.textContent = `系统Ban：${state.tournament.systemBan}；玩家Ban：${name}。请选择你的出战角色。`;
    renderCharacterSelection();
    return;
  }

  if (state.selectPhase === "tournament-select") {
    const banned = [state.tournament.systemBan, state.tournament.playerBan];
    if (banned.includes(name)) return;

    openCharacterConfirmation(name, "tournament-select");
  }
}

function openCharacterConfirmation(characterName, flow) {
  const character = BASE_CHARACTERS[characterName];
  state.pendingCharacterConfirmation = { characterName, flow };
  elements.characterConfirmTitle.textContent = "确认角色";
  elements.characterConfirmArt.src = FULL_ARTS[characterName] || AVATARS[characterName];
  elements.characterConfirmArt.alt = `${characterName}预览`;
  elements.characterConfirmName.textContent = characterName;
  elements.characterConfirmStats.textContent = `基础属性：HP ${character.maxHp} / ATK ${character.atk} / DEF ${character.def} / SPD ${character.spd}`;
  elements.characterConfirmSkill.textContent = SKILL_DETAILS[characterName];
  elements.characterConfirmText.textContent = `是否确定选择${characterName}？`;
  elements.characterConfirmModal.classList.remove("hidden");
}

function closeCharacterConfirmation() {
  state.pendingCharacterConfirmation = null;
  elements.characterConfirmModal.classList.add("hidden");
}

function confirmCharacterSelection() {
  if (!state.pendingCharacterConfirmation) return;

  const { characterName, flow } = state.pendingCharacterConfirmation;
  state.pendingCharacterConfirmation = null;
  elements.characterConfirmModal.classList.add("hidden");
  openSkinSelection(characterName, flow);
}

function openSkinSelection(characterName, flow) {
  state.pendingSkinSelection = { characterName, flow };
  elements.selectScreen.classList.add("hidden");
  elements.skinScreen.classList.remove("hidden");
  elements.battleScreen.classList.add("hidden");
  elements.skinTitle.textContent = `${characterName}：选择皮肤`;
  elements.skinStatus.textContent = characterName === "上原步梦"
    ? "请选择默认皮肤或玫瑰礼装。"
    : "当前仅默认皮肤可使用，其他皮肤敬请期待。";
  renderSkinSelection(characterName);
}

function renderSkinSelection(characterName) {
  elements.skinGrid.innerHTML = "";
  const skins = SKINS[characterName] || [];

  skins.forEach((skin) => {
    const button = document.createElement("button");
    button.className = "skin-card";
    button.type = "button";
    button.disabled = Boolean(skin.disabled);
    button.innerHTML = `
      <img class="skin-preview" src="${skin.preview}" alt="${characterName}${skin.name}">
      <span class="skin-copy">
        <span class="character-name">${skin.name}</span>
        <strong>${characterName}</strong>
        <span class="skin-tag">${skin.status}</span>
      </span>
    `;

    if (!skin.disabled) {
      button.addEventListener("click", () => chooseSkin(skin.id));
    }

    elements.skinGrid.appendChild(button);
  });
}

function chooseSkin(skinId) {
  if (!state.pendingSkinSelection) return;

  const { characterName, flow } = state.pendingSkinSelection;
  state.pendingSkinSelection = null;

  if (flow === "single") {
    startBattle(characterName, null, skinId);
    return;
  }

  if (flow === "custom-player" && state.custom) {
    state.custom.playerName = characterName;
    state.custom.playerSkin = skinId;
    state.selectPhase = "custom-ai";
    elements.skinScreen.classList.add("hidden");
    elements.selectScreen.classList.remove("hidden");
    elements.selectTitle.textContent = "指定对战：指定AI角色";
    elements.selectStatus.textContent = `玩家角色：${characterName}。请选择AI使用的角色。`;
    renderCharacterSelection();
    return;
  }

  if (flow === "tournament-select" && state.tournament) {
    const banned = [state.tournament.systemBan, state.tournament.playerBan];
    state.tournament.playerName = characterName;
    state.tournament.playerSkin = skinId;
    state.tournament.opponents = shuffle(getCharacterNames().filter((name) => {
      return !banned.includes(name) && name !== characterName;
    }));
    state.tournament.currentMatchIndex = 0;
    state.tournament.wins = 0;
    startTournamentMatch();
  }
}

function backToCharacterSelection() {
  state.pendingSkinSelection = null;
  elements.skinScreen.classList.add("hidden");
  elements.selectScreen.classList.remove("hidden");
}

function renderCharacterSelection() {
  let firstEnabledName = null;

  document.querySelectorAll("[data-character]").forEach((button) => {
    const name = button.dataset.character;
    let disabled = false;
    let label = "";

    if (state.mode === "tournament" && state.tournament) {
      if (name === state.tournament.systemBan) {
        disabled = true;
        label = "系统Ban";
      } else if (name === state.tournament.playerBan) {
        disabled = true;
        label = "玩家Ban";
      }
    } else if (state.mode === "custom" && state.selectPhase === "custom-ai" && state.custom) {
      if (name === state.custom.playerName) {
        disabled = true;
        label = "玩家角色";
      }
    }

    button.disabled = disabled;
    button.classList.toggle("is-banned", disabled);
    button.classList.toggle("is-disabled", disabled);
    button.dataset.lockLabel = label;

    if (!disabled && !firstEnabledName) {
      firstEnabledName = name;
    }
  });

  const selectedButton = document.querySelector(`[data-character="${state.selectedPreviewName}"]`);
  if (!selectedButton || selectedButton.disabled) {
    updateSelectionPreview(firstEnabledName || getCharacterNames()[0]);
  } else {
    updateSelectionPreview(state.selectedPreviewName);
  }
}

function getCharacterNames() {
  return Object.keys(BASE_CHARACTERS);
}

function shuffle(items) {
  const result = [...items];

  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }

  return result;
}

function resetToMode() {
  clearNarrationQueue();
  state.mode = null;
  state.selectPhase = null;
  state.tournament = null;
  state.custom = null;
  state.pendingCharacterConfirmation = null;
  state.pendingSkinSelection = null;
  state.selectedPreviewName = "唐可可";
  state.player = null;
  state.ai = null;
  elements.modeScreen.classList.remove("hidden");
  elements.selectScreen.classList.add("hidden");
  elements.skinScreen.classList.add("hidden");
  elements.battleScreen.classList.add("hidden");
  elements.characterConfirmModal.classList.add("hidden");
  elements.skillDetailModal.classList.add("hidden");
  elements.tournamentModal.classList.add("hidden");
  elements.tournamentLogActions.classList.add("hidden");
  elements.resultBanner.classList.add("hidden");
  document.querySelectorAll("[data-character]").forEach((button) => {
    button.disabled = false;
    button.classList.remove("is-banned", "is-disabled");
    button.dataset.lockLabel = "";
  });
  updateSelectionPreview(state.selectedPreviewName);
}

function cloneCharacter(name, controller, skinId = "default") {
  const fighter = {
    ...BASE_CHARACTERS[name],
    controller,
    skinId,
    defending: false,
    magicCrystal: 0,
    fireSoul: 0,
    iceSoul: 0,
    swordIntent: 0,
    transformedGuardDef: 0,
    guardShieldPerRound: 0,
    nicoChainUsedThisRound: false,
    shield: 0,
    actionTurnsSinceMp: 0,
    spriteState: "idle",
  };

  if (name === "唐可可") {
    fighter.spd = 37;
  }

  return fighter;
}

function startBattle(playerName, forcedAiName = null, playerSkin = "default") {
  clearNarrationQueue();
  closeCharacterConfirmation();
  const aiPool = Object.keys(BASE_CHARACTERS).filter((name) => name !== playerName);
  const aiName = forcedAiName || aiPool[Math.floor(Math.random() * aiPool.length)];
  state.player = cloneCharacter(playerName, "player", playerSkin);
  state.ai = cloneCharacter(aiName, "ai");
  state.round = 0;
  state.pendingActions = null;
  state.logPages = [];
  state.currentLogPage = 0;
  state.gameOver = false;
  state.waitingForPlayer = false;

  elements.modeScreen.classList.add("hidden");
  elements.selectScreen.classList.add("hidden");
  elements.skinScreen.classList.add("hidden");
  elements.battleScreen.classList.remove("hidden");
  elements.characterConfirmModal.classList.add("hidden");
  elements.resultBanner.classList.add("hidden");
  elements.resultBanner.classList.remove("tournament-win");
  elements.resultBanner.innerHTML = "";
  elements.tournamentLogActions.classList.add("hidden");
  elements.tournamentModal.classList.add("hidden");
  setTournamentResultImage(null);
  elements.battleLog.innerHTML = "";
  setNarration("解说：双方登场，战斗即将开始。");

  createLogPage("战斗开始");
  addLog(`${getBattleIntroTitle()}AI选择了${state.ai.name}。\n双方每回合先同时选择行动，再按速度结算。`);
  startRound();
}

function resetToSelection() {
  clearNarrationQueue();
  if (state.mode === "tournament") {
    resetToMode();
    return;
  }

  state.player = null;
  state.ai = null;
  state.pendingCharacterConfirmation = null;
  state.pendingSkinSelection = null;
  state.round = 0;
  state.pendingActions = null;
  state.logPages = [];
  state.currentLogPage = 0;
  state.gameOver = false;
  state.waitingForPlayer = false;
  elements.selectScreen.classList.remove("hidden");
  elements.skinScreen.classList.add("hidden");
  elements.battleScreen.classList.add("hidden");
  elements.characterConfirmModal.classList.add("hidden");
  elements.skillDetailModal.classList.add("hidden");
}

function startTournamentMatch() {
  const tournament = state.tournament;
  const opponent = tournament.opponents[tournament.currentMatchIndex];
  elements.tournamentModal.classList.add("hidden");

  if (!opponent) {
    showTournamentWin();
    return;
  }

  startBattle(tournament.playerName, opponent, tournament.playerSkin);
}

function getBattleIntroTitle() {
  if (state.mode === "custom") {
    return "指定对战开始！";
  }

  if (state.mode !== "tournament" || !state.tournament) {
    return "V0.04战斗开始！";
  }

  return `锦标赛第${state.tournament.currentMatchIndex + 1}/3战开始！`;
}

function startRound() {
  if (state.gameOver) return;

  state.round += 1;
  [state.player, state.ai].forEach((fighter) => {
    if (fighter.hp > 0) setSpriteState(fighter, "idle");
    fighter.nicoChainUsedThisRound = false;
    if (fighter.guardShieldPerRound > 0 && fighter.hp > 0) {
      fighter.shield += fighter.guardShieldPerRound;
      addLog(`${fighter.name}的守护转化生效，获得${fighter.guardShieldPerRound}点护盾，当前护盾${fighter.shield}。`);
    }
    convertMagicCrystalToMp(fighter);
  });
  state.pendingActions = {
    player: null,
    ai: chooseAiAction(state.ai),
  };

  createLogPage(`第${state.round}回合`, state.round === 1);
  addLog(`第${state.round}回合开始。`, state.round === 1);
  if (state.round > 1) {
    showLogPage(state.logPages.length - 2);
  }
  state.waitingForPlayer = true;
  elements.roundStatus.textContent = "请选择本回合行动，AI已同时做出选择。";
  elements.roundActions.textContent = "本回合行动：等待选择";
  setNarration(`解说：第${state.round}回合开始，${state.player.name}正在思考本回合的行动。`);
  render();
}

function submitPlayerAction(action) {
  if (state.gameOver || !state.waitingForPlayer) return;
  if (action === "skill" && state.player.mp < getSkillCost(state.player)) {
    addLog(`${state.player.name}MP不足，无法释放技能。`);
    return;
  }
  if (action === "ultimate" && state.player.mp < getUltimateCost(state.player)) {
    addLog(`${state.player.name}MP不足，无法释放必杀技。`);
    return;
  }
  if (action === "ultimate" && state.player.name === "唐可可" && state.player.hp <= 5) {
    addLog(`${state.player.name}生命值不足，无法支付绝命一刺的5点生命值。`);
    return;
  }

  state.pendingActions.player = action;
  state.waitingForPlayer = false;
  elements.roundStatus.textContent = `你选择了${ACTION_LABELS[action]}，正在结算本回合。`;
  revealRoundActions();
  render();
  window.setTimeout(resolveRound, SHORT_COMMENTARY_DURATION_MS);
}

function revealRoundActions() {
  const playerAction = ACTION_LABELS[state.pendingActions.player] || "-";
  const aiAction = ACTION_LABELS[state.pendingActions.ai] || "-";
  const playerWord = getCommentaryActionWord(state.pendingActions.player);
  const aiWord = getCommentaryActionWord(state.pendingActions.ai);
  const text = `${state.player.name}-${playerAction}。${state.ai.name}-${aiAction}。`;
  elements.roundActions.textContent = text;
  setBattleCommentary(`${state.player.name}选择${playerWord}，AI${state.ai.name}选择${aiWord}。`, true);
  addLog(`本回合行动：${text}`);
  narrate(`第${state.round}回合开始，玩家操作的${state.player.name}选择了${playerAction}！AI的${state.ai.name}选择了${aiAction}。`);
}

function resolveRound() {
  if (state.gameOver || !state.pendingActions) return;

  const actors = [state.player, state.ai].sort((left, right) => getEffectiveSpd(right) - getEffectiveSpd(left));
  applyDefensiveStances();

  const processActor = (index) => {
    if (state.gameOver) return;
    if (index >= actors.length) {
      finishRoundResolution();
      return;
    }

    const actor = actors[index];
    if (actor.hp <= 0) {
      processActor(index + 1);
      return;
    }

    const target = actor === state.player ? state.ai : state.player;
    const action = state.pendingActions[actor.controller];
    const actionDelay = action === "defend" ? 180 : 320;
    const holdDelay = action === "defend" ? SHORT_COMMENTARY_DURATION_MS : COMMENTARY_DURATION_MS;
    setBattleCommentary(getActionCommentary(actor, target, action, index === 0), true);

    window.setTimeout(() => {
      prepareStageAction(actor, target, action);
      state.currentDamageTotal = 0;
      state.currentHealTotal = 0;
      performAction(actor, target, action);
      recoverMp(actor);
      tickActionPassives(actor);
      render();
      setBattleCommentary(getDamageCommentary(actor, target, action, state.currentDamageTotal, state.currentHealTotal), true);
      checkGameOver();

      window.setTimeout(() => {
        clearStageAction();
        if (!state.gameOver) {
          resetFighterSpriteAfterAction(actor);
          resetFighterSpriteAfterAction(target);
          render();
        }
      }, Math.min(900, holdDelay));

      window.setTimeout(() => {
        if (!state.gameOver) {
          processActor(index + 1);
        }
      }, holdDelay);
    }, actionDelay);
  };

  processActor(0);
}

function finishRoundResolution() {
  if (!state.gameOver) {
    setBattleCommentary("回合结束，状态效果开始结算。");
    settleSoulDamage();
    checkGameOver();
  }

  clearRoundDefenses();
  state.pendingActions = null;

  if (!state.gameOver) {
    render();
    window.setTimeout(() => {
      setBattleCommentary("");
      startRound();
    }, COMMENTARY_DURATION_MS);
  }
}

function applyDefensiveStances() {
  [state.player, state.ai].forEach((fighter) => {
    if (state.pendingActions[fighter.controller] !== "defend") return;

    fighter.defending = true;
    setSpriteState(fighter, "defend");
    addLog(`${fighter.name}本回合采取防御姿态。`, { image: getActionImage(fighter, "defend") });
    gainMagicCrystal(fighter, 1);
  });
  render();
}

function chooseAiAction(actor) {
  const target = actor === state.player ? state.ai : state.player;
  const hpRate = actor.hp / actor.maxHp;

  if (actor.mp >= getUltimateCost(actor)) {
    if (actor.name === "南小鸟" && (hpRate <= 0.7 || target.hp <= 24)) return "ultimate";
    if (actor.name === "唐可可" && actor.hp > 5 && target.hp <= 34) return "ultimate";
    if (actor.name === "上原步梦" && actor.def >= 6 && Math.random() < 0.55) return "ultimate";
    if (actor.name === "小原鞠莉" && Math.random() < 0.58) return "ultimate";
    if (actor.name === "矢泽妮可" && Math.random() < 0.6) return "ultimate";
    if (actor.name === "黑泽黛雅" && (target.hp <= 32 || Math.random() < 0.45)) return "ultimate";
  }

  if (actor.mp >= getSkillCost(actor)) {
    if (actor.name === "南小鸟" && Math.random() < (hpRate <= 0.55 ? 0.65 : 0.18)) return "skill";
    if (actor.name === "唐可可" && Math.random() < (hpRate <= 0.45 ? 0.62 : 0.34)) return "skill";
    if (actor.name === "小原鞠莉" && Math.random() < (target.fireSoul <= 0 ? 0.62 : 0.25)) return "skill";
    if (actor.name === "上原步梦" && Math.random() < (actor.shield <= 8 || hpRate <= 0.65 ? 0.62 : 0.2)) return "skill";
    if (actor.name === "黑泽黛雅" && Math.random() < 0.5) return "skill";
    if (actor.name === "矢泽妮可" && Math.random() < 0.48) return "skill";
  }

  return Math.random() < 0.68 ? "attack" : "defend";
}

function performAction(actor, target, action) {
  if (action === "attack") {
    normalAttack(actor, target);
  } else if (action === "defend") {
    setSpriteState(actor, "defend");
    narrate(`${getSideLabel(actor)}的${actor.name}选择了防御，摆出了防御姿态。`);
    addLog(`${actor.name}维持防御姿态。`, { image: getActionImage(actor, "defend") });
  } else if (action === "skill") {
    useSkill(actor, target);
  } else if (action === "ultimate") {
    useUltimate(actor, target);
  }

  render();
}

function normalAttack(actor, target) {
  setSpriteState(actor, "attack");
  const actorAtk = getEffectiveAtk(actor);
  const damage = Math.max(1, actorAtk - target.def);
  const targetDefended = target.defending;
  const result = receiveDamage(target, damage, { source: actor });
  if (actor.name === "黑泽黛雅") {
    applySwordIntent(actor, target);
  }
  narrate(`${getSideLabel(actor)}的${actor.name}选择了攻击！${getSideLabel(target)}的${target.name}${targetDefended ? "正在防御" : "并没有防御"}，攻击造成${result.finalDamage}伤害。`);
  addLog(`${actor.name}选择了攻击！\n${formatDamageCalculation(actor, target, result, { actorAtk })}${actor.name === "黑泽黛雅" ? `\n${target.name}剑意${target.swordIntent}/3` : ""}\n${target.name}剩余${target.hp}HP`, { image: getActionImage(actor, "attack") });
}

function useSkill(actor, target, options = {}) {
  setSpriteState(actor, "attack");
  const cost = options.free ? 0 : getSkillCost(actor);
  if (!spendMp(actor, cost, "技能")) return;

  if (actor.name === "南小鸟") {
    const result = dealScaledDamage(actor, target, 1.4);
    const beforeHeal = actor.hp;
    actor.hp = Math.min(actor.maxHp, actor.hp + Math.floor(result.hpDamage * 0.4));
    const healed = actor.hp - beforeHeal;
    state.currentHealTotal += healed;
    showHealFloat(actor, healed);
    addLog(`${actor.name}使用治愈之羽！\n${formatDamageCalculation(actor, target, result, { actorAtk: result.actorAtk, multiplierText: "140%" })}\n恢复${healed}生命\n${actor.name}当前${actor.hp}HP\n${target.name}剩余${target.hp}HP`, { image: getActionImage(actor, "skill") });
    return;
  }

  if (actor.name === "唐可可") {
    const actorAtk = getEffectiveAtk(actor);
    const hits = [1, 2].map((hitIndex) => {
      const critical = Math.random() < 0.3;
      const baseDamage = Math.max(1, actorAtk - target.def);
      const result = receiveDamage(target, critical ? baseDamage * 2 : baseDamage, { source: actor });
      return { hitIndex, result, critical };
    });
    addLog(`${actor.name}使用幸运连击！\n第1击：${formatDamageCalculation(actor, target, hits[0].result, { actorAtk, multiplierText: hits[0].critical ? "100%×暴击" : "100%" })}\n第2击：${formatDamageCalculation(actor, target, hits[1].result, { actorAtk, multiplierText: hits[1].critical ? "100%×暴击" : "100%" })}\n${target.name}剩余${target.hp}HP`, { image: getActionImage(actor, "skill") });
    return;
  }

  if (actor.name === "小原鞠莉") {
    const result = dealScaledDamage(actor, target, 1.3);
    target.fireSoul = Math.min(9, target.fireSoul + 2);
    addLog(`${actor.name}使用烈焰爆裂！\n${formatDamageCalculation(actor, target, result, { actorAtk: result.actorAtk, multiplierText: "130%" })}\n${target.name}获得火凤之魂+2（${target.fireSoul}层）\n${target.name}剩余${target.hp}HP`, { image: getActionImage(actor, "skill") });
    return;
  }

  if (actor.name === "上原步梦") {
    actor.def += 1;
    actor.shield += 10;
    addLog(`${actor.name}使用粉色守护！\nDEF +1，当前DEF ${actor.def}\n获得10点护盾，当前护盾${actor.shield}。`, { image: getActionImage(actor, "skill") });
    return;
  }

  if (actor.name === "黑泽黛雅") {
    actor.def = Math.max(0, actor.def - 1);
    target.def = Math.max(0, target.def - 1);
    const result = dealScaledDamage(actor, target, 1.4);
    applySwordIntent(actor, target);
    addLog(`${actor.name}使用居合斩！\n双方DEF -1（${actor.name}:${actor.def}，${target.name}:${target.def}）\n${formatDamageCalculation(actor, target, result, { actorAtk: result.actorAtk, multiplierText: "140%" })}\n${target.name}剑意${target.swordIntent}/3\n${target.name}剩余${target.hp}HP`, { image: getActionImage(actor, "skill") });
    return;
  }

  if (actor.name === "矢泽妮可") {
    useNicoSmile(actor, target, false);
    if (target.hp > 0 && !options.free && !actor.nicoChainUsedThisRound && Math.random() < 0.25) {
      actor.nicoChainUsedThisRound = true;
      addLog(`${actor.name}的偶像连发触发！额外释放一次妮可的微笑。`);
      useNicoSmile(actor, target, true);
    }
  }
}

function useUltimate(actor, target) {
  setSpriteState(actor, "attack");
  const cost = getUltimateCost(actor);
  if (!spendMp(actor, cost, "必杀技")) return;

  if (actor.name === "南小鸟") {
    const result = receiveDamage(target, 18, { source: actor, ignoreDefense: true, ignoreShield: true, ignoreSwordIntent: true });
    const beforeHeal = actor.hp;
    actor.hp = Math.min(actor.maxHp, actor.hp + 18);
    state.currentHealTotal += actor.hp - beforeHeal;
    showHealFloat(actor, actor.hp - beforeHeal);
    addLog(`${actor.name}使用奇迹之羽！\n无视DEF吸取${target.name}18点生命\n${actor.name}恢复${actor.hp - beforeHeal}生命\n${target.name}剩余${target.hp}HP`, { image: getActionImage(actor, "ultimate") });
    return;
  }

  if (actor.name === "唐可可") {
    actor.hp = Math.max(0, actor.hp - 5);
    const actorAtk = getEffectiveAtk(actor);
    const effectiveDef = Math.max(0, target.def - 3);
    const damage = Math.max(1, Math.floor(actorAtk * 1.5) - effectiveDef);
    const result = receiveDamage(target, damage, { source: actor });
    let executeText = "";
    if (target.hp > 0 && target.hp <= 12) {
      target.hp = 0;
      executeText = `\n${target.name}生命低于斩杀线，被直接斩杀！`;
    }
    addLog(`${actor.name}使用绝命一刺！\n支付5点生命，${actor.name}剩余${actor.hp}HP\n攻击前${target.name}DEF视为${effectiveDef}\n${formatDamageCalculation(actor, target, result, { actorAtk, multiplierText: "150%" })}${executeText}\n${target.name}剩余${target.hp}HP`, { image: getActionImage(actor, "ultimate") });
    return;
  }

  if (actor.name === "上原步梦") {
    const recordedDef = actor.def;
    actor.transformedGuardDef = recordedDef;
    actor.guardShieldPerRound = Math.floor(recordedDef * 0.5);
    actor.atk += Math.floor(recordedDef / 3);
    actor.def = 0;
    addLog(`${actor.name}使用守护转化！\n记录DEF ${recordedDef}，DEF变为0\nATK +${Math.floor(recordedDef / 3)}，当前ATK ${actor.atk}\n之后每回合开始获得${actor.guardShieldPerRound}点护盾。`, { image: getActionImage(actor, "ultimate") });
    return;
  }

  if (actor.name === "小原鞠莉") {
    const result = dealScaledDamage(actor, target, 1.5);
    target.iceSoul = Math.min(9, target.iceSoul + 3);
    addLog(`${actor.name}使用极寒审判！\n${formatDamageCalculation(actor, target, result, { actorAtk: result.actorAtk, multiplierText: "150%" })}\n${target.name}获得冰晶之魂+3（${target.iceSoul}层）\n${target.name}剩余${target.hp}HP`, { image: getActionImage(actor, "ultimate") });
    return;
  }

  if (actor.name === "矢泽妮可") {
    actor.shield += 10;
    const roll = Math.random();
    const multiplier = roll < 0.4 ? 2.0 : 2.5;
    const result = dealScaledDamage(actor, target, multiplier);
    addLog(`${actor.name}使用妮可妮可妮！\n获得10点护盾，当前护盾${actor.shield}\n强化技能倍率${Math.round(multiplier * 100)}%\n${formatDamageCalculation(actor, target, result, { actorAtk: result.actorAtk, multiplierText: `${Math.round(multiplier * 100)}%` })}\n${target.name}剩余${target.hp}HP`, { image: getActionImage(actor, "ultimate") });
    return;
  }

  if (actor.name === "黑泽黛雅") {
    const success = Math.random() < 0.5;
    const result = receiveDamage(target, 28, { source: actor, ignoreDefense: success, ignoreShield: success, ignoreSwordIntent: success });
    let recoil = "";
    if (!success && target.hp > 0) {
      actor.hp = Math.max(0, actor.hp - 9);
      recoil = `\n天陨斩失败反噬，${actor.name}失去9点生命，剩余${actor.hp}HP。`;
    }
    addLog(`${actor.name}使用天陨斩！\n结果：${success ? "成功，造成28点真实伤害" : "失败，造成28点伤害"}\n${formatDamageResult(result)}${recoil}\n${target.name}剩余${target.hp}HP`, { image: getActionImage(actor, "ultimate") });
  }
}

function useNicoSmile(actor, target, free) {
  const roll = Math.random();
  const multiplier = roll < 0.3 ? 1.3 : roll < 0.7 ? 1.5 : 1.8;
  const result = dealScaledDamage(actor, target, multiplier);
  addLog(`${actor.name}${free ? "额外" : ""}使用妮可的微笑！\n倍率${Math.round(multiplier * 100)}%\n${formatDamageCalculation(actor, target, result, { actorAtk: result.actorAtk, multiplierText: `${Math.round(multiplier * 100)}%` })}\n${target.name}剩余${target.hp}HP`, { image: getActionImage(actor, "skill") });
}

function getEffectiveAtk(actor) {
  let atk = actor.atk;

  if (actor.name === "南小鸟" && actor.hp / actor.maxHp <= 0.5) {
    atk += 3;
  }

  if (actor.name === "上原步梦" && actor.shield > 0) {
    atk += 4;
  }

  return Math.max(1, atk);
}

function getEffectiveSpd(actor) {
  let spd = actor.spd;

  if (actor.name === "南小鸟" && actor.hp / actor.maxHp > 0.5) {
    spd += 3;
  }

  return spd;
}

function setNarration(text, clearQueue = true) {
  if (clearQueue) {
    clearNarrationQueue();
  }
  if (!elements.battleNarration) return;
  elements.battleNarration.textContent = text;
}

function narrate(text) {
  return;
  state.narrationQueue.push(`解说：${text}`);
  playNextNarration();
}

function playNextNarration() {
  if (!elements.battleNarration) return;
  if (state.narrationTimer || state.narrationQueue.length === 0) return;

  elements.battleNarration.textContent = state.narrationQueue.shift();
  state.narrationTimer = window.setTimeout(() => {
    state.narrationTimer = null;
    playNextNarration();
  }, 3000);
}

function clearNarrationQueue() {
  state.narrationQueue = [];
  if (state.narrationTimer) {
    window.clearTimeout(state.narrationTimer);
    state.narrationTimer = null;
  }
}

function getNarrationWaitTime() {
  const activeMessageCount = state.narrationTimer ? 1 : 0;
  return (state.narrationQueue.length + activeMessageCount) * 3000 + 300;
}

function getSideLabel(fighter) {
  return fighter.controller === "player" ? "玩家操作" : "AI";
}

function receiveDamage(target, incomingDamage, options = {}) {
  const defended = target.defending && !options.ignoreDefense;
  const swordMultiplier = options.ignoreSwordIntent ? 1 : 1 + (target.swordIntent || 0) * 0.05;
  const swordAdjustedDamage = Math.max(1, Math.floor(incomingDamage * swordMultiplier));
  const afterDefense = defended ? Math.floor(swordAdjustedDamage * 0.5) : swordAdjustedDamage;
  const shieldBefore = target.shield;
  const shieldBlocked = options.ignoreShield ? 0 : Math.min(target.shield, afterDefense);
  const hpDamage = afterDefense - shieldBlocked;

  target.shield -= shieldBlocked;
  target.hp = Math.max(0, target.hp - hpDamage);
  if (afterDefense > 0) {
    setSpriteState(target, "hit");
    showDamageFloat(target, hpDamage);
    state.currentDamageTotal += hpDamage;
  }

  const shieldBroken = shieldBefore > 0 && target.shield === 0 && shieldBlocked > 0;
  let counterDamage = 0;

  if (shieldBroken && target.name === "上原步梦" && options.source && options.source.hp > 0) {
    counterDamage = 8;
    options.source.hp = Math.max(0, options.source.hp - counterDamage);
    setSpriteState(options.source, "hit");
    showDamageFloat(options.source, counterDamage);
  }

  return {
    incomingDamage,
    swordAdjustedDamage,
    swordMultiplier,
    finalDamage: afterDefense,
    hpDamage,
    shieldBlocked,
    shieldBroken,
    counterDamage,
    defended,
  };
}

function formatDamageResult(result) {
  const parts = [`造成${result.finalDamage}伤害`];
  if (result.swordMultiplier > 1) parts.push(`剑意增伤${Math.round((result.swordMultiplier - 1) * 100)}%`);
  if (result.defended) parts.push("防御减伤生效");
  if (result.shieldBlocked > 0) parts.push(`护盾吸收${result.shieldBlocked}`);
  if (result.counterDamage > 0) parts.push(`护盾破碎反伤${result.counterDamage}真实伤害`);
  if (result.hpDamage !== result.finalDamage) parts.push(`HP损失${result.hpDamage}`);
  return parts.join("，");
}

function formatDamageCalculation(actor, target, result, options = {}) {
  const parts = [
    `${actor.name}本回合攻击力${options.actorAtk ?? getEffectiveAtk(actor)}`,
    `${target.name}防御为${target.def}`,
  ];

  if (options.multiplierText) {
    parts.push(`技能倍率${options.multiplierText}`);
  }

  parts.push(`基础伤害${result.incomingDamage}`);

  if (result.swordMultiplier > 1) {
    parts.push(`剑意后伤害${result.swordAdjustedDamage}`);
  }

  if (result.defended) {
    parts.push(`防御后伤害${result.finalDamage}`);
  }

  if (result.shieldBlocked > 0) {
    parts.push(`护盾吸收${result.shieldBlocked}`);
  }

  parts.push(`造成了${result.hpDamage}生命值`);

  if (result.counterDamage > 0) {
    parts.push(`护盾破碎反伤${result.counterDamage}真实伤害`);
  }

  return parts.join("，");
}

function dealScaledDamage(actor, target, multiplier) {
  const actorAtk = getEffectiveAtk(actor);
  const damage = Math.max(1, Math.floor(actorAtk * multiplier) - target.def);
  const result = receiveDamage(target, damage, { source: actor });
  result.actorAtk = actorAtk;
  return result;
}

function applySwordIntent(actor, target) {
  if (actor.name !== "黑泽黛雅") return;
  const before = target.swordIntent || 0;
  target.swordIntent = Math.min(3, before + 1);
}

function getSkillCost(actor) {
  if (actor.name === "唐可可" || actor.name === "矢泽妮可") return 2;
  return 1;
}

function getUltimateCost(actor) {
  if (actor.name === "唐可可" || actor.name === "小原鞠莉" || actor.name === "矢泽妮可") return 3;
  return 4;
}

function spendMp(actor, amount, label) {
  if (amount <= 0) return true;
  if (actor.mp < amount) {
    addLog(`${actor.name}MP不足，无法释放${label}。`);
    return false;
  }

  actor.mp -= amount;
  addLog(`${actor.name}消耗${amount}MP，当前MP ${actor.mp}/${MAX_MP}。`);
  convertMagicCrystalToMp(actor);
  return true;
}

function recoverMp(actor) {
  actor.actionTurnsSinceMp += 1;

  if (actor.actionTurnsSinceMp < MP_RECOVERY_TURNS) return;

  actor.actionTurnsSinceMp = 0;

  if (actor.mp >= MAX_MP) {
    addLog(`${actor.name}MP已满。`);
    return;
  }

  actor.mp += 1;
  addLog(`${actor.name}经过${MP_RECOVERY_TURNS}个行动回合，恢复1MP（${actor.mp}/${MAX_MP}）。`);
  convertMagicCrystalToMp(actor);
}

function gainMagicCrystal(actor, amount) {
  actor.magicCrystal = Math.min(MAX_MAGIC_CRYSTAL, actor.magicCrystal + amount);
  addLog(`${actor.name}防御获得${amount}点魔法水晶（${actor.magicCrystal}/${MAX_MAGIC_CRYSTAL}）。`);
  convertMagicCrystalToMp(actor);
}

function convertMagicCrystalToMp(actor) {
  if (actor.magicCrystal < MAX_MAGIC_CRYSTAL || actor.mp >= MAX_MP) return;

  actor.magicCrystal = 0;
  actor.mp += 1;
  addLog(`${actor.name}的2点魔法水晶转化为1MP（${actor.mp}/${MAX_MP}）。`);
}

function tickActionPassives(actor) {
  if (actor.name === "唐可可") {
    const beforeSpd = actor.spd;
    actor.spd = Math.max(13, actor.spd - 3);
    if (actor.spd !== beforeSpd) {
      addLog(`${actor.name}的极速冲刺衰减，速度降至${actor.spd}。`);
    }
  }

}

function settleSoulDamage() {
  [state.player, state.ai].forEach((fighter) => {
    if (fighter.hp <= 0) return;
    let total = 0;
    const lines = [];
    const hadFire = fighter.fireSoul > 0;
    const hadIce = fighter.iceSoul > 0;

    if (hadFire) {
      total += 5;
      fighter.fireSoul -= 1;
      lines.push(`火凤之魂造成5点真实伤害，剩余${fighter.fireSoul}层`);
    }

    if (hadIce) {
      total += 8;
      fighter.iceSoul -= 1;
      lines.push(`冰晶之魂造成8点真实伤害，剩余${fighter.iceSoul}层`);
    }

    if (hadFire && hadIce) {
      total += 2;
      lines.push("冰火共鸣额外造成2点真实伤害");
    }

    if (total <= 0) return;

    const result = receiveDamage(fighter, total, { ignoreDefense: true, ignoreShield: true, ignoreSwordIntent: true });
    addLog(`${fighter.name}的冰火之魂结算！\n${lines.join("\n")}\n${formatDamageResult(result)}\n${fighter.name}剩余${fighter.hp}HP`);
  });
}

function clearRoundDefenses() {
  [state.player, state.ai].forEach((fighter) => {
    if (state.pendingActions[fighter.controller] === "defend") {
      fighter.defending = false;
    }
  });
}

function checkGameOver() {
  const loser = [state.player, state.ai].find((fighter) => fighter.hp <= 0);
  if (!loser) return false;

  state.gameOver = true;
  state.waitingForPlayer = false;
  setSpriteState(loser, "defeat");
  const playerWon = loser === state.ai;

  if (state.mode === "tournament" && state.tournament) {
    handleTournamentBattleEnd(playerWon);
    render();
    return true;
  }

  setResultBanner(playerWon ? "胜利！" : "失败！", getResultImage(playerWon ? "victory" : "defeat"));
  elements.roundStatus.textContent = playerWon ? "战斗结束：胜利！" : "战斗结束：失败！";
  addLog(playerWon ? "胜利！" : "失败！");
  render();
  return true;
}

function handleTournamentBattleEnd(playerWon) {
  if (!playerWon) {
    showTournamentLoss();
    addLog("锦标赛失败。");
    return;
  }

  state.tournament.wins += 1;
  addLog(`锦标赛第${state.tournament.wins}场胜利！${state.player.name}恢复至满HP。`);

  if (state.tournament.wins >= 3) {
    showTournamentWin();
    return;
  }

  state.tournament.currentMatchIndex += 1;
  showTournamentRoundWin();
}

function showTournamentRoundWin() {
  setResultBanner(`第${state.tournament.wins}场胜利！`, getResultImage("victory"));
  elements.resultBanner.classList.remove("tournament-win");
  elements.roundStatus.textContent = `锦标赛第${state.tournament.wins}场胜利。`;
  elements.tournamentModalTitle.textContent = "本轮胜利！";
  setTournamentResultImage(getResultImage("victory"));
  elements.tournamentModalText.textContent = `你已经赢下第${state.tournament.wins}场。可以先查看本场日志，或继续挑战下一个对手。`;
  elements.tournamentModal.classList.remove("hidden");
  narrate(`${state.player.name}赢下了本轮战斗！下一场对手正在等待。`);
  disableActionButtons();
}

function viewCurrentTournamentLog() {
  elements.tournamentModal.classList.add("hidden");
  elements.tournamentLogActions.classList.remove("hidden");
  showLogPage(Math.max(0, state.logPages.length - 1));
}

function continueTournament() {
  elements.tournamentModal.classList.add("hidden");
  elements.tournamentLogActions.classList.add("hidden");
  startTournamentMatch();
}

function showTournamentLoss() {
  setResultBanner("真可惜，下次再来吧", getResultImage("defeat"));
  elements.resultBanner.classList.remove("tournament-win");
  elements.roundStatus.textContent = "锦标赛结束：真可惜，下次再来吧";
  disableActionButtons();
}

function showTournamentWin() {
  setResultBanner("👑 Win!", getResultImage("victory"));
  elements.resultBanner.classList.add("tournament-win");
  elements.roundStatus.textContent = "锦标赛三连胜！";
  addLog("锦标赛三连胜！Win!");
  disableActionButtons();
}

function setResultBanner(message, imageSrc = null) {
  elements.resultBanner.innerHTML = "";
  const content = document.createElement("div");
  content.className = "result-banner-content";

  if (imageSrc) {
    const image = document.createElement("img");
    image.className = "result-stamp";
    image.src = imageSrc;
    image.alt = message;
    content.appendChild(image);
  }

  const text = document.createElement("span");
  text.textContent = message;
  content.appendChild(text);
  elements.resultBanner.appendChild(content);
  elements.resultBanner.classList.remove("hidden");
}

function setTournamentResultImage(imageSrc) {
  if (!elements.tournamentResultImage) return;

  if (!imageSrc) {
    elements.tournamentResultImage.classList.add("hidden");
    elements.tournamentResultImage.removeAttribute("src");
    elements.tournamentResultImage.alt = "";
    return;
  }

  elements.tournamentResultImage.src = imageSrc;
  elements.tournamentResultImage.alt = "本轮胜利";
  elements.tournamentResultImage.classList.remove("hidden");
}

function getActionImage(actor, action) {
  if (action === "ultimate") {
    if (actor.skinId && actor.skinId !== "default") {
      const skinUltimate = SKIN_ULTIMATE_IMAGES[actor.name]?.[actor.skinId];
      if (skinUltimate) return skinUltimate;
    }

    return ULTIMATE_IMAGES[actor.name] || ACTION_IMAGES[actor.name]?.skill || null;
  }

  if (actor.skinId && actor.skinId !== "default") {
    const skinImage = SKIN_ACTION_IMAGES[actor.name]?.[actor.skinId]?.[action];
    if (skinImage) return skinImage;
  }

  return ACTION_IMAGES[actor.name]?.[action] || null;
}

function getResultImage(result) {
  if (!state.player) return null;
  if (state.player.skinId && state.player.skinId !== "default") {
    const skinImage = SKIN_RESULT_IMAGES[state.player.name]?.[state.player.skinId]?.[result];
    if (skinImage) return skinImage;
  }

  return RESULT_IMAGES[state.player.name]?.[result] || null;
}

function getFighterFullArt(fighter) {
  const sprites = BATTLE_SPRITES[fighter.name];
  if (sprites) {
    return sprites[fighter.spriteState] || sprites.idle;
  }

  if (fighter.skinId && fighter.skinId !== "default") {
    const skinArt = SKIN_FULL_ARTS[fighter.name]?.[fighter.skinId];
    if (skinArt) return skinArt;
  }

  return FULL_ARTS[fighter.name] || AVATARS[fighter.name];
}

function setSpriteState(fighter, spriteState) {
  if (!fighter || !BATTLE_SPRITES[fighter.name]) return;
  fighter.spriteState = BATTLE_SPRITES[fighter.name][spriteState] ? spriteState : "idle";
}

function getStageElement(fighter) {
  if (!fighter) return null;
  return fighter.controller === "player" ? elements.playerStage : elements.aiStage;
}

function setBattleCommentary(text, isHtml = false) {
  if (!elements.battleCommentary) return;
  if (isHtml) {
    elements.battleCommentary.innerHTML = text || "";
    return;
  }
  elements.battleCommentary.textContent = text || "";
}

function getCommentaryActionWord(action) {
  if (action === "attack") return "攻击";
  if (action === "defend") return "防御";
  if (action === "skill") return "<span class=\"commentary-skill\">技能</span>";
  if (action === "ultimate") return "<span class=\"commentary-ultimate\">必杀技</span>";
  return "行动";
}

function getActionCommentary(actor, target, action, firstAction) {
  if (action === "defend") {
    return `${actor.name}防御。`;
  }

  if (action === "attack") return `${actor.name}攻击！`;
  if (action === "skill") return `${actor.name}使用<span class="commentary-skill">技能</span>！`;
  if (action === "ultimate") return `${actor.name}使用了<span class="commentary-ultimate">必杀技</span>！！！`;
  return `${actor.name}行动。`;
}

function getDamageCommentary(actor, target, action, damageTotal, healTotal) {
  if (action === "defend") return `${actor.name}防御。`;
  if (healTotal > 0) {
    return `${actor.name}使用<span class="commentary-skill">技能</span>，回复了<span class="commentary-heal">${healTotal}</span>点生命值。`;
  }
  if (action === "attack") {
    return damageTotal > 0 ? `${actor.name}攻击！造成了-${damageTotal}伤害。` : `${actor.name}攻击！`;
  }
  if (action === "skill") {
    return damageTotal > 0
      ? `${actor.name}使用<span class="commentary-skill">技能</span>，造成了-${damageTotal}伤害。`
      : `${actor.name}使用<span class="commentary-skill">技能</span>。`;
  }
  if (action === "ultimate") {
    return damageTotal > 0
      ? `${actor.name}使用了<span class="commentary-ultimate">必杀技</span>！！！造成了-${damageTotal}伤害。`
      : `${actor.name}使用了<span class="commentary-ultimate">必杀技</span>！！！`;
  }
  if (damageTotal > 0) {
    return `${actor.name}造成了-${damageTotal}伤害。`;
  }
  return `${actor.name}行动。`;
}

function prepareStageAction(actor, target, action) {
  clearStageAction();
  if (action === "defend") {
    setSpriteState(actor, "defend");
    render();
    return;
  }

  setSpriteState(actor, "attack");
  const actorStage = getStageElement(actor);
  if (actorStage && BATTLE_SPRITES[actor.name]) {
    actorStage.classList.add("is-attacking");
  }
  render();
}

function clearStageAction() {
  [elements.playerStage, elements.aiStage].forEach((stage) => {
    if (!stage) return;
    stage.classList.remove("is-attacking", "is-hit");
  });
}

function resetFighterSpriteAfterAction(fighter) {
  if (!fighter || !BATTLE_SPRITES[fighter.name]) return;
  if (fighter.hp <= 0) {
    setSpriteState(fighter, "defeat");
    return;
  }
  setSpriteState(fighter, fighter.defending ? "defend" : "idle");
}

function showDamageFloat(target, amount) {
  if (!amount || amount <= 0) return;
  const stage = getStageElement(target);
  if (!stage) return;

  stage.classList.add("is-hit");
  const damage = document.createElement("span");
  damage.className = "damage-float";
  damage.textContent = `-${amount}`;
  stage.appendChild(damage);

  window.setTimeout(() => {
    damage.remove();
    stage.classList.remove("is-hit");
  }, 950);
}

function showHealFloat(target, amount) {
  if (!amount || amount <= 0) return;
  const stage = getStageElement(target);
  if (!stage) return;

  const heal = document.createElement("span");
  heal.className = "heal-float";
  heal.textContent = `+${amount}`;
  stage.appendChild(heal);

  window.setTimeout(() => {
    heal.remove();
  }, 1700);
}

function disableActionButtons() {
  elements.attackBtn.disabled = true;
  elements.defendBtn.disabled = true;
  elements.skillBtn.disabled = true;
  elements.ultimateBtn.disabled = true;
}

function render() {
  if (!state.player || !state.ai) return;

  if (elements.matchTitle) {
    elements.matchTitle.textContent = `${state.player.name} vs ${state.ai.name}`;
  }
  if (elements.roundNumberDisplay) {
    elements.roundNumberDisplay.textContent = Math.max(1, state.round);
  }
  renderFighter("player", state.player);
  renderFighter("ai", state.ai);

  const canAct = state.waitingForPlayer && !state.gameOver;
  elements.attackBtn.disabled = !canAct;
  elements.defendBtn.disabled = !canAct;
  elements.skillBtn.disabled = !canAct || state.player.mp < getSkillCost(state.player);
  elements.ultimateBtn.disabled = !canAct
    || state.player.mp < getUltimateCost(state.player)
    || (state.player.name === "唐可可" && state.player.hp <= 5);
  elements.ultimateBtn.style.setProperty("--ultimate-icon", `url("${getActionImage(state.player, "ultimate")}")`);
}

function renderFighter(prefix, fighter) {
  elements[`${prefix}Avatar`].src = AVATARS[fighter.name];
  elements[`${prefix}Avatar`].alt = `${fighter.name}头像`;
  elements[`${prefix}FullArt`].src = getFighterFullArt(fighter);
  elements[`${prefix}FullArt`].alt = `${fighter.name}全身照`;
  elements[`${prefix}FullArt`].classList.toggle("is-pixel-sprite", Boolean(BATTLE_SPRITES[fighter.name]));
  elements[`${prefix}FullArt`].classList.toggle("skin-rose", fighter.name === "上原步梦" && fighter.skinId === "rose");
  applyCardTheme(prefix, fighter.name);
  elements[`${prefix}Name`].textContent = fighter.name;
  elements[`${prefix}HpText`].textContent = `${fighter.hp} / ${fighter.maxHp} HP`;
  elements[`${prefix}HpFill`].style.width = `${Math.max(0, (fighter.hp / fighter.maxHp) * 100)}%`;
  elements[`${prefix}MpFill`].style.width = `${Math.max(0, (fighter.mp / MAX_MP) * 100)}%`;
  const effectiveAtk = getEffectiveAtk(fighter);
  const effectiveSpd = getEffectiveSpd(fighter);
  elements[`${prefix}Atk`].textContent = effectiveAtk === fighter.atk ? fighter.atk : `${fighter.atk} (${effectiveAtk})`;
  elements[`${prefix}Def`].textContent = fighter.def;
  elements[`${prefix}Spd`].textContent = effectiveSpd === fighter.spd ? fighter.spd : `${fighter.spd} (${effectiveSpd})`;
  elements[`${prefix}Crystal`].textContent = `${fighter.mp}/${MAX_MP}`;
  renderMagicCrystals(prefix, fighter);
  elements[`${prefix}Status`].textContent = getStatusText(fighter);
  elements[`${prefix}Skill`].textContent = SKILL_DETAILS[fighter.name];
}

function renderMagicCrystals(prefix, fighter) {
  const container = elements[`${prefix}MagicCrystals`];
  if (!container) return;

  container.title = MAGIC_CRYSTAL_TOOLTIP;
  container.setAttribute("aria-label", MAGIC_CRYSTAL_TOOLTIP);
  [...container.children].forEach((pip, index) => {
    pip.classList.toggle("is-filled", index < fighter.magicCrystal);
    pip.title = MAGIC_CRYSTAL_TOOLTIP;
  });
}

function applyCardTheme(prefix, name) {
  const panel = document.querySelector(`.${prefix}-panel`);
  const theme = CARD_THEMES[name];
  if (!panel || !theme) return;

  panel.style.setProperty("--card-accent", theme.accent);
  panel.style.setProperty("--card-soft", theme.soft);
  panel.style.setProperty("--card-dark", theme.dark);
}

function getStatusText(fighter) {
  const statuses = [];
  if (fighter.defending) statuses.push("防御");
  if (fighter.shield > 0) statuses.push(`护盾${fighter.shield}`);
  if (fighter.fireSoul > 0) statuses.push(`火凤${fighter.fireSoul}`);
  if (fighter.iceSoul > 0) statuses.push(`冰晶${fighter.iceSoul}`);
  if (fighter.swordIntent > 0) statuses.push(`剑意${fighter.swordIntent}`);
  if (fighter.guardShieldPerRound > 0) statuses.push(`守护转化${fighter.guardShieldPerRound}`);
  if (fighter.magicCrystal > 0) statuses.push(`魔晶${fighter.magicCrystal}`);
  if (fighter.name === "南小鸟") statuses.push(fighter.hp / fighter.maxHp > 0.5 ? "逆境之羽:速" : "逆境之羽:攻");
  return statuses.length > 0 ? statuses.join(" / ") : "正常";
}

function createLogPage(title, autoShow = true) {
  state.logPages.push({ title, entries: [] });
  if (autoShow) {
    state.currentLogPage = state.logPages.length - 1;
    renderLogPage();
  }
}

function showLogPage(index) {
  if (index < 0 || index >= state.logPages.length) return;

  state.currentLogPage = index;
  renderLogPage();
}

function addLog(text, options = true) {
  const autoShow = typeof options === "boolean" ? options : options.autoShow ?? true;
  const image = typeof options === "boolean" ? null : options.image || null;

  if (state.logPages.length === 0) {
    createLogPage("战斗日志");
  }

  state.logPages[state.logPages.length - 1].entries.push({ text, image });
  if (autoShow) {
    state.currentLogPage = state.logPages.length - 1;
  }
  renderLogPage();
}

function renderLogPage() {
  const page = state.logPages[state.currentLogPage];
  elements.battleLog.innerHTML = "";

  if (!page) {
    elements.logPageLabel.textContent = "-";
    elements.logPrevBtn.disabled = true;
    elements.logNextBtn.disabled = true;
    return;
  }

  page.entries.forEach((entryData) => {
    const text = typeof entryData === "string" ? entryData : entryData.text;
    const imageSrc = typeof entryData === "string" ? null : entryData.image;
    const entry = document.createElement("div");
    entry.className = `log-entry ${getLogEntryClass(text)}`;

    const textNode = document.createElement("div");
    textNode.className = "log-entry-text";
    textNode.innerHTML = highlightDamageText(text);
    entry.appendChild(textNode);

    if (imageSrc) {
      const image = document.createElement("img");
      image.className = "log-action-image";
      image.src = imageSrc;
      image.alt = text.split("\n")[0];
      entry.appendChild(image);
    }
    elements.battleLog.appendChild(entry);
  });

  elements.logPageLabel.textContent = `${page.title} ${state.currentLogPage + 1}/${state.logPages.length}`;
  elements.logPrevBtn.disabled = state.currentLogPage <= 0;
  elements.logNextBtn.disabled = state.currentLogPage >= state.logPages.length - 1;
  elements.battleLog.scrollTop = elements.battleLog.scrollHeight;
}

function getLogEntryClass(text) {
  if (state.player && text.startsWith(state.player.name)) {
    return "log-entry-player";
  }

  if (state.ai && text.startsWith(state.ai.name)) {
    return "log-entry-ai";
  }

  return "";
}

function highlightDamageText(text) {
  return escapeHtml(text)
    .replace(/(造成了)(\d+)(生命值)/g, (_, prefix, value, suffix) => {
      return `${prefix}<span class="damage-text">-${value}${suffix}</span>`;
    })
    .replace(/(造成|损失|HP损失|护盾破碎反伤)(\d+)(点真实伤害|真实伤害|伤害|HP)?/g, (_, prefix, value, suffix = "") => {
      return `${prefix}<span class="damage-text">-${value}${suffix}</span>`;
    })
    .replace(/(恢复)(\d+)(生命)/g, (_, prefix, value, suffix) => {
      return `${prefix}<span class="heal-text">+${value}${suffix}</span>`;
    });
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&#039;")
    .replaceAll("\n", "<br>");
}
