/* 청첩장 화면을 config.js 내용으로 그려주는 코드입니다. 보통은 고칠 필요 없어요. */
(function () {
  const W = window.WEDDING;
  // 전화번호·계좌는 구글 시트 '연락처계좌' 탭에서 불러와요 (비어 있으면 해당 항목을 숨김)
  let PH = {}, ACC = {};
  const filled = (list) => (list || []).filter((a) => a.bank && a.number);
  const contacts = (side) => side === "groom"
    ? [["신랑", W.groom.name, PH.groom], ["아버지", W.groom.father, PH.groomFather], ["어머니", W.groom.mother, PH.groomMother]]
    : [["신부", W.bride.name, PH.bride], ["아버지", W.bride.father, PH.brideFather], ["어머니", W.bride.mother, PH.brideMother]];
  const hasPhone = (side) => contacts(side).some((c) => c[2]);
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const date = new Date(W.date);
  const WD = ["일", "월", "화", "수", "목", "금", "토"];
  const WD_ENG = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const y = date.getFullYear(), m = date.getMonth() + 1, d = date.getDate();
  const h = date.getHours(), min = date.getMinutes();
  const ampm = h < 12 ? "오전" : (h === 12 ? "낮" : "오후");
  const h12 = h > 12 ? h - 12 : h;
  const timeKo = `${ampm} ${h12}시${min ? ` ${min}분` : ""}`;
  const dateKo = `${y}년 ${m}월 ${d}일 ${WD[date.getDay()]}요일 ${timeKo}`;
  const first = (name) => name.slice(1); // 성 빼고 이름만

  // 디자인 시안: config.js 의 design 값 (주소 끝에 ?design=1 또는 ?design=2 를 붙이면 잠깐 바꿔 볼 수 있어요)
  const DESIGN = new URLSearchParams(window.location.search).get("design") || String(W.design || 1);
  document.documentElement.dataset.design = DESIGN;
  const useStrip = DESIGN === "2" && (W.strip || []).length;

  /* ---------- 섹션 ---------- */
  const coverPhoto = () => useStrip
    ? `<div class="strip">${W.strip.map((src, i) => `<div class="strip-cell"><img src="${esc(src)}" alt="메인 사진 ${i + 1}"></div>`).join("")}</div>`
    : `<img class="cover-photo" src="${esc(W.cover)}" alt="메인 사진">`;

  const cover = () => `
    <section class="cover">
      <div class="cover-top">
        <p class="cover-date">${y}. ${String(m).padStart(2, "0")}. ${String(d).padStart(2, "0")} ${WD_ENG[date.getDay()]}</p>
        <p class="cover-names">${esc(W.groom.name)}<span class="amp">그리고</span>${esc(W.bride.name)}</p>
      </div>
      ${coverPhoto()}
      <div class="cover-info">
        <p class="script">We're getting married</p>
        <p>${dateKo}</p>
        <p>${esc(W.venue.name)} ${esc(W.venue.hall)}</p>
      </div>
    </section>`;

  const greeting = () => `
    <section class="soft fade">
      <p class="eng-label">Invitation</p>
      <h2 class="title">${esc(W.greeting.title)}</h2>
      <p class="greeting-text pre">${esc(W.greeting.text)}</p>
      <div class="divider"></div>
      <div class="parents">
        <p class="row">${esc(W.groom.father)} · ${esc(W.groom.mother)}<span class="rel">의 ${esc(W.groom.order)}</span><b>${esc(first(W.groom.name))}</b></p>
        <p class="row">${esc(W.bride.father)} · ${esc(W.bride.mother)}<span class="rel">의 ${esc(W.bride.order)}</span><b>${esc(first(W.bride.name))}</b></p>
      </div>
      <div id="contact-slot">${contactBtn()}</div>
    </section>`;
  const contactBtn = () => hasPhone("groom") || hasPhone("bride")
    ? `<div class="btn-row"><button class="btn" data-action="contact">연락하기</button></div>` : "";

  const calendar = () => {
    const firstDay = new Date(y, m - 1, 1).getDay();
    const last = new Date(y, m, 0).getDate();
    let cells = WD.map((w, i) => `<span class="wd ${i === 0 ? "sun" : ""}">${w}</span>`).join("");
    for (let i = 0; i < firstDay; i++) cells += "<span></span>";
    for (let day = 1; day <= last; day++) {
      const sun = (firstDay + day - 1) % 7 === 0;
      cells += day === d
        ? `<span class="day-on"><i>${day}</i></span>`
        : `<span class="${sun ? "sun" : ""}">${day}</span>`;
    }
    return `
    <section class="fade">
      <p class="eng-label">Wedding Day</p>
      <p class="cal-head">${y}. ${m}. ${d}</p>
      <p class="sub">${WD[date.getDay()]}요일 ${timeKo}</p>
      <div class="cal"><div class="cal-grid">${cells}</div></div>
      <div class="countdown">
        <div><b data-cd="d">0</b><small>DAYS</small></div>
        <div><b data-cd="h">0</b><small>HOUR</small></div>
        <div><b data-cd="m">0</b><small>MIN</small></div>
        <div><b data-cd="s">0</b><small>SEC</small></div>
      </div>
      <p class="dday-text"></p>
    </section>`;
  };

  const location = () => {
    const v = W.venue;
    const q = encodeURIComponent(v.address);
    const bbox = [v.lng - 0.006, v.lat - 0.003, v.lng + 0.006, v.lat + 0.003].join(",");
    return `
    <section class="soft fade">
      <p class="eng-label">Location</p>
      <h2 class="title">오시는 길</h2>
      <p class="venue-name">${esc(v.name)} ${esc(v.hall)}</p>
      <p class="sub">${esc(v.address)}<br>Tel. <a href="tel:${esc(v.tel)}">${esc(v.tel)}</a></p>
      ${W.shuttle && W.shuttle.title ? `
      <div class="shuttle">
        <p class="shuttle-title">${esc(W.shuttle.title)}</p>
        <p class="shuttle-text pre">${esc(W.shuttle.text).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")}</p>
      </div>` : ""}
      <div class="map" id="map" data-osm="https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${v.lat},${v.lng}"></div>
      <div class="map-btns">
        <a href="https://map.naver.com/p/search/${q}" target="_blank" rel="noopener">네이버 지도</a>
        <a href="https://map.kakao.com/link/search/${q}" target="_blank" rel="noopener">카카오맵</a>
        <button data-copy="${esc(v.address)}" style="grid-column: span 2">주소 복사하기</button>
      </div>
      <div class="transport">
        ${W.transport.map((t) => `<dl><dt>${esc(t.title)}</dt>${t.lines.map((l) => `<dd>${esc(l).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")}</dd>`).join("")}</dl>`).join("")}
      </div>
    </section>`;
  };

  // 처음에 보여줄 사진 수: 기본은 한 줄 3장 × 3줄 = 9장, 어르신용은 한 줄 2장 × 4줄 = 8장
  const SHOW = document.documentElement.dataset.mode === "senior" ? 8 : 9;
  const gallery = () => `
    <section class="fade">
      <p class="eng-label">Gallery</p>
      <h2 class="title">우리의 순간</h2>
      <div class="gallery">
        ${W.gallery.map((src, i) => `<button data-idx="${i}" class="${i >= SHOW ? "hidden" : ""}"><img src="${esc(src)}" alt="사진 ${i + 1}" loading="lazy"></button>`).join("")}
      </div>
      ${W.gallery.length > SHOW ? `<div class="btn-row"><button class="btn" data-action="more">사진 더보기</button></div>` : ""}
    </section>`;

  const middle = () => `
    <section class="middle fade">
      <img src="${esc(W.middle)}" alt="">
      <p class="middle-text">${esc(W.groom.eng)} &amp; ${esc(W.bride.eng)}</p>
    </section>`;

  const guestbook = () => `
    <section class="soft fade">
      <p class="eng-label">Guestbook</p>
      <h2 class="title">방명록</h2>
      <form class="gb-form" id="gb-form">
        <div class="gb-row">
          <input class="field" name="name" maxlength="20" placeholder="이름">
          <input class="field" name="pw" type="password" maxlength="20" placeholder="비밀번호 (삭제용 4자 이상)" autocomplete="off">
        </div>
        <textarea class="field" name="msg" maxlength="300" placeholder="축하 메시지를 남겨주세요"></textarea>
        <p class="err" id="gb-err"></p>
        <button class="btn fill" type="submit" id="gb-submit">남기기</button>
      </form>
      ${W.guestbookUrl ? "" : `<p class="notice">테스트 모드: 아직 구글 시트에 연결되지 않아 이 기기에만 저장돼요.</p>`}
      <div class="gb-list" id="gb-list"></div>
      <div class="btn-row" id="gb-more-row" hidden><button class="btn small" data-action="gb-more">더보기</button></div>
    </section>`;

  const timeline = () => `
    <section class="fade">
      <p class="eng-label">Our Story</p>
      <h2 class="title">우리가 걸어온 길</h2>
      <div class="timeline">
        ${W.timeline.map((t) => `
          <div class="tl-item fade">
            <img src="${esc(t.image)}" alt="" loading="lazy">
            <div>
              <p class="tl-year">${esc(t.year)}</p>
              <p class="tl-title">${esc(t.title)}</p>
              <p class="tl-text">${esc(t.text)}</p>
            </div>
          </div>`).join("")}
      </div>
    </section>`;

  const rsvp = () => `
    <section class="soft fade">
      <p class="eng-label">R.S.V.P.</p>
      <h2 class="title">참석 의사 전달</h2>
      <p class="sub">축하의 마음으로 참석해 주시는 분들을<br>정성껏 모실 수 있도록 미리 알려주세요.</p>
      <div class="btn-row"><button class="btn fill" data-action="rsvp">참석 의사 전달하기</button></div>
    </section>`;

  const accRows = (list) => list.map((a) => `
    <div class="acc-row">
      <div><span class="role">${esc(a.role)}</span><br>${esc(a.bank)} ${esc(a.number)}<br>${esc(a.name)}</div>
      <button class="btn small" data-copy="${esc(a.bank + " " + a.number)}">복사</button>
    </div>`).join("");

  const accGroup = (label, list) => list.length
    ? `<div class="acc-group"><button class="acc-head" data-action="acc">${label} 계좌번호<span class="arrow">▾</span></button><div class="acc-body">${accRows(list)}</div></div>`
    : "";
  const account = () => {
    const g = filled(ACC.groom), b = filled(ACC.bride);
    if (!g.length && !b.length) return ""; // 계좌가 하나도 없으면 섹션 자체를 숨김
    return `
    <section class="fade">
      <p class="eng-label">With Heart</p>
      <h2 class="title">마음 전하실 곳</h2>
      <p class="sub">참석이 어려우신 분들을 위해<br>계좌번호를 안내드립니다.</p>
      <div style="margin-top:24px">
        ${accGroup("신랑측", g)}
        ${accGroup("신부측", b)}
      </div>
    </section>`;
  };

  const snap = () => `
    <section class="soft fade">
      <p class="eng-label">Snap</p>
      <h2 class="title">함께 담아주세요</h2>
      <p class="sub">예식 당일 찍어주신 사진을 올려주시면<br>소중히 간직하겠습니다.</p>
      ${W.guestbookUrl ? snapBox() : `<div class="btn-row"><button class="btn" data-link="snapUrl">사진 올리기</button></div>`}
    </section>`;
  const SNAP_MAX = 20;
  const SNAP_MAX_BYTES = 5 * 1024 * 1024;
  const snapState = () => {
    const now = Date.now();
    if (W.snapOpen && now < new Date(W.snapOpen).getTime()) return "before";
    if (W.snapClose && now > new Date(W.snapClose).getTime()) return "after";
    return "open";
  };
  const snapBox = () => {
    const st = snapState();
    if (st === "before") {
      const o = new Date(W.snapOpen);
      return `<div class="snap-box"><button class="btn fill" disabled>사진 올리기</button>
        <p class="notice">예식 당일(${o.getMonth() + 1}월 ${o.getDate()}일)부터 사진을 올릴 수 있어요.</p></div>`;
    }
    if (st === "after") {
      return `<div class="snap-box"><button class="btn fill" disabled>사진 올리기 마감</button>
        <p class="notice">사진 올리기가 마감되었어요. 보내주신 사진 모두 감사합니다!</p></div>`;
    }
    return `
      <div class="snap-box">
        <input class="field" id="snap-name" maxlength="20" placeholder="이름 (선택)">
        <input type="file" id="snap-file" accept="image/*" multiple hidden>
        <button class="btn fill" data-action="snap-pick" id="snap-btn">사진 올리기</button>
        <p class="notice" id="snap-status">한 번에 ${SNAP_MAX}장까지 올릴 수 있어요.</p>
      </div>`;
  };

  const flower = () => `
    <section class="fade">
      <p class="eng-label">Flowers</p>
      <h2 class="title">축하 화환 보내기</h2>
      <p class="sub">축하의 마음을 화환으로 전하실 수 있어요.</p>
      <div class="btn-row"><button class="btn" data-link="flowerUrl">화환 보내기</button></div>
    </section>`;

  const footer = () => `
    <footer class="footer">
      <div class="btn-row" style="margin:0 0 24px">
        <button class="btn" data-action="share">링크 복사하기</button>
      </div>
      <p>${esc(W.groom.name)} ♥ ${esc(W.bride.name)}</p>
      ${document.documentElement.dataset.mode === "senior"
        ? `<a class="mode-link" href="./">기본 화면으로 보기</a>`
        : `<a class="mode-link" href="family/">큰 글씨로 보기</a>`}
    </footer>`;

  const SENIOR = document.documentElement.dataset.mode === "senior";
  const accountSlot = `<div id="account-slot">${account()}</div>`;
  $("#app").innerHTML = (SENIOR
    // 어르신용(family/): 갤러리 → 오시는 길, 마음 전하실 곳 → 방명록, 사진 올리기 없음
    ? [cover(), greeting(), calendar(), gallery(), location(), accountSlot, guestbook(), footer()]
    // 기본: 방명록은 더보기로 길어질 수 있어서 맨 아래에
    : [cover(), greeting(), calendar(), location(), gallery(), snap(), accountSlot, guestbook(), footer(),
    // 다시 넣으려면 (원하는 자리에 추가):
    //   중간 사진 middle(),   참석 의사 rsvp(),   타임라인 timeline(),   축하 화환 flower(),
      ]).join("");

  /* ---------- 공통 도구 ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
  }

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select();
      document.execCommand("copy"); ta.remove();
    }
    toast("복사되었습니다");
  }

  const modal = $("#modal");
  function openModal(html) {
    $(".modal-body", modal).innerHTML = html;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }
  $(".modal-close", modal).onclick = closeModal;
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

  /* ---------- D-day 카운트다운 ---------- */
  function tick() {
    const diff = date - new Date();
    const pos = Math.max(diff, 0);
    const set = (k, v) => { $(`[data-cd="${k}"]`).textContent = v; };
    set("d", Math.floor(pos / 864e5));
    set("h", Math.floor(pos / 36e5) % 24);
    set("m", Math.floor(pos / 6e4) % 60);
    set("s", Math.floor(pos / 1e3) % 60);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const wd = new Date(y, m - 1, d);
    const days = Math.round((wd - today) / 864e5);
    const g = esc(first(W.groom.name)), b = esc(first(W.bride.name));
    $(".dday-text").innerHTML = days > 0
      ? `${g} ♥ ${b}의 결혼식이 <em>${days}일</em> 남았습니다.`
      : days === 0 ? `오늘은 ${g} ♥ ${b}의 결혼식입니다.`
      : `${g} ♥ ${b}가 결혼한 지 <em>${-days}일</em> 되었습니다.`;
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- 갤러리 크게 보기 ---------- */
  const lb = $("#lightbox");
  const lbImg = $("img", lb);
  let cur = 0;
  function showImg(i) {
    cur = (i + W.gallery.length) % W.gallery.length;
    lbImg.src = W.gallery[cur];
    $(".lb-count", lb).textContent = `${cur + 1} / ${W.gallery.length}`;
  }
  function openLb(i) { showImg(i); lb.hidden = false; document.body.style.overflow = "hidden"; }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ""; }
  $(".lb-close", lb).onclick = closeLb;
  $(".lb-prev", lb).onclick = () => showImg(cur - 1);
  $(".lb-next", lb).onclick = () => showImg(cur + 1);
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  let sx = 0;
  lb.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) showImg(cur + (dx < 0 ? 1 : -1));
  });
  document.addEventListener("keydown", (e) => {
    if (!lb.hidden) {
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") showImg(cur - 1);
      if (e.key === "ArrowRight") showImg(cur + 1);
    } else if (!modal.hidden && e.key === "Escape") closeModal();
  });

  /* ---------- 연락하기 ---------- */
  const person = (label, name, phone) => `
    <div class="contact-row"><span>${label} ${esc(name)}</span>
      <span class="icons">
        <a class="btn small" href="tel:${esc(phone)}">전화</a>
        <a class="btn small" href="sms:${esc(phone)}">문자</a>
      </span></div>`;
  const contactGroup = (title, side) => hasPhone(side)
    ? `<div class="contact-group"><h4>${title}</h4>${contacts(side).filter((c) => c[2]).map((c) => person(...c)).join("")}</div>`
    : "";
  const contactHtml = () => `
    <h3>연락하기</h3>
    ${contactGroup("신랑측", "groom")}
    ${contactGroup("신부측", "bride")}`;

  /* ---------- 참석 의사 ---------- */
  const choice = (name, opts) => `<div class="choice">${opts.map((o, i) =>
    `<label><input type="radio" name="${name}" value="${o}" ${i === 0 ? "checked" : ""}><span>${o}</span></label>`).join("")}</div>`;
  const rsvpHtml = () => `
    <h3>참석 의사 전달</h3>
    <form class="rsvp-form" id="rsvp-form">
      <div><label class="q">어느 측 하객이신가요?</label>${choice("side", ["신랑측", "신부측"])}</div>
      <div><label class="q">참석 여부</label>${choice("attend", ["참석", "불참"])}</div>
      <div><label class="q">성함</label><input class="field" name="name" maxlength="20" placeholder="성함을 입력해 주세요"></div>
      <div><label class="q">동행 인원 (본인 포함)</label><input class="field" name="count" type="number" min="1" max="20" value="1"></div>
      <div><label class="q">식사 여부</label>${choice("meal", ["예정", "안 함", "미정"])}</div>
      <p class="err" id="rsvp-err"></p>
      <button class="btn fill" type="submit">전달하기</button>
    </form>`;

  function bindRsvp() {
    const f = $("#rsvp-form");
    const err = $("#rsvp-err");
    f.addEventListener("input", () => { err.textContent = ""; });
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(f));
      if (!data.name.trim()) { err.textContent = "성함을 입력해 주세요."; return; }
      if (!(+data.count >= 1)) { err.textContent = "인원을 1명 이상으로 입력해 주세요."; return; }
      const list = JSON.parse(localStorage.getItem("rsvp") || "[]");
      list.push({ ...data, at: new Date().toISOString() });
      localStorage.setItem("rsvp", JSON.stringify(list));
      closeModal();
      toast("참석 의사가 전달되었습니다. 감사합니다!");
    });
  }

  /* ---------- 방명록 ----------
     config.js 의 guestbookUrl 이 있으면 구글 시트에 저장,
     비어 있으면 테스트 모드(이 기기에만 저장)로 동작합니다. */
  const gbApi = (() => {
    if (W.guestbookUrl) {
      const post = (body) => fetch(W.guestbookUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" }, // 구글 Apps Script 호환
        body: JSON.stringify(body),
      }).then((r) => r.json());
      return {
        // 시트에서 방명록과 함께 연락처·계좌도 받아와요
        list: () => fetch(W.guestbookUrl).then((r) => r.json()).then((d) => { applyInfo(d.info); return d.list || []; }),
        add: (g) => post({ action: "add", ...g }),
        del: (id, pw) => post({ action: "delete", id, pw }),
      };
    }
    const KEY = "guestbook-test";
    const load = () => JSON.parse(localStorage.getItem(KEY) || "[]");
    const save = (l) => localStorage.setItem(KEY, JSON.stringify(l));
    return {
      list: async () => load().slice().reverse(),
      add: async (g) => { const l = load(); l.push({ id: String(Date.now()), date: new Date().toISOString().slice(0, 10).replace(/-/g, "."), name: g.name, msg: g.msg, pw: g.pw }); save(l); return { ok: true }; },
      del: async (id, pw) => {
        const l = load(), t = l.find((g) => g.id === id);
        if (!t) return { ok: false, error: "not_found" };
        if (t.pw !== pw) return { ok: false, error: "password" };
        save(l.filter((g) => g.id !== id)); return { ok: true };
      },
    };
  })();

  const GB_PAGE = 5;
  let gbList = [], gbShown = GB_PAGE;
  function renderGb() {
    const box = $("#gb-list");
    box.innerHTML = gbList.length
      ? gbList.slice(0, gbShown).map((g) => `
        <div class="gb-item">
          <div class="who">${esc(g.name)}<span class="gb-meta">${esc(g.date || "")}<button data-gb-del="${esc(g.id)}">삭제</button></span></div>
          <p>${esc(g.msg)}</p>
        </div>`).join("")
      : `<p class="notice" style="text-align:center">첫 번째 축하 메시지를 남겨주세요.</p>`;
    $("#gb-more-row").hidden = gbList.length <= gbShown;
  }
  async function loadGb() {
    $("#gb-list").innerHTML = `<p class="notice" style="text-align:center">불러오는 중…</p>`;
    try { gbList = await gbApi.list(); renderGb(); }
    catch { $("#gb-list").innerHTML = `<p class="notice" style="text-align:center">방명록을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.</p>`; }
  }
  loadGb();

  const gbForm = $("#gb-form");
  const gbErr = (t) => { $("#gb-err").textContent = t; };
  gbForm.addEventListener("input", () => gbErr(""));
  gbForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = gbForm.elements;
    const g = { name: f.name.value.trim(), pw: f.pw.value, msg: f.msg.value.trim() };
    if (!g.name) return gbErr("이름을 입력해 주세요.");
    if (g.pw.length < 4) return gbErr("비밀번호를 4자 이상 입력해 주세요. (글 삭제할 때 필요해요)");
    if (!g.msg) return gbErr("메시지를 입력해 주세요.");
    const btn = $("#gb-submit");
    btn.disabled = true; btn.textContent = "등록 중…";
    try {
      const r = await gbApi.add(g);
      if (!r.ok) {
        gbErr(r.error === "rate_limited"
          ? "지금 글이 많이 올라오고 있어요. 1분 후에 다시 시도해 주세요."
          : "등록하지 못했어요. 입력한 내용을 확인해 주세요.");
        return;
      }
      gbForm.reset();
      gbShown = GB_PAGE;
      await loadGb();
      toast("방명록이 등록되었습니다");
    } catch {
      gbErr("등록하지 못했어요. 잠시 후 다시 시도해 주세요.");
    } finally {
      btn.disabled = false; btn.textContent = "남기기";
    }
  });

  // 삭제: 비밀번호 확인 팝업
  function openGbDelete(id) {
    openModal(`
      <h3>방명록 삭제</h3>
      <form class="rsvp-form" id="gb-del-form">
        <div><label class="q">글을 쓸 때 입력한 비밀번호</label><input class="field" name="pw" type="password" autocomplete="off"></div>
        <p class="err" id="gb-del-err"></p>
        <button class="btn fill" type="submit">삭제하기</button>
      </form>`);
    const f = $("#gb-del-form"), err = $("#gb-del-err");
    f.elements.pw.focus();
    f.addEventListener("input", () => { err.textContent = ""; });
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      const pw = f.elements.pw.value;
      if (!pw) { err.textContent = "비밀번호를 입력해 주세요."; return; }
      try {
        const r = await gbApi.del(id, pw);
        if (!r.ok) {
          err.textContent = {
            password: "비밀번호가 맞지 않아요.",
            locked: "비밀번호를 여러 번 틀려서 10분 동안 삭제할 수 없어요.",
          }[r.error] || "이미 삭제된 글이에요.";
          return;
        }
        closeModal();
        await loadGb();
        toast("삭제되었습니다");
      } catch { err.textContent = "삭제하지 못했어요. 잠시 후 다시 시도해 주세요."; }
    });
  }

  /* ---------- 버튼 클릭 한 곳에서 처리 ---------- */
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-action],[data-copy],[data-link],[data-idx],[data-gb-del]");
    if (!el) return;
    if (el.dataset.copy) return copy(el.dataset.copy);
    if (el.dataset.idx) return openLb(+el.dataset.idx);
    if (el.dataset.link) {
      const url = W[el.dataset.link];
      return url ? window.open(url, "_blank", "noopener") : toast("준비 중입니다");
    }
    if (el.dataset.gbDel) return openGbDelete(el.dataset.gbDel);
    switch (el.dataset.action) {
      case "gb-more": gbShown += GB_PAGE; return renderGb();
      case "snap-pick": return $("#snap-file").click();
      case "contact": return openModal(contactHtml());
      case "rsvp": openModal(rsvpHtml()); return bindRsvp();
      case "acc": return el.parentElement.classList.toggle("open");
      case "share": return copy(window.location.href);
      case "more":
        $$(".gallery .hidden").forEach((b) => b.classList.remove("hidden"));
        return el.parentElement.remove();
    }
  });

  /* ---------- 스크롤하면 서서히 나타나기 ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("show"); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  $$(".fade").forEach((el) => io.observe(el));

  /* ---------- 스냅 사진 올리기 (구글 드라이브 폴더로) ---------- */
  // 사진은 긴 쪽 2560px JPEG 로 줄여서 보내요 (한 장 약 1MB 안팎)
  async function shrinkPhoto(file) {
    try {
      const bmp = await createImageBitmap(file);
      const s = Math.min(1, 2560 / Math.max(bmp.width, bmp.height));
      const c = document.createElement("canvas");
      c.width = Math.round(bmp.width * s);
      c.height = Math.round(bmp.height * s);
      c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
      const blob = await new Promise((r) => c.toBlob(r, "image/jpeg", 0.88));
      if (blob) return { blob, type: "image/jpeg" };
    } catch { /* 줄이지 못하는 형식이면 원본 그대로 */ }
    return { blob: file, type: file.type || "image/jpeg" };
  }
  const toBase64 = (blob) => new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => res(String(fr.result).split(",")[1]);
    fr.onerror = rej;
    fr.readAsDataURL(blob);
  });

  const snapFile = $("#snap-file");
  if (snapFile) snapFile.addEventListener("change", async () => {
    const files = [...snapFile.files].filter((f) => f.type.startsWith("image/") || !f.type).slice(0, SNAP_MAX);
    snapFile.value = "";
    if (!files.length) return;
    const btn = $("#snap-btn"), status = $("#snap-status");
    const name = $("#snap-name").value.trim();
    btn.disabled = true;
    let ok = 0, fail = 0, limited = false, closed = false;
    for (let i = 0; i < files.length; i++) {
      status.textContent = `${files.length}장 중 ${i + 1}번째 사진을 올리는 중… 화면을 닫지 말아 주세요.`;
      btn.textContent = `올리는 중 (${i + 1}/${files.length})`;
      try {
        const { blob, type } = await shrinkPhoto(files[i]);
        if (blob.size > SNAP_MAX_BYTES) { fail++; continue; }
        const r = await fetch(W.guestbookUrl, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ action: "upload", name, mime: type, data: await toBase64(blob) }),
        }).then((res) => res.json());
        if (r.ok) ok++;
        else {
          fail++;
          if (r.error === "rate_limited") { limited = true; break; }
          if (r.error === "closed") { closed = true; break; }
        }
      } catch { fail++; }
    }
    btn.disabled = false;
    btn.textContent = "사진 올리기";
    status.textContent = closed
      ? "지금은 사진을 받는 기간이 아니에요."
      : limited
      ?`${ok}장을 올렸어요. 지금 사진이 많이 올라오고 있어서, 나머지는 1분 뒤에 다시 올려주세요.`
      : fail
        ? `${ok}장을 올렸고, ${fail}장은 올리지 못했어요. 잠시 후 다시 시도해 주세요.`
        : `${ok}장이 전달되었어요. 소중한 사진 감사합니다!`;
    if (ok) toast(`사진 ${ok}장이 전달되었어요`);
  });

  /* ---------- 눈 내리는 효과 (메인 화면에서만, 화면 밖이면 멈춤) ---------- */
  /* ---------- 오시는 길 지도: 카카오맵 (안 되면 기본 지도로) ---------- */
  (function map() {
    const box = $("#map");
    if (!box) return;
    const osm = () => {
      box.innerHTML = `<iframe class="map-frame" loading="lazy" title="지도" src="${box.dataset.osm}"></iframe>`;
    };
    if (!W.kakaoMapKey) return osm();
    const s = document.createElement("script");
    s.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${encodeURIComponent(W.kakaoMapKey)}&autoload=false`;
    s.onerror = osm;
    s.onload = () => {
      if (!window.kakao || !kakao.maps) return osm();
      kakao.maps.load(() => {
        try {
          const pos = new kakao.maps.LatLng(W.venue.lat, W.venue.lng);
          const m = new kakao.maps.Map(box, { center: pos, level: 3 });
          // 화면을 내리다가 지도가 끌려가지 않도록, 지도 끌기는 막고 +/- 버튼으로만 확대해요
          m.setDraggable(false);
          m.setZoomable(false);
          m.addControl(new kakao.maps.ZoomControl(), kakao.maps.ControlPosition.RIGHT);
          new kakao.maps.Marker({ map: m, position: pos });
          // 지도 크기가 바뀌어도(화면 회전 등) 웨딩홀이 가운데 오도록
          new ResizeObserver(() => { m.relayout(); m.setCenter(pos); }).observe(box);
        } catch { osm(); }
      });
    };
    document.head.appendChild(s);
  })();

  (function snow() {
    if (!W.snow || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sec = $(".cover");
    const cv = document.createElement("canvas");
    cv.className = "snow";
    sec.appendChild(cv);
    const ctx = cv.getContext("2d");
    let w = 0, h = 0, running = false;
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = sec.clientWidth; h = sec.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    // 눈송이 크기: 어르신용(family/)은 1.4배 크게
    const flakeScale = document.documentElement.dataset.mode === "senior" ? 1.4 : 1;
    const flake = (anywhere) => ({
      x: Math.random() * w, y: anywhere ? Math.random() * h : -6,
      r: (1 + Math.random() * 2.2) * flakeScale, v: 0.35 + Math.random() * 0.75,
      a: Math.random() * Math.PI * 2, o: 0.55 + Math.random() * 0.4,
    });
    size();
    const flakes = Array.from({ length: 45 }, () => flake(true));
    const tick = () => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.v; f.a += 0.012; f.x += Math.sin(f.a) * 0.35;
        if (f.y > h + 6) Object.assign(f, flake(false));
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${f.o})`;
        ctx.shadowColor = "rgba(0,0,0,.18)";
        ctx.shadowBlur = 2;
        ctx.fill();
      }
      requestAnimationFrame(tick);
    };
    const snowResize = new ResizeObserver(size);
    snowResize.observe(sec);
    const snowView = new IntersectionObserver(([en]) => {
      const was = running;
      running = en.isIntersecting;
      if (running && !was) requestAnimationFrame(tick);
    });
    snowView.observe(sec);
  })();

  /* ---------- 배경음악 (오른쪽 위 버튼으로 켜고 끄기) ---------- */
  (function bgm() {
    if (!W.bgm) return;
    const audio = new Audio(W.bgm);
    audio.loop = true;
    audio.volume = 0.5;
    audio.preload = "auto";
    const btn = document.createElement("button");
    btn.className = "bgm-btn";
    btn.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/><path class="off-line" d="M3 3l18 18"/></svg>`;
    const set = (on) => {
      btn.classList.toggle("on", on);
      btn.setAttribute("aria-label", on ? "배경음악 끄기" : "배경음악 켜기");
    };
    set(false);
    document.body.appendChild(btn);
    let userChose = false;  // 손님이 버튼으로 직접 켜거나 끈 뒤에는 자동재생하지 않아요
    btn.addEventListener("click", () => {
      userChose = true;
      if (audio.paused) audio.play().then(() => set(true)).catch(() => toast("음악을 재생할 수 없어요"));
      else { audio.pause(); set(false); }
    });

    // 음악은 화면을 처음 터치하는 순간 재생돼요.
    // (스크롤·밀기는 브라우저가 '터치'로 인정하지 않아서, 톡 누르는 순간에만 시작돼요)
    const kick = ["pointerup", "touchend", "click", "keydown"];
    const hint = document.createElement("div");
    hint.className = "bgm-hint";
    hint.textContent = "화면을 톡 누르면 음악이 나와요 ♪";
    const stopKick = () => {
      kick.forEach((ev) => document.removeEventListener(ev, onFirstTouch, true));
      hint.remove();
    };
    function onFirstTouch(e) {
      if (userChose || btn.contains(e.target)) { stopKick(); return; }
      audio.play().then(() => { set(true); stopKick(); }).catch(() => {});
    }
    // 열자마자 틀지 않고, 화면을 처음 톡 누르는 순간 재생해요 (모든 기기 똑같이)
    kick.forEach((ev) => document.addEventListener(ev, onFirstTouch, true));
    document.body.appendChild(hint);
    setTimeout(() => hint.classList.add("hide"), 6000);  // 6초 뒤 안내 문구는 사라져요 (터치하면 재생은 계속 돼요)
    // 다른 앱으로 나가면 잠시 멈추고, 돌아오면 다시 재생
    let resume = false;
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && !audio.paused) { audio.pause(); resume = true; }
      else if (!document.hidden && resume) { resume = false; audio.play().catch(() => set(false)); }
    });
  })();

  /* ---------- 시트에서 받은 연락처·계좌 채우기 (처음 한 번만) ---------- */
  let infoApplied = false;
  function applyInfo(info) {
    if (infoApplied || !info) return;
    infoApplied = true;
    PH = info.phones || {};
    ACC = info.accounts || {};
    $("#contact-slot").innerHTML = contactBtn();
    $("#account-slot").innerHTML = account();
    $$("#account-slot .fade").forEach((el) => io.observe(el));
  }
})();
