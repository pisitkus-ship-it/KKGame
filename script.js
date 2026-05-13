/* ══════════════════════════════════════════════════════════════════
   KZ · KRG ADVENTURE RUN — script.js
   Kazakhstan · Kyrgyzstan  |  22 Jul – 3 Aug 2026
══════════════════════════════════════════════════════════════════ */

/* ─── Snow Particles ─── */
(function () {
  const el = document.getElementById('snow');
  for (let i = 0; i < 35; i++) {
    const s  = document.createElement('span');
    const sz = 2 + Math.random() * 5;
    s.style.cssText =
      `width:${sz}px;height:${sz}px;left:${Math.random()*100}%;` +
      `animation-duration:${5 + Math.random()*10}s;` +
      `animation-delay:${-Math.random()*15}s;` +
      `opacity:${0.3 + Math.random()*0.5}`;
    el.appendChild(s);
  }
})();

/* ══════════════════════════════════════════════════════════════════
   TRIP DATA
   Day 1–9 map กับวันผจญภัยจริง:
   Day 1 = Trip Day 4  (25 Jul)  Charyn Canyon → Saty Village
   Day 2 = Trip Day 5  (26 Jul)  Kaindy Lake → ข้ามด่าน → Karakol
   Day 3 = Trip Day 6  (27 Jul)  Karakol City → Altyn Arashan
   Day 4 = Trip Day 7  (28 Jul)  Ala Kul Lake (3,500m)
   Day 5 = Trip Day 8  (29 Jul)  Seven Bulls Rock → Issyk-Kul
   Day 6 = Trip Day 9  (30 Jul)  Eagle Hunting + Yak Riding
   Day 7 = Trip Day 10 (31 Jul)  Bishkek → ข้ามด่านกลับ Almaty
   Day 8 = Trip Day 11 (1 Aug)   Big Almaty Lake
   Day 9 = Trip Day 12 (2 Aug)   Almaty City Tour → Airport ✈
══════════════════════════════════════════════════════════════════ */
const DAYS = [
  {
    day: 1, date: "Saturday 25 July", country: "🇰🇿 Kazakhstan",
    name: "⛰️ Charyn Canyon",
    sub:  "แกรนด์แคนยอนแห่ง Central Asia",
    sky: "#87CEEB", gr: "#B03020", gr2: "#6A1A10", ltype: "canyon",
    iti: [
      { i: "🕘",  t: "09:00 — ออกจากโรงแรม Almaty ไปกัน!" },
      { i: "🏜️", t: "Charyn Canyon — หุบเขาสีแดงลึกกว่า 150m" },
      { i: "⚫",  t: "Black Canyon — หินภูเขาไฟดำลึกลับ" },
      { i: "💧",  t: "Kolsay Lake — ทะเลสาบสนใสกลางป่า" },
      { i: "🏡",  t: "นอนที่ Saty Village หมู่บ้านชาวคาซัค" },
    ],
    obs: ["🪨 หินหล่น","🦎 กิ้งก่า","💨 พายุทราย","🐍 งูทุ่ง"],
    score: 500,
  },
  {
    day: 2, date: "Sunday 26 July", country: "🇰🇿→🇰🇬 KZ·KG",
    name: "🏔️ Kaindy Lake ✨ วิวตาแตก",
    sub:  "ต้นสนโผล่กลางทะเลสาบแช่แข็ง",
    sky: "#A8D4F0", gr: "#3A7030", gr2: "#1E5010", ltype: "kaindy",
    iti: [
      { i: "✨",  t: "Kaindy Lake — วิวตาแตก! ต้นสนตายโผล่กลางน้ำ" },
      { i: "🍱",  t: "กินข้าวเที่ยง แล้วเดินทางต่อ" },
      { i: "🛂",  t: "ผ่านด่านพรมแดน Kazakhstan → Kyrgyzstan" },
      { i: "🇰🇬", t: "ถึง Kyrgyzstan ประมาณ 16:00" },
      { i: "🏠",  t: "นอนที่ Vavilon Apartment, Karakol (฿1,616)" },
    ],
    obs: ["🌊 สายน้ำเชี่ยว","🛂 ด่านตรวจ","🌲 ต้นสนล้ม","🧊 แผ่นน้ำแข็ง"],
    score: 700,
  },
  {
    day: 3, date: "Monday 27 July", country: "🇰🇬 Kyrgyzstan",
    name: "🏘️ Karakol → ⛺ Altyn Arashan",
    sub:  "นั่งรถโซเวียต UAZ ขึ้นเขา 2,600m",
    sky: "#7AAAC8", gr: "#3A6828", gr2: "#1E4A10", ltype: "forest",
    iti: [
      { i: "☕",  t: "เช้า — เดิน Karakol City เบาๆ นั่งคาเฟ่ก่อน" },
      { i: "🚗",  t: "บ่าย — นั่งรถ UAZ โซเวียตขึ้น Altyn Arashan" },
      { i: "♨️",  t: "Altyn Arashan — น้ำพุร้อนกลางหุบเขา 2,600m" },
      { i: "🏕️", t: "นอนบนเขาคืนแรก หนาวมาก! (Tengri Resorts ฿1,935)" },
    ],
    obs: ["🛻 รถโซเวียตสั่น","🌿 พุ่มหนาม","🐻 หมีสีน้ำตาล","🪵 ท่อนไม้"],
    score: 1000,
  },
  {
    day: 4, date: "Tuesday 28 July", country: "🇰🇬 Kyrgyzstan",
    name: "🏔️ Ala Kul Lake",
    sub:  "ทะเลสาบธารน้ำแข็ง 3,500m เหนือระดับน้ำทะเล",
    sky: "#7AA8C8", gr: "#888", gr2: "#AAA", ltype: "alakul",
    iti: [
      { i: "⛺",  t: "เช้า — Checkout จาก Altyn Arashan" },
      { i: "⬇️", t: "ลงจากเขา Altyn Arashan ก่อน" },
      { i: "🥾",  t: "บ่าย — เดินเขาขึ้น Ala Kul Lake 3,500m" },
      { i: "💙",  t: "ทะเลสาบสีฟ้าเทอร์ควอยซ์ล้อมรอบหิมะ สวยมาก" },
      { i: "❄️",  t: "นอนบนเขาคืนที่ 2 หนาวกว่าเดิม! (Guesthouse Alakol)" },
    ],
    obs: ["❄️ หิมะลื่น","🦅 อินทรี","🗿 หินก้อนใหญ่","🌬️ ลมแรง"],
    score: 1500,
  },
  {
    day: 5, date: "Wednesday 29 July", country: "🇰🇬 Kyrgyzstan",
    name: "🐂 Seven Bulls + 🌊 Issyk-Kul ✨ วิวตาแตก",
    sub:  "ขับเลียบทะเลสาบใหญ่ที่สุดของคีร์กีซ",
    sky: "#3A90C8", gr: "#4A8030", gr2: "#2A5818", ltype: "issykkul",
    iti: [
      { i: "⬇️", t: "เช้า — ลงเขาจาก Ala Kul" },
      { i: "🐂",  t: "Jeti-Oguz (Seven Bulls Rock) — หินแดงรูปวัว 7 ตัว" },
      { i: "🚗",  t: "ขับเลียบ Issyk-Kul Lake — วิวตาแตก!! ใหญ่มาก" },
      { i: "🏕️", t: "นอน Bosogo Yurt Camp, Bokonbayevo (฿1,279)" },
    ],
    obs: ["🌊 คลื่นแรง","🐑 แกะขวาง","💨 ลมกระโชก","🏔️ หินหล่น"],
    score: 2000,
  },
  {
    day: 6, date: "Thursday 30 July", country: "🇰🇬 Kyrgyzstan",
    name: "🦅 Eagle Hunting + 🐃 Yak Riding",
    sub:  "ล่าเหยี่ยว ใส่ชุดพื้นเมือง ขี่ Yak เท่ระเบิด! 😎",
    sky: "#5BA8D9", gr: "#6A9838", gr2: "#3A6818", ltype: "steppe",
    iti: [
      { i: "🦅",  t: "เช้า — ดูการล่าด้วยเหยี่ยว Eagle Hunting (ไม่ใช่ล่าหยก! 😄)" },
      { i: "👘",  t: "ใส่ชุดพื้นเมืองคีร์กีซ ประทับใจมาก" },
      { i: "🐃",  t: "ขี่ Yak พร้อมเหยี่ยวเกาะมือ เท่ระเบิด 😎🤣" },
      { i: "🏙️", t: "เดินทางไป Song Kul หรือ Bishkek" },
      { i: "🏨",  t: "นอน Muras Residence, Bishkek (฿2,003)" },
    ],
    obs: ["🦅 เหยี่ยวโฉบ","🐃 Yak หนี","🏹 ธนูหลง","🌾 หญ้าสูง"],
    score: 2500,
  },
  {
    day: 7, date: "Friday 31 July", country: "🇰🇬→🇰🇿 KG·KZ",
    name: "🛂 Bishkek → 🇰🇿 Almaty",
    sub:  "ข้ามด่านกลับ Kazakhstan",
    sky: "#9BC8E8", gr: "#C8A450", gr2: "#A07030", ltype: "steppe_kz",
    iti: [
      { i: "📦",  t: "Checkout จาก Bishkek" },
      { i: "🛂",  t: "ผ่านด่านพรมแดน Kyrgyzstan → Kazakhstan (Exit 31 July)" },
      { i: "🚌",  t: "นั่งรถกลับ Almaty" },
      { i: "🏨",  t: "Check in Almaty Hotel คืนแรก (ALMATY 1/3)" },
    ],
    obs: ["🛂 ด่านยาว","🚌 รถบัสเตรียม","🌾 สเตปป์กว้าง","💺 ที่นั่งแคบ"],
    score: 2800,
  },
  {
    day: 8, date: "Saturday 1 August", country: "🇰🇿 Kazakhstan",
    name: "💧 Big Almaty Lake",
    sub:  "ทะเลสาบล้อมรอบหิมะ Tian Shan",
    sky: "#78B8E0", gr: "#4A7830", gr2: "#2A5018", ltype: "biglake",
    iti: [
      { i: "🏔️", t: "เช้า — ขึ้นไป Big Almaty Lake" },
      { i: "💧",  t: "ทะเลสาบสีฟ้าเข้มกลางเทือกเขา Tian Shan" },
      { i: "📸",  t: "ถ่ายรูปกับวิวหิมะและทะเลสาบ" },
      { i: "🏨",  t: "กลับ Almaty พักผ่อน (ALMATY 2/3)" },
    ],
    obs: ["🧊 น้ำแข็ง","🐺 หมาป่า","💨 ลมหนาว","🪨 หินร่วง"],
    score: 3200,
  },
  {
    day: 9, date: "Sunday 2 August", country: "🇰🇿 Kazakhstan",
    name: "🌆 Almaty City Tour → ✈️ กลับบ้าน!",
    sub:  "เย็นชม Kok Tobe Sunset แล้วบินคืนนี้!",
    sky: "#F4A236", gr: "#C8A450", gr2: "#906020", ltype: "city",
    iti: [
      { i: "🚶",  t: "เช้า — เดิน Almaty City Tour ชมเมือง" },
      { i: "🚡",  t: "เย็น — Kok Tobe ดู Sunset สวยมาก" },
      { i: "🚿",  t: "กลับโรงแรม อาบน้ำ เก็บกระเป๋า" },
      { i: "🚗",  t: "22:30 — ออกจากโรงแรมไปสนามบิน ALA" },
      { i: "✈️",  t: "XJ865 ALA → DMK บินกลับบ้านคืนนี้เลย!" },
    ],
    obs: ["🚁 เฮลิคอปเตอร์","🌆 ตึกสูง","🛄 กระเป๋า","🏃 รีบขึ้นเครื่อง"],
    score: 5000,
  },
];

/* ══════════════════════════════════════════════════════════════════
   GAME STATE
══════════════════════════════════════════════════════════════════ */
let selectedChar = 'pete';
let curDay = 1;
let gScore = 0;
let frame  = 0;
let dayProg = 0;
let player, obstacles, spd;
let gLoop = null;
let inputReady = false;

const DAY_LEN = 640;   // frames per day before modal triggers

/* ══════════════════════════════════════════════════════════════════
   SCREEN NAVIGATION
══════════════════════════════════════════════════════════════════ */
function showScr(id) {
  document.querySelectorAll('.scr').forEach(s => s.classList.remove('on'));
  document.getElementById(id).classList.add('on');
}

function pickChar(el) {
  document.querySelectorAll('.card').forEach(c => c.classList.remove('sel'));
  el.classList.add('sel');
  selectedChar = el.dataset.char;
}

function showWin() { showScr('s-win'); }

/* ══════════════════════════════════════════════════════════════════
   START / RESTART
══════════════════════════════════════════════════════════════════ */
function startGame() {
  showScr('s-game');
  curDay = 1; gScore = 0; frame = 0; dayProg = 0;
  obstacles = []; spd = 5;
  player = { x: 80, y: 0, vy: 0, gr: true, w: 22, h: 32 };
  updateHUD();
  document.getElementById('gover').classList.remove('on');
  document.getElementById('pf').style.width = '2%';

  // Register input once only
  if (!inputReady) {
    inputReady = true;
    document.addEventListener('keydown', e => {
      if ((e.code === 'Space' || e.code === 'ArrowUp') && player.gr) jump();
    });
    document.getElementById('gc').addEventListener('click', () => {
      if (player.gr) jump();
    });
  }

  if (gLoop) cancelAnimationFrame(gLoop);
  loop();
}

function restartGame() {
  curDay = 1; gScore = 0; frame = 0; dayProg = 0;
  obstacles = []; spd = 5;
  player = { x: 80, y: 0, vy: 0, gr: true, w: 22, h: 32 };
  updateHUD();
  document.getElementById('gover').classList.remove('on');
  document.getElementById('pf').style.width = '2%';
  if (gLoop) cancelAnimationFrame(gLoop);
  loop();
}

function jump() {
  player.vy = -15;
  player.gr = false;
}

/* ══════════════════════════════════════════════════════════════════
   GAME LOOP
══════════════════════════════════════════════════════════════════ */
function loop() {
  frame++; dayProg++; gScore++;

  // Update score display + progress bar
  document.getElementById('hSco').textContent = String(gScore).padStart(4, '0');
  document.getElementById('pf').style.width = Math.min(100, dayProg / DAY_LEN * 100) + '%';

  // End of day → show modal
  if (dayProg >= DAY_LEN) { dayProg = 0; showModal(curDay); return; }

  // Physics
  player.vy += 0.78;
  player.y  += player.vy;
  const GFL = 230 - 48 - player.h;
  if (player.y >= GFL) { player.y = GFL; player.vy = 0; player.gr = true; }

  // Spawn obstacles — interval shortens with each day (more difficult)
  if (frame % Math.max(38, 85 - curDay * 5) === 0) {
    const d    = DAYS[curDay - 1];
    const ob   = d.obs[Math.floor(Math.random() * d.obs.length)];
    const tall = Math.random() > 0.55;
    obstacles.push({ x: 910, y: 230 - 48 - (tall ? 72 : 38), w: 26, h: tall ? 72 : 38, lbl: ob });
  }

  // Move obstacles — speed increases each day
  spd = 4.8 + curDay * 0.52;
  obstacles.forEach(o => o.x -= spd);
  obstacles = obstacles.filter(o => o.x > -60);

  // Collision detection (with forgiveness padding)
  for (const o of obstacles) {
    if (
      player.x + player.w - 5 > o.x + 4 &&
      player.x + 5             < o.x + o.w - 4 &&
      player.y + player.h - 2  > o.y + 4 &&
      player.y + 2              < o.y + o.h - 2
    ) {
      document.getElementById('gover').classList.add('on');
      return;
    }
  }

  renderGame();
  gLoop = requestAnimationFrame(loop);
}

/* ══════════════════════════════════════════════════════════════════
   RENDER GAME FRAME
══════════════════════════════════════════════════════════════════ */
function renderGame() {
  const cv  = document.getElementById('gc');
  const ctx = cv.getContext('2d');
  const W   = cv.width;
  const H   = cv.height;
  const d   = DAYS[curDay - 1];
  const GND = H - 48;

  ctx.clearRect(0, 0, W, H);

  // Sky
  ctx.fillStyle = d.sky;
  ctx.fillRect(0, 0, W, GND);

  // Parallax mountain silhouettes (slow scroll)
  ctx.fillStyle = 'rgba(120,160,200,0.22)';
  const mOff = frame * 0.4;
  [[160,50,150],[380,62,130],[620,45,140],[840,58,120]].forEach(([cx, h, w]) => {
    drawMtn(ctx, ((cx - mOff % W + W) % W), GND * 0.1, w, h);
  });

  // Ground
  ctx.fillStyle = d.gr;  ctx.fillRect(0, GND, W, H - GND);
  ctx.fillStyle = d.gr2; ctx.fillRect(0, GND, W, 5);

  // Scrolling ground texture
  ctx.fillStyle = 'rgba(0,0,0,0.1)';
  for (let x = -(frame * spd % 120); x < W; x += 120)
    ctx.fillRect(x, GND + 6, 60, 3);

  // Obstacles — colored block + emoji label
  ctx.font = '22px serif';
  obstacles.forEach(o => {
    ctx.fillStyle = 'rgba(160,50,30,0.85)';
    ctx.fillRect(o.x, o.y, o.w, o.h);
    ctx.fillText(o.lbl.split(' ')[0], o.x - 2, o.y - 4);
  });

  // Player sprite
  drawPlayer(ctx, player, frame);
}

/* ══════════════════════════════════════════════════════════════════
   PIXEL ART HELPERS
══════════════════════════════════════════════════════════════════ */
function r(ctx, x, y, w, h) {
  ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
}

function drawMtn(ctx, cx, y, w, h) {
  for (let i = 0; i < h; i++) {
    const rw = (i / h) * w;
    ctx.fillRect(Math.floor(cx - rw / 2), Math.floor(y + i), Math.floor(rw), 1);
  }
}

/* ══════════════════════════════════════════════════════════════════
   CHARACTER SPRITES  (bounding box: w=22 h=32)
══════════════════════════════════════════════════════════════════ */

/* dispatcher — draws whichever character was selected */
function drawPlayer(ctx, p, f) {
  const fns = {
    pete:     drawPlayerPete,
    korn:     drawPlayerKorn,
    fai:      drawPlayerFai,
    maxsteve: drawPlayerMaxSteve,
    jetcy:    drawPlayerJetCy,
    porball:  drawPlayerPorBall,
  };
  (fns[selectedChar] || drawPlayerPete)(ctx, p, f);
}

/* ── PETE — backpacker with glasses ── */
function drawPlayerPete(ctx, p, f) {
  const x = Math.floor(p.x), y = Math.floor(p.y);
  ctx.fillStyle = '#B03020'; r(ctx, x,    y+8,  4,  12);
  ctx.fillStyle = '#1E6FA8'; r(ctx, x+4,  y+8,  16, 14);
  ctx.fillStyle = '#3A90C8'; r(ctx, x+6,  y+10, 8,  5);
  ctx.fillStyle = '#F4C09A'; r(ctx, x+5,  y,    12, 9);
  ctx.fillStyle = '#2A1A08'; r(ctx, x+5,  y-2,  12, 3);
  ctx.fillStyle = '#2244BB'; r(ctx, x+6,  y+3,  3,  1); r(ctx, x+11, y+3, 3, 1);
  ctx.fillStyle = '#888';    r(ctx, x+9,  y+3,  2,  1);
  const lf = p.gr ? Math.floor(f / 5) % 2 : 0;
  ctx.fillStyle = '#1A2A3A';
  if (lf === 0) { r(ctx, x+5,  y+22, 5, 8);  r(ctx, x+13, y+19, 5, 11); }
  else          { r(ctx, x+5,  y+19, 5, 11); r(ctx, x+13, y+22, 5, 8);  }
  ctx.fillStyle = '#0D1B2A';
  r(ctx, x+3, y+29, 8, 3); r(ctx, x+12, y+29, 7, 3);
}

/* ── KORN — nature expert with hat & binoculars ── */
function drawPlayerKorn(ctx, p, f) {
  const x = Math.floor(p.x), y = Math.floor(p.y);
  ctx.fillStyle = '#8B6914'; r(ctx, x+1,  y-1,  20, 2);    // hat brim
  ctx.fillStyle = '#6B4F0A'; r(ctx, x+4,  y-5,  14, 5);    // hat crown
  ctx.fillStyle = '#5A3808'; r(ctx, x+4,  y,    2,  4); r(ctx, x+16, y, 2, 4); // side hair
  ctx.fillStyle = '#F4C09A'; r(ctx, x+5,  y,    12, 8);    // head
  ctx.fillStyle = '#222';    r(ctx, x+7,  y+2,  2,  2); r(ctx, x+13, y+2, 2, 2); // eyes
  ctx.fillStyle = '#C06050'; r(ctx, x+9,  y+6,  4,  1);    // mouth
  ctx.fillStyle = '#C8A450'; r(ctx, x+3,  y+8,  16, 13);   // jacket
  ctx.fillStyle = '#A88030'; r(ctx, x+9,  y+10, 4,  9);    // jacket stripe
  ctx.fillStyle = '#555';    r(ctx, x,    y+10, 4,  4);    // binoculars
  ctx.fillStyle = '#888';    r(ctx, x,    y+10, 2,  3); r(ctx, x+2, y+10, 2, 3);
  ctx.fillStyle = '#F4C09A'; r(ctx, x,    y+9,  3,  2); r(ctx, x+19, y+9, 3, 2); // arms
  const lf = p.gr ? Math.floor(f / 5) % 2 : 0;
  ctx.fillStyle = '#9B7A2E';
  if (lf === 0) { r(ctx, x+5,  y+21, 5, 8);  r(ctx, x+13, y+21, 5, 8); }
  else          { r(ctx, x+5,  y+21, 5, 11); r(ctx, x+13, y+21, 5, 5); }
  ctx.fillStyle = '#4A3000'; r(ctx, x+3, y+29, 8, 3); r(ctx, x+12, y+29, 7, 3);
}

/* ── FAI — princess in pink winter outfit ── */
function drawPlayerFai(ctx, p, f) {
  const x = Math.floor(p.x), y = Math.floor(p.y);
  ctx.fillStyle = '#FFD700';
  r(ctx, x+7,  y-4, 2, 4); r(ctx, x+10, y-5, 2, 5); r(ctx, x+13, y-4, 2, 4); // crown spikes
  r(ctx, x+6,  y-1, 10, 2);                                                      // crown base
  ctx.fillStyle = '#3D2B1A'; r(ctx, x+3,  y+1, 2, 7); r(ctx, x+17, y+1, 2, 7); // long hair
  ctx.fillStyle = '#F4C09A'; r(ctx, x+5,  y,   12, 8);   // head
  ctx.fillStyle = '#CC3388'; r(ctx, x+7,  y+2, 2,  2); r(ctx, x+12, y+2, 2, 2); // eyes
  ctx.fillStyle = '#FF3388'; r(ctx, x+9,  y+6, 4,  1);   // mouth
  ctx.fillStyle = '#FF69B4'; r(ctx, x+3,  y+8, 16, 10);  // jacket
  ctx.fillStyle = '#FFB0D8'; r(ctx, x+7,  y+9, 8,  5);   // chest detail
  ctx.fillStyle = '#FFB0D8'; r(ctx, x,    y+9, 3,  2); r(ctx, x+19, y+9, 3, 2); // arms
  ctx.fillStyle = '#FFB0D8'; r(ctx, x+2,  y+18, 18, 4);  // skirt
  const lf = p.gr ? Math.floor(f / 5) % 2 : 0;
  ctx.fillStyle = '#FFB0D8';
  if (lf === 0) { r(ctx, x+6,  y+22, 4,  7); r(ctx, x+13, y+22, 4, 7); }
  else          { r(ctx, x+6,  y+22, 4,  10); r(ctx, x+13, y+22, 4, 4); }
  ctx.fillStyle = '#8B4513'; r(ctx, x+4, y+29, 6, 3); r(ctx, x+12, y+29, 6, 3);
}

/* ── MAX & STEVE — couple side by side ── */
function drawPlayerMaxSteve(ctx, p, f) {
  const x = Math.floor(p.x), y = Math.floor(p.y);
  const lf = p.gr ? Math.floor(f / 5) % 2 : 0;

  // Steve (left, green, bigger)
  ctx.fillStyle = '#6B3810'; r(ctx, x,    y,    10, 3);    // hair
  ctx.fillStyle = '#F4C09A'; r(ctx, x,    y+3,  10, 6);    // face
  ctx.fillStyle = '#333';    r(ctx, x+1,  y+5,  1,  1); r(ctx, x+4, y+5, 1, 1);
  ctx.fillStyle = '#A04030'; r(ctx, x+2,  y+7,  4,  1);    // mouth
  ctx.fillStyle = '#27AE60'; r(ctx, x,    y+9,  11, 11);   // jacket
  ctx.fillStyle = '#2ECC71'; r(ctx, x+1,  y+10, 9,  3);    // stripe
  ctx.fillStyle = '#1A3020';
  if (lf === 0) { r(ctx, x+1, y+20, 3, 9);  r(ctx, x+6, y+20, 3, 9); }
  else          { r(ctx, x+1, y+20, 3, 12); r(ctx, x+6, y+20, 3, 6); }

  // Heart
  ctx.fillStyle = '#FF0066';
  r(ctx, x+10, y+10, 3, 1); r(ctx, x+11, y+11, 1, 2);

  // Max (right, red, smaller)
  const mx = x + 13;
  ctx.fillStyle = '#C0392B'; r(ctx, mx,   y+2,  9,  3);    // hat
  ctx.fillStyle = '#F4C09A'; r(ctx, mx+1, y+5,  7,  5);    // face
  ctx.fillStyle = '#333';    r(ctx, mx+2, y+6,  1,  1); r(ctx, mx+5, y+6, 1, 1);
  ctx.fillStyle = '#E74C3C'; r(ctx, mx,   y+10, 9,  10);   // jacket
  ctx.fillStyle = '#FF6B6B'; r(ctx, mx+1, y+11, 7,  3);    // stripe
  ctx.fillStyle = '#222';
  if (lf === 0) { r(ctx, mx+1, y+20, 3, 9);  r(ctx, mx+5, y+20, 3, 9); }
  else          { r(ctx, mx+5, y+20, 3, 12); r(ctx, mx+1, y+20, 3, 6); }
}

/* ── JET & CY — CY in sleeping bag, Jet standing on top ── */
function drawPlayerJetCy(ctx, p, f) {
  const x = Math.floor(p.x), y = Math.floor(p.y);
  const lf = p.gr ? Math.floor(f / 5) % 2 : 0;

  // CY sleeping bag (bottom)
  ctx.fillStyle = '#2980B9'; r(ctx, x,    y+18, 22, 12);
  ctx.fillStyle = '#3498DB'; r(ctx, x,    y+19, 22, 4);
  ctx.fillStyle = '#AABBCC'; r(ctx, x+6,  y+22, 14, 2);   // zipper
  // CY face (left end)
  ctx.fillStyle = '#3D2B1A'; r(ctx, x+1,  y+15, 5,  3);   // hair
  ctx.fillStyle = '#F4C09A'; r(ctx, x+1,  y+17, 5,  5);   // face
  ctx.fillStyle = '#333';    r(ctx, x+2,  y+18, 1,  1); r(ctx, x+4, y+18, 1, 1);

  // Jet (standing on bag)
  const jx = x + 7;
  ctx.fillStyle = '#1A1A2A'; r(ctx, jx,   y-1,  8,  4);   // hair
  ctx.fillStyle = '#F4C09A'; r(ctx, jx,   y+3,  8,  6);   // face
  ctx.fillStyle = '#333';    r(ctx, jx+1, y+4,  1,  1); r(ctx, jx+5, y+4, 1, 1);
  ctx.fillStyle = '#A04030'; r(ctx, jx+2, y+7,  3,  1);   // mouth
  ctx.fillStyle = '#C0392B'; r(ctx, jx-1, y+9,  10, 9);   // jacket
  ctx.fillStyle = '#E74C3C'; r(ctx, jx,   y+10, 8,  3);   // stripe
  ctx.fillStyle = '#F4C09A'; r(ctx, jx-2, y+10, 2,  2); r(ctx, jx+9, y+10, 2, 2); // arms
  ctx.fillStyle = '#1A2A3A';
  if (lf === 0) { r(ctx, jx+1, y+18, 3, 2); r(ctx, jx+5, y+18, 3, 2); }
  else          { r(ctx, jx+1, y+18, 3, 3); r(ctx, jx+5, y+18, 3, 1); }
}

/* ── POR & BALL — cute 8-bit marmot ── */
function drawPlayerPorBall(ctx, p, f) {
  const x = Math.floor(p.x), y = Math.floor(p.y);
  const lf = p.gr ? Math.floor(f / 5) % 2 : 0;
  // Ears
  ctx.fillStyle = '#A07840'; r(ctx, x+3,  y-2, 4,  3); r(ctx, x+15, y-2, 4, 3);
  ctx.fillStyle = '#F4A898'; r(ctx, x+3,  y-1, 2,  2); r(ctx, x+15, y-1, 2, 2);
  // Head
  ctx.fillStyle = '#C89848'; r(ctx, x+3,  y,   16, 10);
  // Cheek pouches
  ctx.fillStyle = '#E8B0A0'; r(ctx, x+2,  y+3, 3,  4); r(ctx, x+17, y+3, 3, 4);
  // Eyes
  ctx.fillStyle = '#1A1A1A'; r(ctx, x+6,  y+2, 3,  3); r(ctx, x+13, y+2, 3, 3);
  ctx.fillStyle = '#88DDFF'; r(ctx, x+6,  y+2, 1,  1); r(ctx, x+13, y+2, 1, 1); // gleam
  // Nose + mouth
  ctx.fillStyle = '#7B3E10';
  r(ctx, x+9, y+5, 4, 1); r(ctx, x+8,  y+7, 2, 1); r(ctx, x+12, y+7, 2, 1);
  r(ctx, x+7, y+6, 2, 1); r(ctx, x+13, y+6, 2, 1);
  // Body
  ctx.fillStyle = '#C89848'; r(ctx, x+1,  y+9,  20, 13);
  ctx.fillStyle = '#E8D090'; r(ctx, x+5,  y+11, 12, 9);   // belly
  // Stubby legs
  ctx.fillStyle = '#A07030';
  if (lf === 0) { r(ctx, x+4,  y+22, 5, 8);  r(ctx, x+13, y+22, 5, 8); }
  else          { r(ctx, x+4,  y+22, 5, 11); r(ctx, x+13, y+22, 5, 5); }
  ctx.fillStyle = '#8B6020'; r(ctx, x+2, y+28, 9, 3); r(ctx, x+11, y+28, 9, 3);
}

/* ══════════════════════════════════════════════════════════════════
   MODAL — Day Complete
══════════════════════════════════════════════════════════════════ */
function showModal(day) {
  const d = DAYS[day - 1];
  if (!d) return;

  document.getElementById('mbadge').textContent = `DAY ${day} COMPLETE! ⭐`;
  document.getElementById('mttl').textContent   = d.name;
  document.getElementById('msub').textContent   = `${d.country} · ${d.date}`;
  document.getElementById('mstag').textContent  = `+${d.score.toLocaleString()} POINTS`;

  document.getElementById('miti').innerHTML = d.iti
    .map(x => `<div class="irow"><span class="iico">${x.i}</span>${x.t}</div>`)
    .join('');

  document.getElementById('mchips').innerHTML = d.obs
    .map(o => `<span class="chip">${o}</span>`)
    .join('');

  const nxt = day < 9 ? day + 1 : null;
  document.getElementById('mbtn').textContent = nxt
    ? `ลุยต่อวันที่ ${nxt}`
    : '✈️ บินกลับบ้าน!!';

  drawLandscape(d);
  document.getElementById('ov').classList.add('on');
}

function closeOv(e) {
  if (e.target === document.getElementById('ov'))
    document.getElementById('ov').classList.remove('on');
}

function continueGame() {
  document.getElementById('ov').classList.remove('on');
  if (curDay >= 9) { showWin(); return; }
  curDay++;
  updateHUD();
  if (gLoop) cancelAnimationFrame(gLoop);
  dayProg = 0;
  obstacles = [];
  document.getElementById('pf').style.width = '2%';
  loop();
}

function skipDay() { showModal(curDay); }

function updateHUD() {
  const d = DAYS[curDay - 1];
  document.getElementById('hDay').textContent = curDay;
  document.getElementById('hLoc').textContent = `📍 ${d.name} · ${d.date}`;
}

/* ══════════════════════════════════════════════════════════════════
   LANDSCAPE PIXEL ART (Modal canvas #mc)
══════════════════════════════════════════════════════════════════ */
function px(ctx, x, y, w, h) {
  ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
}

function circ(ctx, cx, cy, rad) {
  for (let dy = -rad; dy <= rad; dy++)
    for (let dx = -rad; dx <= rad; dx++)
      if (dx * dx + dy * dy <= rad * rad)
        ctx.fillRect(Math.floor(cx + dx), Math.floor(cy + dy), 1, 1);
}

function drawLandscape(d) {
  const cv  = document.getElementById('mc');
  const ctx = cv.getContext('2d');
  const W   = cv.width;
  const H   = cv.height;
  ctx.clearRect(0, 0, W, H);

  // Base layers
  ctx.fillStyle = d.sky; ctx.fillRect(0, 0, W, H * 0.6);
  ctx.fillStyle = d.gr;  ctx.fillRect(0, H * 0.6, W, H * 0.4);
  ctx.fillStyle = d.gr2; ctx.fillRect(0, H * 0.6, W, 4);

  // Sun
  ctx.fillStyle = '#FFD700'; circ(ctx, W - 48, 22, 16);

  const t = d.ltype;

  /* ── Canyon (Day 1) ── */
  if (t === 'canyon') {
    ctx.fillStyle = '#7A1A08';
    px(ctx, 0, H*.15, 70, H*.85); px(ctx, W-75, H*.1, 75, H*.9);
    ctx.fillStyle = '#A02A10';
    px(ctx, 0, H*.25, 50, H*.75); px(ctx, W-55, H*.2, 50, H*.8);
    ['#8B2A10','#A03520','#B04530','#C06040','#A03020'].forEach((c, i) => {
      ctx.fillStyle = c; px(ctx, 50, H*.38 + i*7, W-100, 6);
    });
    ctx.fillStyle = '#2A5A9A'; px(ctx, 80, H*.78, W-160, 7);
    ctx.fillStyle = '#4A7ABB'; px(ctx, 80, H*.78, W-160, 2);
  }

  /* ── Kaindy Lake (Day 2) ── */
  else if (t === 'kaindy') {
    ctx.fillStyle = '#18A8A0'; ctx.fillRect(20, H*.38, W-40, H*.36);
    ctx.fillStyle = 'rgba(200,240,245,.4)'; ctx.fillRect(20, H*.38, W-40, 5);
    ctx.fillStyle = '#7A6040';
    [60,120,180,240,310,380,440,490].forEach(tx => {
      px(ctx, tx, H*.22, 5, H*.55);
      px(ctx, tx-10, H*.22, 25, 4);
      px(ctx, tx-6,  H*.28, 18, 4);
    });
    ctx.fillStyle = 'rgba(210,235,255,.7)';
    drawMtn(ctx, W/2,     H*.02, 160, 65);
    drawMtn(ctx, 120,     H*.08, 120, 50);
    drawMtn(ctx, W - 110, H*.06, 130, 55);
  }

  /* ── Forest / Altyn Arashan (Day 3) ── */
  else if (t === 'forest') {
    ctx.fillStyle = '#1A4A18'; ctx.fillRect(0, H*.5, W, H*.5);
    [40,110,180,260,340,410,480].forEach(tx => {
      ctx.fillStyle = '#5D4037'; px(ctx, tx-3, H*.35, 6, H*.2);
      ctx.fillStyle = '#2E6A20'; circ(ctx, tx, H*.26, 22);
      ctx.fillStyle = '#1E4A10'; circ(ctx, tx-8, H*.32, 14); circ(ctx, tx+8, H*.32, 14);
    });
    // UAZ truck
    ctx.fillStyle = '#4CAF50'; px(ctx, W/2-32, H*.65, 64, 22);
    ctx.fillStyle = '#2E7030'; px(ctx, W/2-24, H*.57, 48, 10);
    ctx.fillStyle = '#111';    px(ctx, W/2-28, H*.85, 14, 9); px(ctx, W/2+14, H*.85, 14, 9);
    ctx.fillStyle = '#88AAFF'; px(ctx, W/2-20, H*.58, 16, 7); px(ctx, W/2+4,  H*.58, 16, 7);
    ctx.fillStyle = 'rgba(255,255,255,.35)';
    [90,130,170].forEach((tx, i) => circ(ctx, tx, H*.72 - i*4, 7 + i*2));
  }

  /* ── Ala Kul (Day 4) ── */
  else if (t === 'alakul') {
    ctx.fillStyle = '#D8EEF8'; drawMtn(ctx, W/2,     H*.01, 200, 85);
    ctx.fillStyle = '#C0DCF0'; drawMtn(ctx, 110,     H*.07, 155, 65); drawMtn(ctx, W-120, H*.05, 165, 70);
    ctx.fillStyle = '#00A8C8'; ctx.fillRect(W/2-90, H*.53, 180, H*.32);
    ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(W/2-85, H*.54, 170, 5);
    ctx.fillStyle = '#E8F8FF';
    [[W/2-60, H*.56],[W/2+30, H*.58],[W/2-10, H*.55]].forEach(([x, y]) => px(ctx, x, y, 16, 8));
    ctx.fillStyle = 'rgba(220,240,255,.8)'; ctx.fillRect(0, H*.6, W, 8);
  }

  /* ── Issyk-Kul (Day 5) ── */
  else if (t === 'issykkul') {
    ctx.fillStyle = '#0D6090'; ctx.fillRect(0, H*.4, W, H*.35);
    ctx.fillStyle = '#1580B0'; ctx.fillRect(0, H*.4, W, 5);
    ctx.fillStyle = 'rgba(100,200,255,.2)'; ctx.fillRect(0, H*.45, W, 4);
    ctx.fillStyle = '#C03020';
    [35,95,155,215,275,340,400].forEach((bx, i) => {
      const bh = 28 + Math.sin(i * 1.2) * 12;
      px(ctx, bx, H*.4 - bh, 22, bh);
      circ(ctx, bx + 11, H*.4 - bh, 9);
    });
    ctx.fillStyle = 'rgba(80,130,180,.4)'; drawMtn(ctx, W/2, H*.05, 240, 55);
  }

  /* ── Steppe (Day 6 & 7) ── */
  else if (t === 'steppe' || t === 'steppe_kz') {
    ctx.fillStyle = '#7AB038'; ctx.fillRect(0, H*.54, W, H*.5);
    ctx.fillStyle = '#9AC848'; ctx.fillRect(0, H*.54, W, 4);
    // Yurt
    ctx.fillStyle = '#F5F0E8'; px(ctx, W/2-28, H*.54, 56, 26);
    for (let y2 = -20; y2 <= 0; y2++) {
      const xw = (1 - y2 / -20) * 28;
      ctx.fillRect(Math.floor(W/2 - xw), Math.floor(H*.54 + y2), Math.floor(xw * 2), 1);
    }
    ctx.fillStyle = '#B03020'; px(ctx, W/2-28, H*.73, 56, 3);
    ctx.fillStyle = '#6A2010'; px(ctx, W/2-3,  H*.58, 6,  H*.15);
    // Eagle silhouette
    ctx.fillStyle = '#3A2A18';
    px(ctx, W-130, 38, 28, 4); px(ctx, W-116, 33, 5, 9);
    px(ctx, W-142, 36, 16, 3); px(ctx, W-130, 36, 10, 3);
    // Horses
    ctx.fillStyle = '#8B6010';
    [[60, H*.67],[180, H*.65],[300, H*.68]].forEach(([hx, hy]) => {
      px(ctx, hx, hy, 22, 12); px(ctx, hx+18, hy-8, 12, 10); px(ctx, hx+24, hy-12, 7, 7);
      [3,10,17,24].forEach(lx => px(ctx, hx+lx, hy+12, 4, 9));
    });
  }

  /* ── Big Almaty Lake (Day 8) ── */
  else if (t === 'biglake') {
    ctx.fillStyle = '#CCE4F4'; drawMtn(ctx, W/2,     H*.0,  220, 92);
    ctx.fillStyle = '#B4D0EC'; drawMtn(ctx, 90,      H*.04, 165, 72); drawMtn(ctx, W-100, H*.02, 175, 78);
    ctx.fillStyle = '#0A5878'; ctx.fillRect(W/2-100, H*.38, 200, H*.36);
    ctx.fillStyle = '#1A78A0'; ctx.fillRect(W/2-95,  H*.39, 190, 5);
    ctx.fillStyle = 'rgba(200,240,255,.3)';
    for (let xr = 0; xr < 5; xr++) px(ctx, W/2 - 70 + xr*35, H*.44, 20, 3);
    ctx.fillStyle = 'rgba(210,235,250,.75)'; ctx.fillRect(0, H*.6, W, 10);
  }

  /* ── Almaty City (Day 9) ── */
  else if (t === 'city') {
    const grad = ctx.createLinearGradient(0, 0, 0, H * 0.6);
    grad.addColorStop(0,   '#E87820');
    grad.addColorStop(0.5, '#F4A840');
    grad.addColorStop(1,   '#F8C860');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#0D1B2A';
    [[50,45,55],[115,60,45],[170,38,65],[245,68,42],[298,33,52],
     [358,52,58],[425,42,48],[490,63,38],[538,38,52],[598,48,60],
     [668,36,52],[728,55,58]].forEach(([bx, bh, bw]) => {
      ctx.fillRect(bx, H*.6 - bh, bw, bh + H*.4);
      ctx.fillStyle = '#F4A836';
      for (let wy = 0; wy < Math.floor(bh / 11); wy++)
        for (let wx = 0; wx < Math.floor(bw / 10); wx++)
          if (Math.random() > 0.45)
            ctx.fillRect(bx + wx*10 + 3, H*.6 - bh + wy*11 + 3, 5, 6);
      ctx.fillStyle = '#0D1B2A';
    });
    // Kok Tobe hill
    ctx.fillStyle = '#1E3A60';
    for (let hi = 0; hi < 55; hi++) {
      const w2 = (hi / 55) * 110;
      ctx.fillRect(Math.floor(W - 160 - w2/2), Math.floor(H*.6 - 55 + hi), Math.floor(w2), 1);
    }
    // TV tower
    ctx.fillStyle = '#E74C3C'; ctx.fillRect(W - 118, H*.25, 4, H*.38);
    ctx.fillStyle = '#FFD700'; ctx.fillRect(W - 121, H*.24, 10, 3);
    // Clouds
    ctx.fillStyle = '#FFFFFF';
    px(ctx, 40, 28, 35, 7); px(ctx, 55, 24, 12, 5); px(ctx, 72, 30, 10, 4);
    ctx.fillStyle = '#1E6FA8'; px(ctx, 44, 29, 6, 5);
  }
}
