// ===================== WORD DATA =====================
// roma: 表示用（代表表記）
// alt:  追加で受け付けるローマ字表記（省略可）
// kana: ひらがな（かな入力用）
const WORD_LIST = [
  { jp: "ねこ",         roma: "neko",         kana: "ねこ" },
  { jp: "いぬ",         roma: "inu",          kana: "いぬ" },
  { jp: "さくら",       roma: "sakura",       kana: "さくら" },
  { jp: "やま",         roma: "yama",         kana: "やま" },
  { jp: "かわ",         roma: "kawa",         kana: "かわ" },
  { jp: "うみ",         roma: "umi",          kana: "うみ" },
  { jp: "そら",         roma: "sora",         kana: "そら" },
  { jp: "ほし",         roma: "hoshi",        alt: ["hosi"],                             kana: "ほし" },
  { jp: "つき",         roma: "tsuki",        alt: ["tuki"],                             kana: "つき" },
  { jp: "はな",         roma: "hana",         kana: "はな" },
  { jp: "きのこ",       roma: "kinoko",       kana: "きのこ" },
  { jp: "とけい",       roma: "tokei",        kana: "とけい" },
  { jp: "でんわ",       roma: "denwa",        alt: ["dennwa"],                           kana: "でんわ" },
  { jp: "じてんしゃ",   roma: "jitensha",     alt: ["jitennsya","jitensya","jitennsha"], kana: "じてんしゃ" },
  { jp: "しんかんせん", roma: "shinkansen",   alt: ["sinkansen","shinnkannsenn"],        kana: "しんかんせん" },
  { jp: "にほん",       roma: "nihon",        alt: ["nihonn"],                           kana: "にほん" },
  { jp: "とうきょう",   roma: "toukyou",      alt: ["toukyo"],                           kana: "とうきょう" },
  { jp: "おおさか",     roma: "oosaka",       kana: "おおさか" },
  { jp: "ふじさん",     roma: "fujisan",      alt: ["fujisann"],                         kana: "ふじさん" },
  { jp: "おんがく",     roma: "ongaku",       alt: ["onngaku"],                          kana: "おんがく" },
  { jp: "えいが",       roma: "eiga",         kana: "えいが" },
  { jp: "りょうり",     roma: "ryouri",       alt: ["ryori"],                            kana: "りょうり" },
  { jp: "すし",         roma: "sushi",        alt: ["susi"],                             kana: "すし" },
  { jp: "らーめん",     roma: "raamen",       alt: ["ra-men","ra-menn"],                 kana: "らーめん" },
  { jp: "てんぷら",     roma: "tenpura",      alt: ["tennpura"],                         kana: "てんぷら" },
  { jp: "さむらい",     roma: "samurai",      kana: "さむらい" },
  { jp: "にんじゃ",     roma: "ninja",        alt: ["ninnzya","ninnja","ninjya"],        kana: "にんじゃ" },
  { jp: "まつり",       roma: "matsuri",      alt: ["maturi"],                           kana: "まつり" },
  { jp: "たいよう",     roma: "taiyou",       alt: ["taiyo"],                            kana: "たいよう" },
  { jp: "かみなり",     roma: "kaminari",     kana: "かみなり" },
  { jp: "こうえん",     roma: "kouen",        alt: ["kouenn"],                           kana: "こうえん" },
  { jp: "としょかん",   roma: "toshokan",     alt: ["tosyokann","tosyokan","toshokann"], kana: "としょかん" },
  { jp: "びょういん",   roma: "byouin",       alt: ["byouinn"],                          kana: "びょういん" },
  { jp: "えき",         roma: "eki",          kana: "えき" },
  { jp: "ひこうき",     roma: "hikouki",      kana: "ひこうき" },
  { jp: "くるま",       roma: "kuruma",       kana: "くるま" },
  { jp: "でんしゃ",     roma: "densha",       alt: ["dennsya","densya","dennsha"],       kana: "でんしゃ" },
  { jp: "かいもの",     roma: "kaimono",      kana: "かいもの" },
  { jp: "たべもの",     roma: "tabemono",     kana: "たべもの" },
  { jp: "のみもの",     roma: "nomimono",     kana: "のみもの" },
  { jp: "ともだち",     roma: "tomodachi",    alt: ["tomodati"],                         kana: "ともだち" },
  { jp: "かぞく",       roma: "kazoku",       kana: "かぞく" },
  { jp: "せんせい",     roma: "sensei",       alt: ["sennsei"],                          kana: "せんせい" },
  { jp: "がっこう",     roma: "gakkou",       kana: "がっこう" },
  { jp: "しごと",       roma: "shigoto",      alt: ["sigoto"],                           kana: "しごと" },
  { jp: "やすみ",       roma: "yasumi",       kana: "やすみ" },
  { jp: "あさ",         roma: "asa",          kana: "あさ" },
  { jp: "よる",         roma: "yoru",         kana: "よる" },
  { jp: "あした",       roma: "ashita",       alt: ["asita"],                            kana: "あした" },
  { jp: "きのう",       roma: "kinou",        kana: "きのう" },
  { jp: "くも",         roma: "kumo",         kana: "くも" },
  { jp: "あめ",         roma: "ame",          kana: "あめ" },
  { jp: "ゆき",         roma: "yuki",         kana: "ゆき" },
  { jp: "かぜ",         roma: "kaze",         kana: "かぜ" },
  { jp: "なつ",         roma: "natsu",        alt: ["natu"],                             kana: "なつ" },
  { jp: "ふゆ",         roma: "fuyu",         alt: ["huyu"],                             kana: "ふゆ" },
  { jp: "はる",         roma: "haru",         kana: "はる" },
  { jp: "あき",         roma: "aki",          kana: "あき" },
  { jp: "げんき",       roma: "genki",        alt: ["gennki"],                           kana: "げんき" },
  { jp: "たのしい",     roma: "tanoshii",     alt: ["tanosii"],                          kana: "たのしい" },
];

// ===================== 入力モード =====================
let inputMode = 'roma'; // 'roma' | 'kana'

// ===================== STATE =====================
let mode = 'time';
let timeSetting = 30;
let wordsSetting = 10;

let gameRunning = false;
let gameStarted = false;
let timeLeft = 30;
let timerInterval = null;
let startTime = null;

let wordQueue = [];
let currentWord = null;
let currentIndex = 0;
let activeRoma = '';
let allCandidates = [];

let score = 0;
let wpm = 0;
let missCount = 0;
let correctChars = 0;
let wordsCompleted = 0;
let totalWordsNeeded = 10;

let isComposing = false;

// ===================== 入力モード切替 =====================
function setInputMode(m) {
  inputMode = m;
  document.querySelectorAll('[data-input]').forEach(b => b.classList.remove('active'));
  document.querySelector(`[data-input="${m}"]`).classList.add('active');

  const hint = document.getElementById('input-hint');
  if (m === 'kana') {
    hint.textContent = 'IMEオン → ひらがなで入力';
  } else {
    hint.textContent = 'IMEオフ → ローマ字で入力';
  }
  resetGame();
}

// ===================== MODE SETUP =====================
function setMode(m) {
  mode = m;
  document.querySelectorAll('[data-mode]').forEach(b => b.classList.remove('active'));
  document.querySelector(`[data-mode="${m}"]`).classList.add('active');

  const timeButtons = document.querySelectorAll('[data-time]');
  const wordsButtons = document.querySelectorAll('[data-words]');
  const pw = document.getElementById('progress-wrap');

  if (m === 'time') {
    timeButtons.forEach(b => b.style.opacity = '1');
    wordsButtons.forEach(b => b.style.opacity = '0.3');
    pw.style.display = 'none';
  } else {
    timeButtons.forEach(b => b.style.opacity = '0.3');
    wordsButtons.forEach(b => b.style.opacity = '1');
    pw.style.display = 'block';
  }

  updateStatDisplay();
  resetGame();
}

function setTime(t) {
  timeSetting = t;
  document.querySelectorAll('[data-time]').forEach(b => b.classList.remove('active'));
  document.querySelector(`[data-time="${t}"]`).classList.add('active');
  if (!gameRunning) {
    timeLeft = t;
    document.getElementById('display-time').textContent = t;
  }
  resetGame();
}

function setWords(w) {
  wordsSetting = w;
  document.querySelectorAll('[data-words]').forEach(b => b.classList.remove('active'));
  document.querySelector(`[data-words="${w}"]`).classList.add('active');
  resetGame();
}

function updateStatDisplay() {
  if (mode === 'words') {
    document.getElementById('display-time').textContent = '—';
  } else {
    document.getElementById('display-time').textContent = timeSetting;
  }
}

// ===================== GAME LOGIC =====================
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildQueue(n) {
  const shuffled = shuffle(WORD_LIST);
  const result = [];
  while (result.length < n) result.push(...shuffled);
  return result.slice(0, n);
}

function startGame() {
  resetState();
  gameRunning = true;
  gameStarted = false;

  if (mode === 'time') {
    timeLeft = timeSetting;
    totalWordsNeeded = 999;
    document.getElementById('progress-wrap').style.display = 'none';
    wordQueue = buildQueue(200);
  } else {
    totalWordsNeeded = wordsSetting;
    wordQueue = buildQueue(wordsSetting);
    document.getElementById('progress-wrap').style.display = 'block';
    updateProgress();
  }

  wordsCompleted = 0;
  loadNextWord();
  document.getElementById('typing-input').disabled = false;
  document.getElementById('typing-input').value = '';
  document.getElementById('typing-input').focus();
  document.getElementById('start-btn').textContent = 'PLAYING...';
  document.getElementById('start-btn').disabled = true;

  if (mode === 'time') {
    document.getElementById('display-time').textContent = timeLeft;
    document.getElementById('stat-timer').classList.remove('warn', 'danger');
  }
}

function resetState() {
  score = 0; wpm = 0; missCount = 0; correctChars = 0; wordsCompleted = 0;
  currentIndex = 0; currentWord = null; wordQueue = [];
  activeRoma = ''; allCandidates = [];
  clearInterval(timerInterval); timerInterval = null;
  document.getElementById('display-wpm').textContent = '0';
  document.getElementById('display-score').textContent = '0';
  document.getElementById('display-miss').textContent = '0';
  document.getElementById('display-miss').classList.remove('danger');
  document.getElementById('stat-timer').classList.remove('warn', 'danger');
}

function loadNextWord() {
  if (wordQueue.length === 0) { endGame(); return; }
  currentWord = wordQueue.shift();
  currentIndex = 0;

  if (inputMode === 'roma') {
    allCandidates = [currentWord.roma, ...(currentWord.alt || [])];
    activeRoma = currentWord.roma;
  }

  renderWord();
  renderNextWords();
  document.getElementById('typing-input').value = '';
  document.getElementById('typing-input').classList.remove('error');
}

// ===================== RENDER =====================
function renderWord() {
  document.getElementById('word-japanese').textContent = currentWord.jp;
  const container = document.getElementById('word-romaji');
  container.innerHTML = '';

  const text = inputMode === 'kana' ? currentWord.kana : activeRoma;
  for (let i = 0; i < text.length; i++) {
    const span = document.createElement('span');
    span.className = 'char ' + (i < currentIndex ? 'correct' : i === currentIndex ? 'current' : 'pending');
    span.textContent = text[i];
    container.appendChild(span);
  }
}

function renderNextWords() {
  const next = document.getElementById('next-words');
  next.innerHTML = '';
  wordQueue.slice(0, 4).forEach(w => {
    const span = document.createElement('span');
    span.textContent = w.jp + ' ';
    next.appendChild(span);
  });
}

function updateProgress() {
  const pct = (wordsCompleted / totalWordsNeeded) * 100;
  document.getElementById('progress-bar').style.width = pct + '%';
}

// ===================== INPUT HANDLING =====================

// ---- ローマ字入力 ----
function handleRomaInput(e) {
  if (!gameRunning || isComposing) return;
  const val = e.target.value;

  if (!gameStarted && val.length > 0) {
    gameStarted = true;
    startTime = Date.now();
    if (mode === 'time') startTimer();
    else startStopwatch();
  }

  if (val.length === 0) return;
  const typed = val[val.length - 1].toLowerCase();

  // typedSoFar: これまでに正しく入力した文字列
  // 候補が typedSoFar から始まっていれば、次の1文字を照合できる
  const typedSoFar = activeRoma.slice(0, currentIndex);

  let matched = false;
  for (const cand of allCandidates) {
    if (!cand.startsWith(typedSoFar)) continue;
    if (cand[currentIndex] === typed) {
      activeRoma = cand;
      matched = true;
      break;
    }
  }

  if (matched) {
    currentIndex++;
    correctChars++;
    triggerFlash('correct');
    document.getElementById('typing-input').classList.remove('error');

    if (currentIndex === activeRoma.length) {
      wordComplete();
    } else {
      renderWord();
      e.target.value = '';
    }
    updateWPM();
  } else {
    missCount++;
    document.getElementById('display-miss').textContent = missCount;
    if (missCount >= 5) document.getElementById('display-miss').classList.add('danger');
    triggerFlash('wrong');
    document.getElementById('typing-input').classList.add('error');
    e.target.value = '';
    setTimeout(() => document.getElementById('typing-input').classList.remove('error'), 300);
  }
}

// ---- かな入力（IME確定後） ----
function handleKanaCompositionEnd(e) {
  if (!gameRunning) return;
  const composed = e.data || document.getElementById('typing-input').value;

  if (!gameStarted && composed.length > 0) {
    gameStarted = true;
    startTime = Date.now();
    if (mode === 'time') startTimer();
    else startStopwatch();
  }

  const kana = currentWord.kana;
  let hasError = false;

  for (const ch of composed) {
    if (currentIndex >= kana.length) break;
    if (ch === kana[currentIndex]) {
      currentIndex++;
      correctChars++;
    } else {
      hasError = true;
      missCount++;
      document.getElementById('display-miss').textContent = missCount;
      if (missCount >= 5) document.getElementById('display-miss').classList.add('danger');
    }
  }

  document.getElementById('typing-input').value = '';

  if (hasError) {
    triggerFlash('wrong');
    document.getElementById('typing-input').classList.add('error');
    setTimeout(() => document.getElementById('typing-input').classList.remove('error'), 300);
  }

  if (currentIndex >= kana.length) {
    wordComplete();
  } else {
    triggerFlash('correct');
    renderWord();
  }
  updateWPM();
}

// ---- 共通：単語完了 ----
function wordComplete() {
  const len = inputMode === 'kana' ? currentWord.kana.length : activeRoma.length;
  score += Math.max(10, len * 10);
  wordsCompleted++;
  document.getElementById('display-score').textContent = score;

  if (mode === 'words') {
    updateProgress();
    if (wordsCompleted >= totalWordsNeeded) { endGame(); return; }
  }
  loadNextWord();
}

function handleInput(e) {
  if (inputMode === 'roma') handleRomaInput(e);
}

// ===================== TIMER =====================
function startTimer() {
  timerInterval = setInterval(() => {
    timeLeft--;
    document.getElementById('display-time').textContent = timeLeft;
    const tc = document.getElementById('stat-timer');
    if (timeLeft <= 5) { tc.classList.add('danger'); tc.classList.remove('warn'); }
    else if (timeLeft <= 10) { tc.classList.add('warn'); }
    if (timeLeft <= 0) endGame();
    updateWPM();
  }, 1000);
}

function startStopwatch() {
  timerInterval = setInterval(() => {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    document.getElementById('display-time').textContent = elapsed;
    updateWPM();
  }, 500);
}

function updateWPM() {
  if (!startTime) return;
  const elapsed = (Date.now() - startTime) / 60000;
  if (elapsed < 0.01) return;
  wpm = Math.round((correctChars / 5) / elapsed);
  document.getElementById('display-wpm').textContent = wpm;
}

// ===================== END / RESULT =====================
function endGame() {
  gameRunning = false;
  gameStarted = false;
  clearInterval(timerInterval);
  timerInterval = null;

  document.getElementById('typing-input').disabled = true;
  document.getElementById('start-btn').disabled = false;
  document.getElementById('start-btn').textContent = 'START';

  if (startTime) {
    const elapsed = (Date.now() - startTime) / 60000;
    wpm = elapsed > 0 ? Math.round((correctChars / 5) / elapsed) : 0;
  }

  showResult();
}

function showResult() {
  document.getElementById('result-wpm').textContent = wpm;
  document.getElementById('result-score').textContent = score;
  document.getElementById('result-words').textContent = wordsCompleted;
  document.getElementById('result-miss').textContent = missCount;

  const modeLabel = mode === 'time'
    ? `TIME MODE — ${timeSetting} SECONDS`
    : `WORDS MODE — ${wordsSetting} WORDS`;
  document.getElementById('result-mode-label').textContent = modeLabel;

  const badge = document.getElementById('rank-badge');
  let rank, rankClass;
  if (wpm >= 80) { rank = 'RANK S'; rankClass = 'rank-S'; }
  else if (wpm >= 50) { rank = 'RANK A'; rankClass = 'rank-A'; }
  else if (wpm >= 25) { rank = 'RANK B'; rankClass = 'rank-B'; }
  else { rank = 'RANK C'; rankClass = 'rank-C'; }
  badge.textContent = rank;
  badge.className = 'rank-badge ' + rankClass;

  document.getElementById('result-overlay').classList.add('show');
}

function closeResult() {
  document.getElementById('result-overlay').classList.remove('show');
  document.getElementById('word-japanese').textContent = 'スタートボタンを押してください';
  document.getElementById('word-romaji').innerHTML = '';
  document.getElementById('next-words').innerHTML = '';
}

function resetGame() {
  if (timerInterval) clearInterval(timerInterval);
  gameRunning = false;
  gameStarted = false;
  resetState();
  document.getElementById('typing-input').disabled = true;
  document.getElementById('typing-input').value = '';
  document.getElementById('start-btn').textContent = 'START';
  document.getElementById('start-btn').disabled = false;
  document.getElementById('word-japanese').textContent = 'スタートボタンを押してください';
  document.getElementById('word-romaji').innerHTML = '';
  document.getElementById('next-words').innerHTML = '';

  if (mode === 'time') {
    document.getElementById('display-time').textContent = timeSetting;
    document.getElementById('progress-wrap').style.display = 'none';
  } else {
    document.getElementById('display-time').textContent = '0';
    document.getElementById('progress-wrap').style.display = 'block';
    document.getElementById('progress-bar').style.width = '0%';
  }
  document.getElementById('stat-timer').classList.remove('warn', 'danger');
  document.getElementById('result-overlay').classList.remove('show');
}

function triggerFlash(type) {
  const el = document.getElementById('flash');
  el.className = 'flash';
  void el.offsetWidth;
  el.className = 'flash ' + (type === 'correct' ? 'correct-flash' : 'wrong-flash');
}

// ===================== EVENT LISTENERS =====================
const inputEl = document.getElementById('typing-input');
inputEl.addEventListener('compositionstart', () => { isComposing = true; });
inputEl.addEventListener('compositionend', (e) => {
  isComposing = false;
  if (inputMode === 'kana') handleKanaCompositionEnd(e);
});
inputEl.addEventListener('input', handleInput);
inputEl.addEventListener('keydown', e => {
  if (e.key === 'Escape') resetGame();
});

// ===================== INIT =====================
setMode('time');
setInputMode('roma');
document.querySelectorAll('[data-time]').forEach(b => b.style.opacity = '1');
document.querySelectorAll('[data-words]').forEach(b => b.style.opacity = '0.3');
