/* 中四 DAT｜機械運動互動 — 離線單頁 */
(function () {
  "use strict";

  const PAGES = [
    { id: "home", group: "開始", title: "概覽", ord: "★" },
    { id: "parts", group: "機械基礎", title: "機械三部分", ord: "1" },
    { id: "sm-lever", group: "六個簡單機械", title: "槓桿", ord: "A" },
    { id: "sm-pulley", group: "六個簡單機械", title: "滑輪", ord: "B" },
    { id: "sm-wheel", group: "六個簡單機械", title: "輪與輪軸", ord: "C" },
    { id: "sm-plane", group: "六個簡單機械", title: "斜面", ord: "D" },
    { id: "sm-wedge", group: "六個簡單機械", title: "楔", ord: "E" },
    { id: "sm-screw", group: "六個簡單機械", title: "螺旋", ord: "F" },
    { id: "m-linear", group: "四種基本運動", title: "直線運動", ord: "①" },
    { id: "m-recip", group: "四種基本運動", title: "往復運動", ord: "②" },
    { id: "m-rotary", group: "四種基本運動", title: "旋轉運動", ord: "③" },
    { id: "m-osc", group: "四種基本運動", title: "搖擺運動", ord: "④" },
    { id: "c-pulley", group: "中間結構／複合", title: "滑輪系統", ord: "P" },
    { id: "c-cam", group: "中間結構／複合", title: "凸輪＋隨動件", ord: "C" },
    { id: "c-crank", group: "中間結構／複合", title: "曲柄滑塊", ord: "K" },
    { id: "c-bevel", group: "中間結構／複合", title: "傘齒輪", ord: "B" },
    { id: "c-worm", group: "中間結構／複合", title: "蝸桿／渦輪", ord: "W" },
    { id: "a-updown", group: "自動機械／Automata", title: "上下", ord: "1" },
    { id: "a-rock", group: "自動機械／Automata", title: "左右搖擺", ord: "2" },
    { id: "a-forthback", group: "自動機械／Automata", title: "前後移動", ord: "3" },
    { id: "a-spin", group: "自動機械／Automata", title: "轉動", ord: "4" },
    { id: "quiz", group: "小測", title: "認類型小測", ord: "?" },
  ];

  const META = {
    home: null,
    parts: {
      h2: "機械三部分",
      en: "Three parts of a machine",
      badges: [{ t: "基礎", c: "comp" }],
      facts: [
        { lab: "受能", val: "接受能量的部分：馬達、引擎、電池……" },
        { lab: "傳能", val: "轉換／傳遞：齒輪、皮帶、連桿、滑輪……" },
        { lab: "作功", val: "產生效果：刀具、輪子、機械手臂、電梯廂……" },
      ],
      hint: "想：能量由邊入 → 中間點轉 → 最後做咩功？電梯就係好例子。",
      draw: "parts",
    },
    "sm-lever": {
      h2: "槓桿", en: "Lever",
      badges: [{ t: "簡單機械", c: "comp" }],
      facts: [
        { lab: "原理", val: "用支點、施力點、阻力點放大力量或改變方向。" },
        { lab: "點郁", val: "桿繞支點旋轉／搖擺一小段弧。" },
        { lab: "應用", val: "撬棍、翹翹板、剪刀、鉗。" },
      ],
      hint: "拖動／睇動畫：施力端落、阻力端升（一類槓桿示意）。",
      draw: "lever",
    },
    "sm-pulley": {
      h2: "滑輪", en: "Pulley",
      badges: [{ t: "簡單機械", c: "comp" }],
      facts: [
        { lab: "原理", val: "改變力方向；多輪組合可減所需拉力。" },
        { lab: "點郁", val: "輪旋轉；繩／纜沿直線出入。" },
        { lab: "應用", val: "吊桶、起重機、升降機鋼纜。" },
      ],
      hint: "拉繩向下 → 負載向上（改變方向）。",
      draw: "smpulley",
    },
    "sm-wheel": {
      h2: "輪與輪軸", en: "Wheel and axle",
      badges: [{ t: "簡單機械", c: "comp" }],
      facts: [
        { lab: "原理", val: "大輪帶小軸（或相反）減摩擦、改變力矩。" },
        { lab: "點郁", val: "兩者一齊旋轉，角速度相同。" },
        { lab: "應用", val: "門把、方向盤、車輪。" },
      ],
      hint: "轉外輪 → 軸跟住轉。",
      draw: "wheel",
    },
    "sm-plane": {
      h2: "斜面", en: "Inclined plane",
      badges: [{ t: "簡單機械", c: "comp" }],
      facts: [
        { lab: "原理", val: "用傾斜表面減少提升物體所需的力（省力費時）。" },
        { lab: "點郁", val: "物體沿斜面直線上下。" },
        { lab: "應用", val: "坡道、輪椅斜坡、搬運板。" },
      ],
      hint: "沿斜面推上，比垂直提起省力。",
      draw: "plane",
    },
    "sm-wedge": {
      h2: "楔", en: "Wedge",
      badges: [{ t: "簡單機械", c: "comp" }],
      facts: [
        { lab: "原理", val: "將力分散，用於切割或分開物體。" },
        { lab: "點郁", val: "楔體沿直線推入；兩側受分力。" },
        { lab: "應用", val: "斧頭、刀片、鑿子、門擋。" },
      ],
      hint: "向下打入 → 左右分開。",
      draw: "wedge",
    },
    "sm-screw": {
      h2: "螺旋", en: "Screw",
      badges: [{ t: "簡單機械", c: "comp" }],
      facts: [
        { lab: "原理", val: "斜面繞軸成螺旋；旋轉轉成直線前進並可固定。" },
        { lab: "點郁", val: "轉一圈 → 沿軸前進一個螺距。" },
        { lab: "應用", val: "螺絲釘、瓶蓋、螺旋鑽、千斤頂。" },
      ],
      hint: "旋轉輸入 → 直線輸出（旋入）。",
      draw: "screw",
    },
    "m-linear": {
      h2: "直線運動", en: "Linear motion",
      badges: [{ t: "基本運動", c: "lin" }],
      facts: [
        { lab: "原理", val: "物體沿一條直線移動，方向固定或可逆但不來回週期。" },
        { lab: "點移動", val: "滑塊沿導軌單向滑行（示範可來回重置）。" },
        { lab: "方向", val: "用箭咀標出運動方向（左→右或上→下）。" },
      ],
      hint: "生活例：汽車沿筆直公路、升降機沿導軌垂直行。",
      draw: "linear",
      thumb: "assets/kuailong_mm_four_motions.png",
      thumbCap: "四種基本運動對照（快龍）",
    },
    "m-recip": {
      h2: "往復運動", en: "Reciprocating motion",
      badges: [{ t: "基本運動", c: "rec" }],
      facts: [
        { lab: "原理", val: "沿直線來回重複移動。" },
        { lab: "點移動", val: "活塞／滑塊在兩端點之間來回。" },
        { lab: "方向", val: "方向週期改變；箭咀隨方向反轉。" },
      ],
      hint: "生活例：縫紉機針、引擎活塞、部分印刷機頭。",
      draw: "recip",
      thumb: "assets/kuailong_mm_four_motions.png",
      thumbCap: "四種基本運動對照（快龍）",
    },
    "m-rotary": {
      h2: "旋轉運動", en: "Rotary motion",
      badges: [{ t: "基本運動", c: "rot" }],
      facts: [
        { lab: "原理", val: "物體繞固定軸連續轉動。" },
        { lab: "點移動", val: "圓盤／輪上各點繞軸心轉圓。" },
        { lab: "方向", val: "順時針（CW）或逆時針（CCW）——可切換。" },
      ],
      hint: "生活例：風扇葉、齒輪、車轆。",
      draw: "rotary",
      thumb: "assets/kuailong_mm_four_motions.png",
      thumbCap: "四種基本運動對照（快龍）",
      extraCtrl: "dir",
    },
    "m-osc": {
      h2: "搖擺運動", en: "Oscillating motion",
      badges: [{ t: "基本運動", c: "osc" }],
      facts: [
        { lab: "原理", val: "繞固定點在有限位角內來回擺動（弧形）。" },
        { lab: "點移動", val: "桿端沿弧線左右／上下擺。" },
        { lab: "方向", val: "擺動方向在兩極端之間反轉。" },
      ],
      hint: "生活例：鐘擺、雨刷、部分門扇開關（有限位）。",
      draw: "osc",
      thumb: "assets/kuailong_mm_four_motions.png",
      thumbCap: "四種基本運動對照（快龍）",
    },
    "c-pulley": {
      h2: "滑輪系統（複合）", en: "Pulley system",
      badges: [{ t: "複合", c: "comp" }, { t: "旋轉→直線", c: "lin" }],
      facts: [
        { lab: "輸入", val: "拉繩／轉輪 → 旋轉運動（輪）" },
        { lab: "中間結構", val: "滑輪＋繩／纜" },
        { lab: "輸出", val: "鉤／負載直線升降" },
      ],
      hint: "輸入旋轉 → 中間滑輪 → 輸出直線。",
      draw: "cpulley",
      io: { inn: "旋轉（輪）", mid: "滑輪＋繩", out: "直線（鉤）" },
    },
    "c-cam": {
      h2: "凸輪＋隨動件", en: "Cam & follower",
      badges: [{ t: "複合", c: "comp" }, { t: "旋轉→往復", c: "rec" }],
      facts: [
        { lab: "輸入", val: "凸輪連續旋轉" },
        { lab: "中間結構", val: "凸輪輪廓推隨動件" },
        { lab: "輸出", val: "隨動件直線升降（往復）" },
      ],
      hint: "凸輪轉一圈，隨動件跟輪廓升一次再落。",
      draw: "cam",
      io: { inn: "旋轉（凸輪）", mid: "凸輪輪廓", out: "往復／升降" },
      thumb: "assets/kuailong_mm_cam_follower.png",
      thumbCap: "凸輪＋隨動件示意（快龍）",
    },
    "c-crank": {
      h2: "曲柄滑塊", en: "Slider-crank",
      badges: [{ t: "複合", c: "comp" }, { t: "旋轉→往復", c: "rec" }],
      facts: [
        { lab: "輸入", val: "曲柄旋轉" },
        { lab: "中間結構", val: "連桿連接曲柄與滑塊" },
        { lab: "輸出", val: "滑塊沿導軌往復" },
      ],
      hint: "引擎常見：曲柄轉 → 活塞來回。",
      draw: "crank",
      io: { inn: "旋轉（曲柄）", mid: "連桿", out: "往復（滑塊）" },
    },
    "c-bevel": {
      h2: "傘齒輪", en: "Bevel gears",
      badges: [{ t: "複合", c: "comp" }, { t: "改轉軸方向", c: "rot" }],
      facts: [
        { lab: "輸入", val: "一軸旋轉" },
        { lab: "中間結構", val: "錐形齒輪嚙合（約 90°）" },
        { lab: "輸出", val: "另一軸旋轉（方向改變）" },
      ],
      hint: "旋轉 → 傘齒輪 → 旋轉（軸向改變）。",
      draw: "bevel",
      io: { inn: "旋轉（軸 A）", mid: "傘齒輪", out: "旋轉（軸 B）" },
      thumb: "assets/kuailong_mm_bevel.png",
      thumbCap: "傘齒輪示意（快龍）",
    },
    "c-worm": {
      h2: "蝸桿／渦輪", en: "Worm & worm wheel",
      badges: [{ t: "複合", c: "comp" }, { t: "大減速", c: "rot" }],
      facts: [
        { lab: "輸入", val: "蝸桿旋轉（螺紋軸）" },
        { lab: "中間結構", val: "蝸桿嚙合渦輪" },
        { lab: "輸出", val: "渦輪慢速旋轉（常可自鎖）" },
      ],
      hint: "旋轉 → 蝸桿渦輪 → 慢速旋轉（改軸／減速）。",
      draw: "worm",
      io: { inn: "旋轉（蝸桿）", mid: "蝸桿＋渦輪", out: "慢速旋轉" },
      thumb: "assets/kuailong_mm_worm.png",
      thumbCap: "蝸桿／渦輪示意（快龍）",
    },
    "a-updown": {
      h2: "上下", en: "Automata: up and down",
      badges: [{ t: "自動機械", c: "comp" }, { t: "旋轉→往復", c: "rec" }],
      facts: [
        { lab: "輸入", val: "轉曲柄 → 水平軸連續旋轉" },
        { lab: "中間結構", val: "偏心凸輪推動垂直隨動件（導軌限位）" },
        { lab: "輸出", val: "頂上模型上下往復" },
      ],
      hint: "常見木製凸輪自動機械：曲柄同凸輪同軸。凸輪轉一圈，隨動件同模型就升一次再落——留意凸輪輪廓同升降行程。",
      draw: "aUpdown",
      io: { inn: "旋轉（曲柄）", mid: "偏心凸輪＋隨動件", out: "上下往復" },
    },
    "a-rock": {
      h2: "左右搖擺", en: "Automata: side-to-side sway",
      badges: [{ t: "自動機械", c: "comp" }, { t: "旋轉→搖擺", c: "osc" }],
      facts: [
        { lab: "輸入", val: "轉曲柄 → 連續旋轉" },
        { lab: "中間結構", val: "曲柄＋連桿帶動搖桿（底部支點）" },
        { lab: "輸出", val: "模型在有限位角內左右搖擺" },
      ],
      hint: "曲柄連續轉，連桿推搖桿在兩側之間來回擺——輸出係搖擺，唔係成圈轉。",
      draw: "aRock",
      io: { inn: "旋轉（曲柄）", mid: "連桿＋搖桿", out: "左右搖擺" },
    },
    "a-forthback": {
      h2: "前後移動", en: "Automata: forward and back",
      badges: [{ t: "自動機械", c: "comp" }, { t: "旋轉→往復", c: "rec" }],
      facts: [
        { lab: "輸入", val: "轉曲柄 → 連續旋轉" },
        { lab: "中間結構", val: "曲柄滑塊：連桿推動滑座沿導軌行走" },
        { lab: "輸出", val: "滑座同模型前後往復" },
      ],
      hint: "側邊曲柄轉一圈，滑座就沿導軌前後走一個來回。睇清楚輸入旋轉同輸出直線往復。",
      draw: "aForth",
      io: { inn: "旋轉（曲柄）", mid: "連桿＋滑座", out: "前後往復" },
    },
    "a-spin": {
      h2: "轉動", en: "Automata: continuous rotation",
      badges: [{ t: "自動機械", c: "comp" }, { t: "改轉軸方向", c: "rot" }],
      facts: [
        { lab: "輸入", val: "轉曲柄 → 水平軸旋轉" },
        { lab: "中間結構", val: "冠齒輪把水平旋轉改成垂直軸旋轉" },
        { lab: "輸出", val: "頂上模型連續轉動" },
      ],
      hint: "水平軸上嘅銷輪帶動冠齒輪，垂直軸就跟住轉——輸入同輸出都係旋轉，但轉軸方向唔同。",
      draw: "aSpin",
      io: { inn: "旋轉（水平軸）", mid: "冠齒輪", out: "旋轉（垂直軸）" },
    },
    quiz: null,
  };

  const QUIZ = [
    {
      q: "升降機廂沿導軌垂直上下，主要屬邊種基本運動？",
      opts: ["直線運動", "旋轉運動", "搖擺運動", "複合凸輪運動"],
      ans: 0,
    },
    {
      q: "風扇葉連續轉圈，屬邊種？",
      opts: ["往復運動", "旋轉運動", "斜面運動", "楔運動"],
      ans: 1,
    },
    {
      q: "鐘擺左右擺，最貼近邊種？",
      opts: ["純直線運動", "搖擺運動", "螺旋運動", "輪軸運動"],
      ans: 1,
    },
    {
      q: "凸輪連續轉，隨動件上落，輸出運動主要係？",
      opts: ["純旋轉", "往復／升降", "只改力方向無郁", "只得搖擺"],
      ans: 1,
    },
    {
      q: "曲柄轉、連桿推滑塊來回，輸入→輸出係？",
      opts: ["直線→旋轉", "旋轉→往復", "搖擺→螺旋", "往復→斜面"],
      ans: 1,
    },
  ];

  let state = {
    page: "home",
    playing: true,
    speed: 1,
    t0: performance.now(),
    tPause: 0,
    elapsed: 0,
    cw: true,
    quizI: 0,
    quizDone: false,
    quizScore: 0,
    raf: 0,
  };

  const navEl = document.getElementById("navList");
  const panel = document.getElementById("panel");
  const nav = document.getElementById("nav");
  const menuBtn = document.getElementById("menuBtn");

  function buildNav() {
    let last = null;
    navEl.innerHTML = "";
    PAGES.forEach((p) => {
      if (p.group !== last) {
        const g = document.createElement("div");
        g.className = "nav-group";
        g.textContent = p.group;
        navEl.appendChild(g);
        last = p.group;
      }
      const b = document.createElement("button");
      b.type = "button";
      b.className = "nav-item" + (state.page === p.id ? " active" : "");
      b.dataset.id = p.id;
      b.innerHTML = `<span class="ord">${p.ord}</span><span class="ttl">${p.title}</span>`;
      b.addEventListener("click", () => go(p.id));
      navEl.appendChild(b);
    });
  }

  function go(id) {
    state.page = id;
    if (!document.documentElement.classList.contains("embed")) {
      try { history.replaceState(null, "", "#" + id); } catch (e) {}
    }
    state.playing = true;
    state.t0 = performance.now();
    state.elapsed = 0;
    if (id === "quiz") {
      state.quizI = 0;
      state.quizDone = false;
      state.quizScore = 0;
    }
    buildNav();
    render();
    nav.classList.remove("open");
  }

  menuBtn.addEventListener("click", () => nav.classList.toggle("open"));

  function render() {
    cancelAnimationFrame(state.raf);
    if (state.page === "home") {
      panel.innerHTML = homeHTML();
      panel.querySelectorAll("[data-go]").forEach((el) => {
        el.addEventListener("click", () => go(el.dataset.go));
      });
      return;
    }
    if (state.page === "quiz") {
      panel.innerHTML = quizHTML();
      bindQuiz();
      return;
    }
    const m = META[state.page];
    if (!m) return;
    panel.innerHTML = pageShell(m);
    bindControls(m);
    const canvas = document.getElementById("stage");
    const ctx = canvas.getContext("2d");
    fitCanvas(canvas);
    const loop = (now) => {
      if (state.playing) {
        state.elapsed = (now - state.t0) / 1000;
      }
      const t = state.elapsed * state.speed;
      drawScene(ctx, canvas, m.draw, t);
      state.raf = requestAnimationFrame(loop);
    };
    state.raf = requestAnimationFrame(loop);
    if (state._onResize) window.removeEventListener("resize", state._onResize);
    state._onResize = () => {
      const cv = document.getElementById("stage");
      if (cv) fitCanvas(cv);
    };
    window.addEventListener("resize", state._onResize);
  }

  function homeHTML() {
    return `
      <h2>機械運動互動試玩</h2>
      <p class="en">試原理 · 點郁 · 咩方向 · 中間結構</p>
      <p style="line-height:1.55;margin:.6rem 0 0">跟中四 DAT「機械運動」：先識機械三部分同六個簡單機械，再試四種基本運動，跟住睇複合結構點轉輸入→輸出，再試自動機械四個基礎動作。</p>
      <div class="home-grid">
        <button type="button" class="home-card" data-go="parts"><strong>① 機械三部分</strong><span>受能 → 傳能 → 作功</span></button>
        <button type="button" class="home-card" data-go="sm-lever"><strong>② 六個簡單機械</strong><span>槓桿、滑輪、輪軸、斜面、楔、螺旋</span></button>
        <button type="button" class="home-card" data-go="m-linear"><strong>③ 四種基本運動</strong><span>直線／往復／旋轉／搖擺</span></button>
        <button type="button" class="home-card" data-go="c-pulley"><strong>④ 中間結構</strong><span>滑輪、凸輪、曲柄、傘齒輪、蝸桿</span></button>
        <button type="button" class="home-card" data-go="a-updown"><strong>⑤ 自動機械</strong><span>上下、左右搖擺、前後移動、轉動</span></button>
        <button type="button" class="home-card" data-go="quiz"><strong>⑥ 小測</strong><span>5 題認類型</span></button>
      </div>
      <div class="ref-thumb">
        <img src="assets/kuailong_mm_four_motions.png" alt="四種基本運動">
        <div class="ref-cap">四種基本運動對照圖</div>
      </div>
    `;
  }

  function pageShell(m) {
    const badges = (m.badges || [])
      .map((b) => `<span class="badge ${b.c}">${b.t}</span>`)
      .join("");
    const facts = (m.facts || [])
      .map((f) => `<div class="fact"><div class="lab">${f.lab}</div><div class="val">${f.val}</div></div>`)
      .join("");
    const io = m.io
      ? `<div class="io-flow">
          <span class="io-pill">輸入：${m.io.inn}</span>
          <span class="io-arrow">→</span>
          <span class="io-mid">結構：${m.io.mid}</span>
          <span class="io-arrow">→</span>
          <span class="io-out">輸出：${m.io.out}</span>
        </div>`
      : "";
    const dirBtn =
      m.extraCtrl === "dir"
        ? `<button type="button" class="btn" id="btnDir">${state.cw ? "順時針 CW" : "逆時針 CCW"}</button>`
        : "";
    const thumb = m.thumb
      ? `<div class="ref-thumb"><img src="${m.thumb}" alt=""><div class="ref-cap">${m.thumbCap || ""}</div></div>`
      : "";
    return `
      <h2>${m.h2}</h2>
      <div class="en">${m.en || ""}</div>
      <div class="badges">${badges}</div>
      ${io}
      <div class="facts">${facts}</div>
      <div class="stage-wrap"><canvas id="stage" width="900" height="420"></canvas></div>
      <div class="controls">
        <button type="button" class="btn primary" id="btnPlay">${state.playing ? "暫停" : "播放"}</button>
        <button type="button" class="btn" id="btnReplay">重播</button>
        ${dirBtn}
        <label class="speed">慢速 <input type="range" id="spd" min="0.25" max="2" step="0.25" value="${state.speed}"> <span id="spdLab">${state.speed}×</span></label>
      </div>
      <div class="hint">${m.hint || ""}</div>
      ${thumb}
    `;
  }

  function quizHTML() {
    if (state.quizDone) {
      return `
        <h2>小測完成</h2>
        <p style="font-size:1.15rem;font-weight:700">得分：${state.quizScore} / ${QUIZ.length}</p>
        <div class="controls">
          <button type="button" class="btn primary" id="quizAgain">再試一次</button>
          <button type="button" class="btn" data-go="home">回概覽</button>
        </div>
      `;
    }
    const i = state.quizI;
    const item = QUIZ[i];
    const opts = item.opts
      .map(
        (o, j) =>
          `<label><input type="radio" name="q" value="${j}"> <span>${o}</span></label>`
      )
      .join("");
    return `
      <h2>認類型小測</h2>
      <div class="quiz-progress">第 ${i + 1} / ${QUIZ.length} 題</div>
      <div class="quiz-q">${item.q}</div>
      <div class="quiz-opts" id="qopts">${opts}</div>
      <div class="quiz-status" id="qstat"></div>
      <div class="controls">
        <button type="button" class="btn primary" id="qCheck">核對</button>
        <button type="button" class="btn" id="qNext" disabled>下一題</button>
      </div>
    `;
  }

  function bindQuiz() {
    if (state.quizDone) {
      const again = document.getElementById("quizAgain");
      if (again) again.addEventListener("click", () => go("quiz"));
      panel.querySelectorAll("[data-go]").forEach((el) =>
        el.addEventListener("click", () => go(el.dataset.go))
      );
      return;
    }
    const check = document.getElementById("qCheck");
    const next = document.getElementById("qNext");
    const stat = document.getElementById("qstat");
    let locked = false;
    check.addEventListener("click", () => {
      if (locked) return;
      const sel = panel.querySelector('input[name="q"]:checked');
      if (!sel) {
        stat.textContent = "請先揀一個答案。";
        stat.className = "quiz-status bad";
        return;
      }
      locked = true;
      const ans = QUIZ[state.quizI].ans;
      const labels = panel.querySelectorAll("#qopts label");
      labels.forEach((lab, j) => {
        if (j === ans) lab.classList.add("ok");
        if (Number(sel.value) === j && j !== ans) lab.classList.add("bad");
        lab.querySelector("input").disabled = true;
      });
      if (Number(sel.value) === ans) {
        state.quizScore++;
        stat.textContent = "啱！";
        stat.className = "quiz-status ok";
      } else {
        stat.textContent = "唔啱——睇返綠框答案。";
        stat.className = "quiz-status bad";
      }
      next.disabled = false;
      check.disabled = true;
    });
    next.addEventListener("click", () => {
      state.quizI++;
      if (state.quizI >= QUIZ.length) state.quizDone = true;
      render();
    });
  }

  function bindControls(m) {
    const play = document.getElementById("btnPlay");
    const replay = document.getElementById("btnReplay");
    const spd = document.getElementById("spd");
    const spdLab = document.getElementById("spdLab");
    const dir = document.getElementById("btnDir");
    play.addEventListener("click", () => {
      if (state.playing) {
        state.playing = false;
        state.tPause = performance.now();
        play.textContent = "播放";
      } else {
        state.playing = true;
        state.t0 += performance.now() - state.tPause;
        play.textContent = "暫停";
      }
    });
    replay.addEventListener("click", () => {
      state.t0 = performance.now();
      state.elapsed = 0;
      state.playing = true;
      play.textContent = "暫停";
    });
    spd.addEventListener("input", () => {
      state.speed = Number(spd.value);
      spdLab.textContent = state.speed + "×";
    });
    if (dir) {
      dir.addEventListener("click", () => {
        state.cw = !state.cw;
        dir.textContent = state.cw ? "順時針 CW" : "逆時針 CCW";
      });
    }
  }

  function fitCanvas(c) {
    const cssW = c.clientWidth || 900;
    const ratio = 420 / 900;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = Math.round(cssW * dpr);
    c.height = Math.round(cssW * ratio * dpr);
    const ctx = c.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    c._cssW = cssW;
    c._cssH = cssW * ratio;
  }

  function W(c) { return c._cssW || 900; }
  function H(c) { return c._cssH || 420; }

  function clear(ctx, c) {
    ctx.fillStyle = "#0b1220";
    ctx.fillRect(0, 0, W(c), H(c));
  }

  function label(ctx, text, x, y, color) {
    ctx.fillStyle = color || "#94a3b8";
    ctx.font = "600 13px system-ui,sans-serif";
    ctx.fillText(text, x, y);
  }

  function arrow(ctx, x1, y1, x2, y2, color) {
    const col = color || "#38bdf8";
    ctx.strokeStyle = col;
    ctx.fillStyle = col;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    const ang = Math.atan2(y2 - y1, x2 - x1);
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 10 * Math.cos(ang - 0.4), y2 - 10 * Math.sin(ang - 0.4));
    ctx.lineTo(x2 - 10 * Math.cos(ang + 0.4), y2 - 10 * Math.sin(ang + 0.4));
    ctx.closePath();
    ctx.fill();
  }

  function drawScene(ctx, c, kind, t) {
    clear(ctx, c);
    const drawers = {
      parts: drawParts,
      lever: drawLever,
      smpulley: drawSmPulley,
      wheel: drawWheel,
      plane: drawPlane,
      wedge: drawWedge,
      screw: drawScrew,
      linear: drawLinear,
      recip: drawRecip,
      rotary: drawRotary,
      osc: drawOsc,
      cpulley: drawCPulley,
      cam: drawCam,
      crank: drawCrank,
      bevel: drawBevel,
      worm: drawWorm,
      aUpdown: drawAutoUpDown,
      aRock: drawAutoRock,
      aForth: drawAutoForth,
      aSpin: drawAutoSpin,
    };
    (drawers[kind] || drawLinear)(ctx, c, t);
  }

  /* —— 機械三部分 —— */
  function drawParts(ctx, c, t) {
    const w = W(c), h = H(c);
    const boxes = [
      { x: w * 0.08, title: "① 受能", sub: "馬達／電池", col: "#3b82f6" },
      { x: w * 0.38, title: "② 傳能", sub: "齒輪／連桿", col: "#f59e0b" },
      { x: w * 0.68, title: "③ 作功", sub: "刀具／廂體", col: "#10b981" },
    ];
    const pulse = 0.5 + 0.5 * Math.sin(t * 2);
    boxes.forEach((b, i) => {
      const y = h * 0.28;
      const bw = w * 0.24, bh = h * 0.36;
      ctx.fillStyle = "#1e293b";
      ctx.strokeStyle = b.col;
      ctx.lineWidth = 3;
      roundRect(ctx, b.x, y, bw, bh, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#f8fafc";
      ctx.font = "700 18px system-ui,sans-serif";
      ctx.fillText(b.title, b.x + 14, y + 36);
      ctx.fillStyle = "#94a3b8";
      ctx.font = "600 14px system-ui,sans-serif";
      ctx.fillText(b.sub, b.x + 14, y + 62);
      // energy blob
      const bx = b.x + bw * (0.2 + 0.6 * ((t * 0.35 + i * 0.2) % 1));
      ctx.beginPath();
      ctx.fillStyle = b.col;
      ctx.globalAlpha = 0.35 + 0.35 * pulse;
      ctx.arc(bx, y + bh - 28, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      if (i < 2) {
        arrow(ctx, b.x + bw + 4, y + bh / 2, boxes[i + 1].x - 6, y + bh / 2, "#64748b");
      }
    });
    label(ctx, "能量流向：受能 → 傳能 → 作功", w * 0.08, h * 0.18, "#e2e8f0");
    label(ctx, "例：電梯馬達 → 齒輪／鋼纜／滑輪 → 廂體升降", w * 0.08, h * 0.78, "#94a3b8");
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  /* —— 簡單機械 —— */
  function drawLever(ctx, c, t) {
    const w = W(c), h = H(c);
    const cx = w * 0.5, cy = h * 0.55;
    const ang = 0.35 * Math.sin(t * 1.4);
    // fulcrum
    ctx.fillStyle = "#64748b";
    ctx.beginPath();
    ctx.moveTo(cx - 28, cy + 50);
    ctx.lineTo(cx + 28, cy + 50);
    ctx.lineTo(cx, cy + 8);
    ctx.closePath();
    ctx.fill();
    // beam
    ctx.save();
    ctx.translate(cx, cy + 8);
    ctx.rotate(ang);
    ctx.strokeStyle = "#fbbf24";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-140, 0);
    ctx.lineTo(140, 0);
    ctx.stroke();
    // loads
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(-155, -8, 28, 28);
    ctx.fillStyle = "#f87171";
    ctx.fillRect(127, -8, 28, 28);
    ctx.restore();
    label(ctx, "支點", cx - 14, cy + 72, "#94a3b8");
    label(ctx, "施力", cx - 170, cy - 30, "#38bdf8");
    label(ctx, "阻力", cx + 120, cy - 30, "#f87171");
    arrow(ctx, cx - 140, cy - 50 + ang * 80, cx - 140, cy - 10 + ang * 40, "#38bdf8");
  }

  function drawSmPulley(ctx, c, t) {
    const w = W(c), h = H(c);
    const cx = w * 0.45, cy = h * 0.32;
    const ang = t * 2;
    // wheel
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, 42, 0, Math.PI * 2);
    ctx.stroke();
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ang);
    ctx.strokeStyle = "#fbbf24";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(42, 0);
    ctx.stroke();
    ctx.restore();
    // rope
    const pull = (Math.sin(t * 1.5) + 1) * 40;
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx + 42, cy);
    ctx.lineTo(cx + 42, cy + 80 + pull);
    ctx.moveTo(cx - 42, cy);
    ctx.lineTo(cx - 42, cy + 120 - pull);
    ctx.stroke();
    // hook load
    ctx.fillStyle = "#f87171";
    roundRect(ctx, cx - 58, cy + 120 - pull, 32, 28, 4);
    ctx.fill();
    ctx.fillStyle = "#38bdf8";
    roundRect(ctx, cx + 30, cy + 80 + pull, 24, 18, 3);
    ctx.fill();
    arrow(ctx, cx + 70, cy + 70, cx + 70, cy + 110, "#38bdf8");
    label(ctx, "拉 ↓", cx + 78, cy + 95, "#38bdf8");
    label(ctx, "負載 ↑", cx - 100, cy + 130 - pull, "#f87171");
  }

  function drawWheel(ctx, c, t) {
    const w = W(c), h = H(c);
    const cx = w * 0.5, cy = h * 0.48;
    const ang = t * 1.6;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ang);
    ctx.strokeStyle = "#60a5fa";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(0, 0, 90, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "#fbbf24";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(0, 0, 28, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(28 * Math.cos(a), 28 * Math.sin(a));
      ctx.lineTo(90 * Math.cos(a), 90 * Math.sin(a));
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    ctx.restore();
    label(ctx, "輪", cx + 70, cy - 100, "#60a5fa");
    label(ctx, "軸", cx + 10, cy + 8, "#fbbf24");
  }

  function drawPlane(ctx, c, t) {
    const w = W(c), h = H(c);
    const x0 = w * 0.12, y0 = h * 0.72, x1 = w * 0.82, y1 = h * 0.28;
    ctx.strokeStyle = "#64748b";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.lineTo(x1, y0);
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = "rgba(51,65,85,.5)";
    ctx.fill();
    const u = (Math.sin(t * 0.9) + 1) / 2;
    const bx = x0 + (x1 - x0 - 40) * u;
    const by = y0 + (y1 - y0) * u - 22;
    ctx.fillStyle = "#38bdf8";
    roundRect(ctx, bx, by, 36, 28, 4);
    ctx.fill();
    arrow(ctx, bx - 10, by + 40, bx + 40, by - 10, "#fbbf24");
    label(ctx, "沿斜面 ↑（省力）", w * 0.12, h * 0.18, "#e2e8f0");
  }

  function drawWedge(ctx, c, t) {
    const w = W(c), h = H(c);
    const drop = ((t * 40) % 80);
    const tipY = h * 0.28 + drop;
    ctx.fillStyle = "#fbbf24";
    ctx.beginPath();
    ctx.moveTo(w * 0.5, tipY);
    ctx.lineTo(w * 0.38, tipY + 110);
    ctx.lineTo(w * 0.62, tipY + 110);
    ctx.closePath();
    ctx.fill();
    // split blocks
    const split = Math.min(drop / 2, 30);
    ctx.fillStyle = "#64748b";
    roundRect(ctx, w * 0.22 - split, h * 0.62, 90, 50, 4);
    ctx.fill();
    roundRect(ctx, w * 0.55 + split, h * 0.62, 90, 50, 4);
    ctx.fill();
    arrow(ctx, w * 0.5, tipY - 40, w * 0.5, tipY - 8, "#38bdf8");
    arrow(ctx, w * 0.35, h * 0.7, w * 0.22, h * 0.7, "#f87171");
    arrow(ctx, w * 0.65, h * 0.7, w * 0.78, h * 0.7, "#f87171");
    label(ctx, "推入 ↓ → 分開 ← →", w * 0.12, h * 0.16, "#e2e8f0");
  }

  function drawScrew(ctx, c, t) {
    const w = W(c), h = H(c);
    const cx = w * 0.45;
    const ang = t * 2.5;
    const advance = ((t * 18) % 100);
    ctx.save();
    ctx.translate(cx, h * 0.25 + advance * 0.4);
    // shank
    ctx.fillStyle = "#94a3b8";
    roundRect(ctx, -16, 0, 32, 160, 4);
    ctx.fill();
    // threads
    ctx.strokeStyle = "#fbbf24";
    ctx.lineWidth = 3;
    for (let i = 0; i < 8; i++) {
      const y = 20 + i * 16;
      const phase = ang + i * 0.8;
      ctx.beginPath();
      ctx.moveTo(-18, y + 4 * Math.sin(phase));
      ctx.lineTo(18, y + 4 * Math.sin(phase + Math.PI));
      ctx.stroke();
    }
    // head
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-12 * Math.cos(ang), -12 * Math.sin(ang));
    ctx.lineTo(12 * Math.cos(ang), 12 * Math.sin(ang));
    ctx.stroke();
    ctx.restore();
    arrow(ctx, cx + 60, h * 0.3, cx + 60, h * 0.55, "#38bdf8");
    label(ctx, "旋轉 → 直線前進", cx + 70, h * 0.42, "#38bdf8");
  }

  /* —— 四種運動 —— */
  function drawLinear(ctx, c, t) {
    const w = W(c), h = H(c);
    const y = h * 0.5;
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(w * 0.1, y);
    ctx.lineTo(w * 0.9, y);
    ctx.stroke();
    const x = w * 0.15 + ((t * 80) % (w * 0.65));
    ctx.fillStyle = "#38bdf8";
    roundRect(ctx, x, y - 22, 56, 44, 6);
    ctx.fill();
    arrow(ctx, x + 60, y - 40, x + 110, y - 40, "#fbbf24");
    label(ctx, "運動方向 →", x + 60, y - 50, "#fbbf24");
    label(ctx, "直線運動（Linear）", w * 0.1, h * 0.18, "#e2e8f0");
  }

  function drawRecip(ctx, c, t) {
    const w = W(c), h = H(c);
    const y = h * 0.5;
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(w * 0.15, y);
    ctx.lineTo(w * 0.85, y);
    ctx.stroke();
    // end stops
    ctx.fillStyle = "#64748b";
    ctx.fillRect(w * 0.12, y - 30, 8, 60);
    ctx.fillRect(w * 0.85, y - 30, 8, 60);
    const u = (Math.sin(t * 2) + 1) / 2;
    const x = w * 0.18 + u * (w * 0.55);
    const goingRight = Math.cos(t * 2) > 0;
    ctx.fillStyle = "#a78bfa";
    roundRect(ctx, x, y - 22, 56, 44, 6);
    ctx.fill();
    if (goingRight) arrow(ctx, x + 60, y - 42, x + 105, y - 42, "#fbbf24");
    else arrow(ctx, x - 5, y - 42, x - 50, y - 42, "#fbbf24");
    label(ctx, "往復：方向週期反轉", w * 0.15, h * 0.18, "#e2e8f0");
  }

  function drawRotary(ctx, c, t) {
    const w = W(c), h = H(c);
    const cx = w * 0.5, cy = h * 0.5;
    const dir = state.cw ? 1 : -1;
    const ang = t * 1.8 * dir;
    ctx.strokeStyle = "#fb923c";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx, cy, 100, 0, Math.PI * 2);
    ctx.stroke();
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ang);
    ctx.fillStyle = "#fbbf24";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(100, 0);
    ctx.lineTo(88, 12);
    ctx.lineTo(88, -12);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    // curved direction hint
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    const a0 = -1.2, a1 = 1.2;
    for (let i = 0; i <= 20; i++) {
      const a = state.cw ? a0 + (a1 - a0) * (i / 20) : a1 - (a1 - a0) * (i / 20);
      const r = 125;
      const x = cx + r * Math.cos(a);
      const y = cy + r * Math.sin(a);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    label(ctx, state.cw ? "轉動方向：順時針 CW" : "轉動方向：逆時針 CCW", w * 0.12, h * 0.14, "#e2e8f0");
  }

  function drawOsc(ctx, c, t) {
    const w = W(c), h = H(c);
    const cx = w * 0.5, cy = h * 0.28;
    const ang = 0.7 * Math.sin(t * 1.6);
    ctx.fillStyle = "#64748b";
    ctx.beginPath();
    ctx.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ang);
    ctx.strokeStyle = "#22d3ee";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 160);
    ctx.stroke();
    ctx.fillStyle = "#67e8f9";
    ctx.beginPath();
    ctx.arc(0, 160, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    // arc guide
    ctx.strokeStyle = "#334155";
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.arc(cx, cy, 160, Math.PI / 2 - 0.75, Math.PI / 2 + 0.75);
    ctx.stroke();
    ctx.setLineDash([]);
    label(ctx, "搖擺：弧形來回（有限位角）", w * 0.12, h * 0.14, "#e2e8f0");
  }

  /* —— 複合 —— */
  function drawCPulley(ctx, c, t) {
    drawSmPulley(ctx, c, t);
    label(ctx, "輸入旋轉 → 滑輪 → 輸出直線", W(c) * 0.08, H(c) * 0.9, "#86efac");
  }

  function drawCam(ctx, c, t) {
    const w = W(c), h = H(c);
    const cx = w * 0.42, cy = h * 0.55;
    const ang = t * 1.8;
    // plate cam (eccentric circle approx)
    const R = 70, e = 28;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ang);
    ctx.fillStyle = "#fb923c";
    ctx.beginPath();
    ctx.arc(e, 0, R, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.arc(0, 0, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    // follower height from cam radius in vertical direction
    const lift = e * Math.cos(ang) + R;
    const fy = cy - lift - 8;
    ctx.fillStyle = "#38bdf8";
    roundRect(ctx, cx - 14, fy - 70, 28, 70, 4);
    ctx.fill();
    ctx.strokeStyle = "#64748b";
    ctx.lineWidth = 2;
    ctx.strokeRect(cx - 22, h * 0.08, 44, h * 0.45);
    arrow(ctx, cx + 100, cy, cx + 140, cy, "#fbbf24");
    label(ctx, "凸輪旋轉", cx + 100, cy - 12, "#fbbf24");
    arrow(ctx, cx + 50, fy - 30, cx + 50, fy + 10, "#86efac");
    label(ctx, "隨動件升降", cx + 58, fy - 10, "#86efac");
  }

  function drawCrank(ctx, c, t) {
    const w = W(c), h = H(c);
    const cx = w * 0.32, cy = h * 0.55;
    const crankR = 55;
    const rod = 140;
    const ang = t * 2;
    const jx = cx + crankR * Math.cos(ang);
    const jy = cy + crankR * Math.sin(ang);
    // slider x from linkage
    const sx = jx + Math.sqrt(Math.max(1, rod * rod - (jy - cy) * (jy - cy)));
    // rail
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(w * 0.45, cy);
    ctx.lineTo(w * 0.9, cy);
    ctx.stroke();
    // crank
    ctx.strokeStyle = "#fb923c";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(jx, jy);
    ctx.stroke();
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fill();
    // rod
    ctx.strokeStyle = "#fbbf24";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(jx, jy);
    ctx.lineTo(sx, cy);
    ctx.stroke();
    // slider
    ctx.fillStyle = "#a78bfa";
    roundRect(ctx, sx - 22, cy - 20, 44, 40, 5);
    ctx.fill();
    label(ctx, "曲柄", cx - 30, cy + 70, "#fb923c");
    label(ctx, "連桿", (jx + sx) / 2, cy - 30, "#fbbf24");
    label(ctx, "滑塊", sx - 10, cy + 50, "#a78bfa");
  }

  function drawBevel(ctx, c, t) {
    const w = W(c), h = H(c);
    const ang = t * 1.5;
    // gear A (facing right) — ellipse
    const ax = w * 0.38, ay = h * 0.5;
    ctx.save();
    ctx.translate(ax, ay);
    ctx.strokeStyle = "#60a5fa";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(0, 0, 28, 70, 0, 0, Math.PI * 2);
    ctx.stroke();
    // teeth marks
    for (let i = 0; i < 8; i++) {
      const a = ang + (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(20 * Math.cos(a) * 0.3, 60 * Math.sin(a));
      ctx.lineTo(32 * Math.cos(a) * 0.3, 75 * Math.sin(a));
      ctx.stroke();
    }
    ctx.restore();
    // gear B (facing up)
    const bx = w * 0.55, by = h * 0.5;
    ctx.save();
    ctx.translate(bx, by);
    ctx.strokeStyle = "#fb923c";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(0, 0, 70, 28, 0, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = -ang + (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(60 * Math.cos(a), 20 * Math.sin(a) * 0.3);
      ctx.lineTo(75 * Math.cos(a), 32 * Math.sin(a) * 0.3);
      ctx.stroke();
    }
    ctx.restore();
    // axes
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(ax - 80, ay);
    ctx.lineTo(ax + 20, ay);
    ctx.moveTo(bx, by - 20);
    ctx.lineTo(bx, by + 90);
    ctx.stroke();
    label(ctx, "軸 A 旋轉", ax - 90, ay - 90, "#60a5fa");
    label(ctx, "軸 B 旋轉（改方向）", bx + 20, by + 100, "#fb923c");
  }

  function drawWorm(ctx, c, t) {
    const w = W(c), h = H(c);
    const ang = t * 2.2;
    // worm (horizontal screw)
    const wx = w * 0.28, wy = h * 0.45;
    ctx.fillStyle = "#94a3b8";
    roundRect(ctx, wx, wy - 14, 160, 28, 8);
    ctx.fill();
    ctx.strokeStyle = "#fbbf24";
    ctx.lineWidth = 3;
    for (let i = 0; i < 7; i++) {
      const x = wx + 18 + i * 20;
      const yoff = 6 * Math.sin(ang + i);
      ctx.beginPath();
      ctx.moveTo(x, wy - 12 + yoff);
      ctx.lineTo(x + 8, wy + 12 - yoff);
      ctx.stroke();
    }
    // worm wheel
    const gx = wx + 180, gy = wy;
    ctx.save();
    ctx.translate(gx, gy);
    ctx.rotate(ang * 0.25);
    ctx.strokeStyle = "#fb923c";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, 0, 55, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      ctx.beginPath();
      ctx.moveTo(42 * Math.cos(a), 42 * Math.sin(a));
      ctx.lineTo(55 * Math.cos(a), 55 * Math.sin(a));
      ctx.stroke();
    }
    ctx.restore();
    label(ctx, "蝸桿（快轉）", wx, wy - 36, "#fbbf24");
    label(ctx, "渦輪（慢轉）", gx - 20, gy + 80, "#fb923c");
  }


  /* —— 自動機械：共用木件／模型 —— */
  const WOOD = {
    light: "#e8d0a8",
    mid: "#d2ae74",
    dark: "#a67c45",
    line: "#6b4d28",
    shade: "#8d6236",
    top: "#f0e0c0",
  };

  function woodRect(ctx, x, y, w, h, r) {
    r = r == null ? 3 : r;
    ctx.fillStyle = WOOD.mid;
    if (r) {
      roundRect(ctx, x, y, w, h, r);
      ctx.fill();
      ctx.strokeStyle = WOOD.line;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    } else {
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = WOOD.line;
      ctx.lineWidth = 1.4;
      ctx.strokeRect(x, y, w, h);
    }
    ctx.strokeStyle = "rgba(107,77,40,.28)";
    ctx.lineWidth = 1;
    const n = Math.max(1, Math.floor(h / 16));
    for (let i = 1; i <= n; i++) {
      const yy = y + (h * i) / (n + 1);
      ctx.beginPath();
      ctx.moveTo(x + 3, yy);
      ctx.lineTo(x + w - 3, yy);
      ctx.stroke();
    }
  }

  function woodPlank(ctx, x, y, w, h, r) {
    r = r == null ? 3 : r;
    ctx.fillStyle = WOOD.light;
    roundRect(ctx, x, y, w, h, r);
    ctx.fill();
    ctx.strokeStyle = WOOD.line;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.strokeStyle = "rgba(107,77,40,.25)";
    ctx.lineWidth = 1;
    for (let i = 1; i <= 2; i++) {
      const yy = y + (h * i) / 3;
      ctx.beginPath();
      ctx.moveTo(x + 4, yy);
      ctx.lineTo(x + w - 4, yy);
      ctx.stroke();
    }
  }

  function drawBushing(ctx, x, y, r) {
    ctx.fillStyle = "#cbb896";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = WOOD.line;
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.fillStyle = "#8a7350";
    ctx.beginPath();
    ctx.arc(x, y, r * 0.45, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawDowelH(ctx, x1, y, x2, r) {
    ctx.fillStyle = WOOD.light;
    ctx.fillRect(Math.min(x1, x2), y - r, Math.abs(x2 - x1), r * 2);
    ctx.strokeStyle = WOOD.line;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(Math.min(x1, x2), y - r, Math.abs(x2 - x1), r * 2);
    ctx.fillStyle = WOOD.top;
    ctx.beginPath();
    ctx.arc(x2, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  function drawToyFigure(ctx, x, sitY, lean, s) {
    s = s == null ? 1 : s;
    ctx.save();
    ctx.translate(x, sitY);
    ctx.rotate(lean || 0);
    ctx.fillStyle = "#c44c44";
    ctx.beginPath();
    ctx.ellipse(0, -15 * s, 13.5 * s, 15.5 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#8a2e2b";
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = "#f3d5b6";
    ctx.beginPath();
    ctx.arc(0, -36 * s, 12.5 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#c4a286";
    ctx.stroke();
    ctx.fillStyle = "#4a3226";
    ctx.beginPath();
    ctx.arc(-4 * s, -38 * s, 1.35 * s, 0, Math.PI * 2);
    ctx.arc(4 * s, -38 * s, 1.35 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#4a3226";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(0, -35 * s, 3.2 * s, 0.15, Math.PI - 0.15);
    ctx.stroke();
    ctx.restore();
  }

  function drawCrankBoss(ctx, sx, sy, ang, discR) {
    ctx.fillStyle = WOOD.top;
    ctx.beginPath();
    ctx.arc(sx, sy, discR, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = WOOD.line;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(sx, sy, discR * 0.38, 0, Math.PI * 2);
    ctx.strokeStyle = WOOD.shade;
    ctx.lineWidth = 1.3;
    ctx.stroke();
    const hx = sx + Math.cos(ang) * discR * 0.7;
    const hy = sy + Math.sin(ang) * discR * 0.7;
    ctx.strokeStyle = WOOD.mid;
    ctx.lineCap = "round";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.lineTo(hx + 16, hy + 7);
    ctx.stroke();
    ctx.fillStyle = WOOD.light;
    ctx.beginPath();
    ctx.arc(hx + 16, hy + 7, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = WOOD.line;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fillStyle = WOOD.shade;
    ctx.beginPath();
    ctx.arc(hx, hy, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawTable(ctx, w, h) {
    ctx.fillStyle = "#243044";
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.88, w * 0.42, h * 0.055, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  /* 上下：曲柄 → 軸 → 偏心凸輪 → 垂直隨動件＋模型 */
  function drawAutoUpDown(ctx, c, t) {
    const w = W(c), h = H(c);
    drawTable(ctx, w, h);
    const ang = t * 1.55;
    const leftX = w * 0.2, rightX = w * 0.62;
    const topY = h * 0.36, botY = h * 0.84;
    const postW = Math.max(16, w * 0.028);
    const railH = Math.max(14, h * 0.045);
    const axY = h * 0.62;
    const axX = (leftX + rightX) / 2 + postW / 2;
    const e = Math.min(18, h * 0.048);
    const R = Math.min(54, h * 0.14);
    const camCx = axX + e * Math.cos(ang);
    const camCy = axY + e * Math.sin(ang);
    const contactY = camCy - R;
    const footH = Math.max(12, h * 0.035);
    const footW = Math.max(30, e * 2 + 18);
    const rodX = axX;
    const rodW = Math.max(6, w * 0.008);
    const guideY = topY - railH / 2;
    const footTop = contactY - footH;
    const rodLen = (axY - R - footH) - (guideY - h * 0.055);
    const rodTop = footTop - rodLen;
    const rising = Math.cos(ang) < 0;

    woodPlank(ctx, leftX - 8, botY - railH, rightX - leftX + postW + 16, railH + 6, 4);
    ctx.fillStyle = WOOD.shade;
    ctx.fillRect(leftX - 8, botY + 2, rightX - leftX + postW + 16, 6);
    woodRect(ctx, leftX, topY, postW, botY - topY - railH + 4, 3);
    ctx.fillStyle = WOOD.shade;
    ctx.fillRect(leftX + postW, topY + 3, 7, botY - topY - railH);
    woodPlank(ctx, leftX - 4, topY - railH, rightX - leftX + postW + 8, railH, 3);
    ctx.fillStyle = WOOD.top;
    ctx.fillRect(leftX - 4, topY - railH, rightX - leftX + postW + 8, 5);

    drawBushing(ctx, leftX + postW / 2, axY, Math.max(9, postW * 0.42));
    drawDowelH(ctx, leftX + postW / 2, axY, rightX + postW + 18, 5);

    ctx.save();
    ctx.translate(camCx, camCy);
    ctx.rotate(ang);
    const camGrad = ctx.createRadialGradient(-R * 0.2, -R * 0.2, 8, 0, 0, R);
    camGrad.addColorStop(0, "#6a6560");
    camGrad.addColorStop(1, "#3a3734");
    ctx.fillStyle = camGrad;
    ctx.beginPath();
    ctx.arc(0, 0, R, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#1f1d1b";
    ctx.lineWidth = 2.2;
    ctx.stroke();
    ctx.strokeStyle = "rgba(20,18,16,.35)";
    ctx.lineWidth = 1;
    for (let i = 1; i <= 3; i++) {
      ctx.beginPath();
      ctx.arc(0, 0, R * (0.35 + i * 0.18), 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    ctx.strokeStyle = "#fbbf24";
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(axX, axY);
    ctx.lineTo(camCx, camCy);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = WOOD.light;
    ctx.beginPath();
    ctx.arc(axX, axY, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = WOOD.line;
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.fillStyle = "#fbbf24";
    ctx.beginPath();
    ctx.arc(camCx, camCy, 3, 0, Math.PI * 2);
    ctx.fill();

    woodRect(ctx, rodX - footW / 2, footTop, footW, footH, 3);
    ctx.fillStyle = WOOD.light;
    ctx.fillRect(rodX - rodW / 2, rodTop, rodW, footTop - rodTop + 2);
    ctx.strokeStyle = WOOD.line;
    ctx.lineWidth = 1.1;
    ctx.strokeRect(rodX - rodW / 2, rodTop, rodW, footTop - rodTop + 2);
    woodPlank(ctx, rodX - 22, topY - railH - 6, 44, 16, 3);
    ctx.fillStyle = "#5a4630";
    ctx.beginPath();
    ctx.arc(rodX, guideY, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = WOOD.light;
    ctx.fillRect(rodX - rodW / 2, rodTop, rodW, Math.max(8, guideY - rodTop));
    ctx.strokeStyle = WOOD.line;
    ctx.strokeRect(rodX - rodW / 2, rodTop, rodW, Math.max(8, guideY - rodTop));

    drawToyFigure(ctx, rodX, rodTop + 2, 0, 1);

    woodRect(ctx, rightX, topY, postW, botY - topY - railH + 4, 3);
    ctx.fillStyle = WOOD.shade;
    ctx.fillRect(rightX + postW, topY + 3, 8, botY - topY - railH);
    drawBushing(ctx, rightX + postW / 2, axY, Math.max(9, postW * 0.42));
    drawDowelH(ctx, rightX + postW / 2, axY, rightX + postW + 22, 5);
    drawCrankBoss(ctx, rightX + postW + 28, axY, ang, Math.min(34, h * 0.1));
    woodPlank(ctx, rightX - 10, botY + 2, postW + 36, 10, 2);

    label(ctx, "曲柄（輸入：旋轉）", rightX + postW + 8, axY - 50, "#fbbf24");
    arrow(ctx, rightX + postW + 70, axY - 42, rightX + postW + 40, axY - 22, "#fbbf24");
    label(ctx, "偏心凸輪", Math.max(8, axX - 150), axY + 10, "#fb923c");
    arrow(ctx, axX - 70, axY + 4, axX - R - 8, camCy, "#fb923c");
    label(ctx, "隨動件", rodX + 40, contactY - 8, "#38bdf8");
    if (rising) arrow(ctx, rodX + 36, rodTop - 8, rodX + 36, rodTop - 36, "#86efac");
    else arrow(ctx, rodX + 36, rodTop - 36, rodX + 36, rodTop - 8, "#86efac");
    label(ctx, rising ? "輸出：上" : "輸出：下", rodX + 46, rodTop - 20, "#86efac");
    label(ctx, "轉軸", leftX - 8, axY - 18, "#e2e8f0");
    label(ctx, "木製框架 · 導軌限位垂直升降", w * 0.08, h * 0.1, "#e2e8f0");
  }

  /* 左右搖擺：曲柄＋連桿＋搖桿 */
  function drawAutoRock(ctx, c, t) {
    const w = W(c), h = H(c);
    drawTable(ctx, w, h);
    const ang = t * 1.65;
    const leftX = w * 0.22, rightX = w * 0.64;
    const topY = h * 0.48, botY = h * 0.84;
    const postW = Math.max(16, w * 0.028);
    const railH = Math.max(14, h * 0.045);
    const axY = h * 0.68;
    const crankX = (leftX + rightX) / 2 + postW / 2;
    const pivotX = crankX;
    const pivotY = topY - railH / 2;
    const D = axY - pivotY;
    const crankR = D * 0.28;
    const armLen = D * 0.72;
    const rodLen = D * 0.75;
    const pinX = crankX + crankR * Math.cos(ang);
    const pinY = axY + crankR * Math.sin(ang);

    woodPlank(ctx, leftX - 8, botY - railH, rightX - leftX + postW + 16, railH + 6, 4);
    woodRect(ctx, leftX, topY, postW, botY - topY - railH + 4, 3);
    ctx.fillStyle = WOOD.shade;
    ctx.fillRect(leftX + postW, topY + 3, 7, botY - topY - railH);
    woodPlank(ctx, leftX - 4, topY - railH, rightX - leftX + postW + 8, railH, 3);
    ctx.fillStyle = WOOD.top;
    ctx.fillRect(leftX - 4, topY - railH, rightX - leftX + postW + 8, 5);

    drawBushing(ctx, leftX + postW / 2, axY, Math.max(9, postW * 0.42));
    drawDowelH(ctx, leftX + postW / 2, axY, rightX + postW + 18, 5);

    ctx.fillStyle = WOOD.dark;
    ctx.beginPath();
    ctx.arc(crankX, axY, crankR + 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = WOOD.line;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = WOOD.mid;
    ctx.beginPath();
    ctx.arc(crankX, axY, crankR - 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#fb923c";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(crankX, axY);
    ctx.lineTo(pinX, pinY);
    ctx.stroke();
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.arc(pinX, pinY, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = WOOD.line;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    const d = Math.hypot(pinX - pivotX, pinY - pivotY) || 1e-6;
    const cosA = (armLen * armLen + d * d - rodLen * rodLen) / (2 * armLen * d);
    const alpha = Math.acos(Math.max(-1, Math.min(1, cosA)));
    const angVP = Math.atan2(pinY - pivotY, pinX - pivotX);
    const cand = [angVP + alpha, angVP - alpha];
    function armEnd(a) {
      return { x: pivotX + armLen * Math.cos(a), y: pivotY + armLen * Math.sin(a), a: a };
    }
    const ends = cand.map(armEnd);
    // open config: arm stays below the pivot
    let A = ends[0];
    ends.forEach((p) => {
      if (p.y > A.y) A = p;
    });
    const lean = Math.atan2(pivotX - A.x, A.y - pivotY);

    ctx.strokeStyle = "#fbbf24";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(pinX, pinY);
    ctx.lineTo(A.x, A.y);
    ctx.stroke();
    ctx.fillStyle = "#fde68a";
    ctx.beginPath();
    ctx.arc(A.x, A.y, 5, 0, Math.PI * 2);
    ctx.fill();

    // rigid rocker: downward arm + upward post
    ctx.save();
    ctx.translate(pivotX, pivotY);
    ctx.rotate(lean);
    ctx.strokeStyle = WOOD.mid;
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, armLen);
    ctx.stroke();
    ctx.strokeStyle = WOOD.light;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -h * 0.22);
    ctx.stroke();
    ctx.restore();

    woodPlank(ctx, pivotX - 18, pivotY - 8, 36, 16, 3);
    ctx.fillStyle = "#64748b";
    ctx.beginPath();
    ctx.arc(pivotX, pivotY, 6, 0, Math.PI * 2);
    ctx.fill();

    const figX = pivotX + Math.sin(lean) * (h * 0.22);
    const figSit = pivotY - Math.cos(lean) * (h * 0.22);
    drawToyFigure(ctx, figX, figSit, lean, 1.05);

    woodRect(ctx, rightX, topY, postW, botY - topY - railH + 4, 3);
    ctx.fillStyle = WOOD.shade;
    ctx.fillRect(rightX + postW, topY + 3, 8, botY - topY - railH);
    drawBushing(ctx, rightX + postW / 2, axY, Math.max(9, postW * 0.42));
    drawDowelH(ctx, rightX + postW / 2, axY, rightX + postW + 22, 5);
    drawCrankBoss(ctx, rightX + postW + 28, axY, ang, Math.min(34, h * 0.1));

    label(ctx, "曲柄（輸入：旋轉）", rightX + postW + 8, axY - 50, "#fbbf24");
    label(ctx, "連桿", (pinX + A.x) / 2 + 12, (pinY + A.y) / 2, "#fbbf24");
    label(ctx, "支點", pivotX + 24, pivotY + 22, "#94a3b8");
    label(ctx, "搖桿", pivotX - 86, pivotY + 16, "#22d3ee");
    const pinVx = -crankR * Math.sin(ang);
    if (pinVx > 0) arrow(ctx, figX + 28, figSit - 48, figX + 68, figSit - 48, "#86efac");
    else arrow(ctx, figX - 28, figSit - 48, figX - 68, figSit - 48, "#86efac");
    label(ctx, "輸出：左右搖擺", w * 0.08, h * 0.1, "#86efac");
    label(ctx, "有限位角 · 唔會成圈轉", w * 0.08, h * 0.16, "#94a3b8");
  }

  /* 前後移動：曲柄滑塊，滑座沿深度方向往復 */
  function drawAutoForth(ctx, c, t) {
    const w = W(c), h = H(c);
    const S = Math.min(w / 900, h / 420);
    const ox = w * 0.12;
    const oy = h * 0.14;
    function iso(x, y, z) {
      return { x: ox + (x + z * 0.62) * S, y: oy + (y + z * 0.5) * S };
    }
    function woodQuad(p1, p2, p3, p4, col) {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.lineTo(p3.x, p3.y);
      ctx.lineTo(p4.x, p4.y);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = WOOD.line;
      ctx.lineWidth = 1.3;
      ctx.stroke();
    }

    const ang = t * 1.65;
    const frameW = 250, frameD = 230, frameH = 145;
    const railY = 22;
    const midX = frameW * 0.48;
    const crankR = 32;
    const cz = 48;
    const cy = 52;
    const crankX = midX + 28;
    const rodLen = 128;
    const pinY = cy + crankR * Math.sin(ang);
    const pinZ = cz + crankR * Math.cos(ang);
    const attachY = railY - 4;
    const dy = attachY - pinY;
    const dz = Math.sqrt(Math.max(4, rodLen * rodLen - dy * dy));
    const sZ = pinZ + dz;

    // ground
    const g1 = iso(-16, frameH + 8, -16);
    const g2 = iso(frameW + 40, frameH + 8, -16);
    const g3 = iso(frameW + 40, frameH + 8, frameD + 16);
    const g4 = iso(-16, frameH + 8, frameD + 16);
    ctx.fillStyle = "#243044";
    ctx.beginPath();
    ctx.moveTo(g1.x, g1.y);
    ctx.lineTo(g2.x, g2.y);
    ctx.lineTo(g3.x, g3.y);
    ctx.lineTo(g4.x, g4.y);
    ctx.closePath();
    ctx.fill();

    // back of the box
    woodQuad(iso(0, 0, 0), iso(16, 0, 0), iso(16, frameH, 0), iso(0, frameH, 0), WOOD.dark);
    woodQuad(iso(frameW - 16, 0, 0), iso(frameW, 0, 0), iso(frameW, frameH, 0), iso(frameW - 16, frameH, 0), WOOD.dark);
    woodQuad(iso(0, 0, 0), iso(frameW, 0, 0), iso(frameW, 14, 0), iso(0, 14, 0), WOOD.shade);
    woodQuad(iso(0, frameH - 12, 0), iso(frameW, frameH - 12, 0), iso(frameW, frameH, 0), iso(0, frameH, 0), WOOD.mid);
    woodQuad(iso(0, frameH, 0), iso(frameW, frameH, 0), iso(frameW, frameH, frameD), iso(0, frameH, frameD), WOOD.dark);
    woodQuad(iso(0, 0, 0), iso(0, 0, frameD), iso(0, frameH, frameD), iso(0, frameH, 0), WOOD.shade);

    // rails along z (後 → 前)
    woodQuad(iso(42, railY, 24), iso(56, railY, 24), iso(56, railY, frameD - 12), iso(42, railY, frameD - 12), WOOD.mid);
    woodQuad(iso(frameW - 66, railY, 24), iso(frameW - 52, railY, 24), iso(frameW - 52, railY, frameD - 12), iso(frameW - 66, railY, frameD - 12), WOOD.mid);

    // shaft across the back + internal crank (y–z plane)
    const shaftL = iso(8, cy, cz);
    const shaftR = iso(frameW + 36, cy, cz);
    ctx.strokeStyle = WOOD.light;
    ctx.lineWidth = 6 * S;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(shaftL.x, shaftL.y);
    ctx.lineTo(shaftR.x, shaftR.y);
    ctx.stroke();
    ctx.strokeStyle = WOOD.line;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    const cc = iso(crankX, cy, cz);
    const pin = iso(crankX, pinY, pinZ);
    // crank disc seen in y–z (ellipse in this view)
    ctx.fillStyle = WOOD.dark;
    ctx.beginPath();
    ctx.ellipse(cc.x, cc.y, crankR * S * 0.55, crankR * S, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = WOOD.line;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.strokeStyle = "#fb923c";
    ctx.lineWidth = 5 * S;
    ctx.beginPath();
    ctx.moveTo(cc.x, cc.y);
    ctx.lineTo(pin.x, pin.y);
    ctx.stroke();
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.arc(cc.x, cc.y, 5 * S, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(pin.x, pin.y, 4.5 * S, 0, Math.PI * 2);
    ctx.fill();

    const slW = 78, slD = 50, slH = 14;
    const slA = iso(midX - slW / 2, railY - slH, sZ - slD / 2);
    const slB = iso(midX + slW / 2, railY - slH, sZ - slD / 2);
    const slC = iso(midX + slW / 2, railY - slH, sZ + slD / 2);
    const slE = iso(midX - slW / 2, railY - slH, sZ + slD / 2);
    const slB2 = iso(midX + slW / 2, railY, sZ - slD / 2);
    const slC2 = iso(midX + slW / 2, railY, sZ + slD / 2);
    const slE2 = iso(midX - slW / 2, railY, sZ + slD / 2);
    const attach = iso(crankX, attachY, sZ);
    ctx.strokeStyle = "#fbbf24";
    ctx.lineWidth = 4.5 * S;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(pin.x, pin.y);
    ctx.lineTo(attach.x, attach.y);
    ctx.stroke();
    woodQuad(slA, slB, slC, slE, WOOD.light);
    woodQuad(slE, slC, slC2, slE2, WOOD.shade);
    woodQuad(slB, slC, slC2, slB2, WOOD.dark);

    const fig = iso(midX, railY - slH, sZ);
    drawToyFigure(ctx, fig.x, fig.y, 0, 1.05);

    // front corner posts (sides only, so the figure stays visible)
    woodQuad(iso(0, 0, frameD), iso(16, 0, frameD), iso(16, frameH, frameD), iso(0, frameH, frameD), WOOD.mid);
    woodQuad(iso(frameW - 16, 0, frameD), iso(frameW, 0, frameD), iso(frameW, frameH, frameD), iso(frameW - 16, frameH, frameD), WOOD.mid);
    woodQuad(iso(0, 0, frameD), iso(36, 0, frameD), iso(36, 14, frameD), iso(0, 14, frameD), WOOD.light);
    woodQuad(iso(frameW - 36, 0, frameD), iso(frameW, 0, frameD), iso(frameW, 14, frameD), iso(frameW - 36, 14, frameD), WOOD.light);

    // external crank handle on the back-right shaft end
    const handle = iso(frameW + 48, cy, cz);
    drawCrankBoss(ctx, handle.x, handle.y, ang, 24);

    const frontLbl = iso(midX, frameH + 20, frameD + 8);
    const backLbl = iso(midX, frameH + 20, -14);
    label(ctx, "前", frontLbl.x - 8, frontLbl.y, "#86efac");
    label(ctx, "後", backLbl.x - 8, backLbl.y, "#94a3b8");
    const goingFront = Math.sin(ang) < 0;
    if (goingFront) {
      arrow(ctx, fig.x - 16, fig.y - 44, fig.x + 8, fig.y - 18, "#86efac");
      label(ctx, "輸出：向前", fig.x - 108, fig.y - 20, "#86efac");
    } else {
      arrow(ctx, fig.x + 8, fig.y - 18, fig.x - 24, fig.y - 50, "#86efac");
      label(ctx, "輸出：向後", fig.x - 112, fig.y - 54, "#86efac");
    }
    label(ctx, "曲柄（輸入：旋轉）", handle.x + 10, handle.y - 46, "#fbbf24");
    label(ctx, "滑座沿導軌前後往復", w * 0.06, h * 0.09, "#e2e8f0");
    label(ctx, "連桿", pin.x + 16, pin.y - 16, "#fbbf24");
    label(ctx, "滑座", fig.x - 70, fig.y + 18, "#38bdf8");
  }

  /* 轉動：水平軸 → 冠齒輪 → 垂直軸連續轉 */
  function drawAutoSpin(ctx, c, t) {
    const w = W(c), h = H(c);
    drawTable(ctx, w, h);
    const ang = t * 1.6;
    const leftX = w * 0.2, rightX = w * 0.62;
    const topY = h * 0.36, botY = h * 0.8;
    const postW = Math.max(16, w * 0.028);
    const railH = Math.max(14, h * 0.045);
    const axY = h * 0.62;
    const midX = (leftX + rightX) / 2 + postW / 2;
    const gearRatio = 0.45;
    const vertAng = -ang * gearRatio;

    woodPlank(ctx, leftX - 8, botY - railH, rightX - leftX + postW + 16, railH + 6, 4);
    woodRect(ctx, leftX, topY, postW, botY - topY - railH + 4, 3);
    ctx.fillStyle = WOOD.shade;
    ctx.fillRect(leftX + postW, topY + 3, 7, botY - topY - railH);
    woodPlank(ctx, leftX - 4, topY - railH, rightX - leftX + postW + 8, railH, 3);
    ctx.fillStyle = WOOD.top;
    ctx.fillRect(leftX - 4, topY - railH, rightX - leftX + postW + 8, 5);

    drawBushing(ctx, leftX + postW / 2, axY, Math.max(9, postW * 0.42));
    drawDowelH(ctx, leftX + postW / 2, axY, midX + 8, 5);

    // pinion on horizontal shaft (pins around a small disc, meshing upward)
    const pinR = 22;
    ctx.fillStyle = WOOD.dark;
    ctx.beginPath();
    ctx.arc(midX, axY, pinR, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = WOOD.line;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = ang + (i * Math.PI) / 4;
      const px = midX + Math.cos(a) * pinR;
      const py = axY + Math.sin(a) * pinR;
      ctx.fillStyle = WOOD.light;
      ctx.beginPath();
      ctx.arc(px, py, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = WOOD.line;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // vertical shaft
    const vsX = midX, vsTop = topY - 28, vsBot = axY - pinR + 4;
    ctx.fillStyle = WOOD.light;
    ctx.fillRect(vsX - 4, vsTop, 8, vsBot - vsTop);
    ctx.strokeStyle = WOOD.line;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(vsX - 4, vsTop, 8, vsBot - vsTop);

    // crown gear: ellipse (horizontal disc) with pegs on the rim, sitting on the pinion
    const crownY = axY - pinR - 6;
    const cRx = 48, cRy = 16;
    ctx.save();
    ctx.fillStyle = WOOD.mid;
    ctx.beginPath();
    ctx.ellipse(vsX, crownY, cRx, cRy, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = WOOD.line;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    // underside hint
    ctx.beginPath();
    ctx.ellipse(vsX, crownY + 5, cRx * 0.92, cRy * 0.85, 0, 0, Math.PI);
    ctx.strokeStyle = WOOD.shade;
    ctx.stroke();
    for (let i = 0; i < 12; i++) {
      const a = vertAng + (i * Math.PI) / 6;
      const px = vsX + Math.cos(a) * cRx;
      const py = crownY + Math.sin(a) * cRy;
      // pegs: those near the bottom (sin ~ 1) are closer to the pinion
      ctx.fillStyle = WOOD.light;
      ctx.beginPath();
      ctx.arc(px, py, 3.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = WOOD.line;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.restore();

    // platform on top of vertical shaft
    ctx.save();
    ctx.translate(vsX, vsTop);
    ctx.fillStyle = WOOD.light;
    ctx.beginPath();
    ctx.ellipse(0, 0, 28, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = WOOD.line;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    // rotation marker on the platform
    const mx = Math.cos(vertAng) * 22;
    const my = Math.sin(vertAng) * 8;
    ctx.fillStyle = "#fb923c";
    ctx.beginPath();
    ctx.arc(mx, my, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    drawToyFigure(ctx, vsX, vsTop, 0, 1);
    // arm / flag on the figure to make rotation obvious
    ctx.save();
    ctx.translate(vsX, vsTop - 36);
    const arm = vertAng;
    ctx.strokeStyle = "#fbbf24";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(arm) * 28, Math.sin(arm) * 10);
    ctx.stroke();
    ctx.fillStyle = "#fb923c";
    ctx.beginPath();
    ctx.arc(Math.cos(arm) * 28, Math.sin(arm) * 10, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // right post + crank
    woodRect(ctx, rightX, topY, postW, botY - topY - railH + 4, 3);
    ctx.fillStyle = WOOD.shade;
    ctx.fillRect(rightX + postW, topY + 3, 8, botY - topY - railH);
    drawDowelH(ctx, midX, axY, rightX + postW + 22, 5);
    drawBushing(ctx, rightX + postW / 2, axY, Math.max(9, postW * 0.42));
    drawCrankBoss(ctx, rightX + postW + 28, axY, ang, Math.min(34, h * 0.1));

    label(ctx, "曲柄（輸入：旋轉）", rightX + postW + 8, axY - 50, "#fbbf24");
    label(ctx, "水平軸", leftX - 4, axY - 20, "#e2e8f0");
    label(ctx, "銷輪", midX + 28, axY + 8, "#fb923c");
    label(ctx, "冠齒輪", midX + 58, crownY - 8, "#fbbf24");
    label(ctx, "垂直軸", midX - 90, (vsTop + crownY) / 2, "#38bdf8");
    label(ctx, "輸出：連續轉動", vsX + 40, vsTop - 50, "#86efac");
    // curved arrow around figure
    ctx.strokeStyle = "#86efac";
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 16; i++) {
      const a = -0.8 + (2.2 * i) / 16;
      const rx = 42, ry = 14;
      const x = vsX + Math.cos(a + vertAng) * rx;
      const y = vsTop - 20 + Math.sin(a + vertAng) * ry;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    label(ctx, "水平旋轉 → 冠齒輪 → 垂直旋轉", w * 0.08, h * 0.1, "#e2e8f0");
  }

  // boot
  const embedId = new URLSearchParams(location.search).get("embed");
  const embedOk = !!(embedId && PAGES.some((p) => p.id === embedId));
  if (embedOk) document.documentElement.classList.add("embed");
  buildNav();
  if (embedOk) {
    go(embedId);
  } else {
    const boot = (location.hash || "#home").slice(1);
    const ok = PAGES.some((p) => p.id === boot);
    go(ok ? boot : "home");
    window.addEventListener("hashchange", () => {
      const id = (location.hash || "#home").slice(1);
      if (PAGES.some((p) => p.id === id) && id !== state.page) go(id);
    });
  }
})();
