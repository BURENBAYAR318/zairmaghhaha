import "./style.css";

const CONFIG = {
  from: "Бүрнээ",
  to: "Нараа",
  // FormSubmit AJAX: first submission will send an activation email to this Gmail.
  emailEndpoint: "https://formsubmit.co/ajax/burnee848@gmail.com",
  timezone: "Asia/Ulaanbaatar"
};

const teaseTexts = [
  "Сайн бодоорой 😌",
  "Би явлаашдээ 🥹",
  "Итгэлтэй байна уу? 😂",
  "За дахиад нэг бод доо... 💗",
  "Энэ товч чинь улам томроод байна шүү 😏"
];

let noCount = 0;
let selectedDate = null;
let selectedTime = null;

const app = document.querySelector("#root");

app.innerHTML = `
  <div class="icecream-rain" aria-hidden="true"></div>
  <main class="shell">
    <section class="card intro" id="intro">
      <div class="tiny">💌 Танд нэг урилга ирлээ</div>
      <div class="bouquet">🌷🌷🌷</div>
      <h1>${CONFIG.from}-гээс<br><span>${CONFIG.to}</span>д</h1>
      <p class="lead">болзооны урилга ирсэн байна 💗</p>
      <p class="hint">Хариултаа чин сэтгэлээсээ сонгоорой...</p>
      <div class="buttons">
        <button class="yes" id="yesBtn">За, зөвшөөрч байна 💕</button>
        <button class="no" id="noBtn">Дараа больё</button>
      </div>
      <div class="tease" id="tease"></div>
    </section>

    <section class="card funny hidden" id="funny">
      <div class="funny-emoji">😌🍓🍦</div>
      <div class="tiny">За за, буулт хийлээ 😁</div>
      <h2>Хүчээр зөвшөөрүүлсэнд шүү хха</h2>
      <p class="funny-text">Гэхдээ нэг жижигхэн зүйл үлдчихлээ...<br>Одоо уулзах өдрөө л сонгочихъё доо, хүүхдээ 💗</p>
      <button class="yes continue" id="continueBtn">За за, өдрөө сонгоё 😌</button>
    </section>

    <section class="card picker hidden" id="picker">
      <div class="tiny">💗 Нэг л жижигхэн зүйл үлдлээ</div>
      <h2>Хэзээ уулзах вэ?</h2>
      <p class="lead">Чамд тохирох өдрөө сонгоорой 🌷</p>

      <div class="calendar-wrap">
        <div class="month-head">
          <button class="month-btn" id="prevMonth" aria-label="Өмнөх сар">‹</button>
          <div>
            <div class="month-title" id="monthTitle"></div>
            <div class="month-sub">Идэвхтэй саруудаас уулзах өдрөө сонгоно уу</div>
          </div>
          <button class="month-btn" id="nextMonth" aria-label="Дараагийн сар">›</button>
        </div>
        <div class="weekdays">
          <span>Да</span><span>Мя</span><span>Лх</span><span>Пү</span><span>Ба</span><span>Бя</span><span>Ня</span>
        </div>
        <div class="days" id="days"></div>
      </div>

      <div class="time-box">
        <div class="label">⏰ Хэдэн цагт боломжтой вэ?</div>
        <div class="times" id="times"></div>
      </div>

      <button class="send" id="sendBtn" disabled>Хариулт илгээх 💌</button>
      <div class="status" id="status"></div>
      <button class="back" id="backBtn">← Буцах</button>
    </section>

    <section class="card done hidden" id="done">
      <div class="done-heart">💗</div>
      <h2>Тохирлоо! 🥰</h2>
      <p id="doneText"></p>
      <div class="flower-row">🍓 🍦 🍓 🍦 🍓</div>
    </section>
  </main>
`;

const rain = document.querySelector(".icecream-rain");
const rainItems = ["🍓🍦","🍓","🍦","🍓🍨","🍦"];
for (let i = 0; i < 30; i++) {
  const item = document.createElement("span");
  item.className = "ice-drop";
  item.textContent = rainItems[Math.floor(Math.random() * rainItems.length)];
  item.style.left = Math.random() * 100 + "%";
  item.style.animationDelay = (-Math.random() * 14) + "s";
  item.style.animationDuration = (8 + Math.random() * 9) + "s";
  item.style.fontSize = (12 + Math.random() * 15) + "px";
  item.style.setProperty("--drift", `${-45 + Math.random() * 90}px`);
  rain.appendChild(item);
}

const yesBtn = document.querySelector("#yesBtn");
const noBtn = document.querySelector("#noBtn");
const tease = document.querySelector("#tease");

noBtn.addEventListener("click", async () => {
  noCount++;
  tease.textContent = teaseTexts[Math.min(noCount - 1, teaseTexts.length - 1)];
  tease.classList.remove("show");
  requestAnimationFrame(() => tease.classList.add("show"));

  if (noCount >= 6) {
    noBtn.disabled = true;
    yesBtn.disabled = true;
    noBtn.textContent = "Заа дараа больё доо хүүхдээ 😭";
    tease.textContent = "За за, ойлголоо... энэ удаа больё доо 😂💗";
    await sendAnswer({
      answer: "Цуцлагдлаа",
      message: "6 удаа “Дараа больё” дарж, болзооны урилгыг цуцаллаа 😭 (өдөр, цаг сонгоогүй)"
    });
    return;
  }

  const scale = Math.min(1 + noCount * 0.13, 1.9);
  yesBtn.style.transform = `scale(${scale})`;

  if (noCount === 1) noBtn.textContent = "Дараа больё 😭";
  else if (noCount === 2) noBtn.textContent = "Дараа больё гэж үү? 😂";
  else if (noCount === 3) {
    noBtn.textContent = "Үнэхээр үү? 😳";
    yesBtn.disabled = false;
    yesBtn.textContent = "Аан заа, зөвшөөрч байна 💕";
    tease.textContent = "За тэгвэл нэг удаа зөвшөөрөөд үзье дээ 😁";
  } else if (noCount < 6) {
    noBtn.textContent = `Дараа больё 😭 (${noCount}/6)`;
  }
});

yesBtn.addEventListener("click", () => {
  // Шууд зөвшөөрсөн бол хөгжилтэй завсрын алхам алгасаад
  // өдөр, цаг сонгох хэсэг рүү орно.
  document.querySelector("#intro").classList.add("hidden");
  document.querySelector("#picker").classList.remove("hidden");
  window.scrollTo({top:0, behavior:"smooth"});
  renderCalendar();
});

document.querySelector("#continueBtn").addEventListener("click", () => {
  document.querySelector("#funny").classList.add("hidden");
  document.querySelector("#picker").classList.remove("hidden");
  window.scrollTo({top:0, behavior:"smooth"});
  renderCalendar();
});

async function sendAnswer(extra) {
  try {
    const payload = {
      _subject: "💕 Болзооны урилга — шинэ хариулт",
      from: CONFIG.from,
      to: CONFIG.to,
      answer: extra.answer,
      selected_date: "Сонгоогүй",
      selected_time: "Сонгоогүй",
      message: extra.message,
      timezone: CONFIG.timezone,
      submitted_at: new Date().toISOString()
    };
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);
    let response;
    try {
      response = await fetch(CONFIG.emailEndpoint, {
        method: "POST",
        headers: {"Content-Type":"application/json","Accept":"application/json"},
        body: JSON.stringify(payload),
        signal: controller.signal
      });
    } finally {
      clearTimeout(timeoutId);
    }
    if (!response.ok) throw new Error("Email endpoint error");
    document.querySelector("#intro").classList.add("hidden");
    document.querySelector("#done").classList.remove("hidden");
    document.querySelector("#doneText").innerHTML =
      "Заа, дараа больё доо хүүхдээ 😭💗<br><br>6 удаа дараад эцэст нь цуцлагдлаа 😂";
    window.scrollTo({top:0, behavior:"smooth"});
  } catch (err) {
    console.error(err);
    noBtn.disabled = false;
    noBtn.textContent = "Дараа больё 😭";
    tease.textContent = "Өө, илгээхэд жаахан асуудал гарлаа. Дахин дараарай 😭";
  }
}

const monthNames = [
  "1-р сар","2-р сар","3-р сар","4-р сар","5-р сар","6-р сар",
  "7-р сар","8-р сар","9-р сар","10-р сар","11-р сар","12-р сар"
];

// 2027 booking availability:
// January 1–12: selectable
// January 13–May 31: unavailable
// June 1–September 1: selectable
// All other dates: unavailable.
const allowedWindows = [
  { start: "2027-01-01", end: "2027-01-12" },
  { start: "2027-06-01", end: "2027-09-01" }
];

// Show every month from January through September so unavailable dates
// remain visible but cannot be selected.
const allowedMonths = Array.from({ length: 9 }, (_, i) => [2027, i]);

const now = new Date();
let viewYear = 2027;
let viewMonth = 0;

function pad(n){ return String(n).padStart(2,"0"); }
function isoDate(y,m,d){ return `${y}-${pad(m+1)}-${pad(d)}`; }

function isAllowedDate(iso) {
  return allowedWindows.some(w => iso >= w.start && iso <= w.end);
}

function monthKey(y,m) { return `${y}-${m}`; }

function monthIsAllowed(y,m) {
  return allowedMonths.some(([yy,mm]) => yy === y && mm === m);
}

function setMonthByIndex(index) {
  const [y,m] = allowedMonths[index];
  viewYear = y;
  viewMonth = m;
}

function currentAllowedMonthIndex() {
  return allowedMonths.findIndex(([y,m]) => y === viewYear && m === viewMonth);
}

function renderCalendar() {
  document.querySelector("#monthTitle").textContent = `${viewYear} оны ${monthNames[viewMonth]}`;
  const days = document.querySelector("#days");
  days.innerHTML = "";

  const first = new Date(viewYear, viewMonth, 1);
  const last = new Date(viewYear, viewMonth + 1, 0);
  const mondayIndex = (first.getDay() + 6) % 7;

  for (let i=0;i<mondayIndex;i++) {
    const blank = document.createElement("div");
    blank.className = "day blank";
    days.appendChild(blank);
  }

  const today = new Date();
  today.setHours(0,0,0,0);

  for (let d=1; d<=last.getDate(); d++) {
    const btn = document.createElement("button");
    btn.className = "day";
    btn.textContent = d;
    const date = new Date(viewYear, viewMonth, d);
    date.setHours(0,0,0,0);
    const iso = isoDate(viewYear, viewMonth, d);

    if (date < today || !isAllowedDate(iso)) btn.disabled = true;
    if (selectedDate === iso) btn.classList.add("selected");

    if (!btn.disabled) {
      btn.addEventListener("click", () => {
        selectedDate = iso;
        selectedTime = null;
        renderCalendar();
        renderTimes();
        updateSend();
      });
    }
    days.appendChild(btn);
  }

  const idx = currentAllowedMonthIndex();
  document.querySelector("#prevMonth").disabled = idx <= 0;
  document.querySelector("#nextMonth").disabled = idx >= allowedMonths.length - 1;
  renderTimes();
}

document.querySelector("#prevMonth").addEventListener("click", () => {
  const idx = currentAllowedMonthIndex();
  if (idx > 0) {
    setMonthByIndex(idx - 1);
    renderCalendar();
  }
});

document.querySelector("#nextMonth").addEventListener("click", () => {
  const idx = currentAllowedMonthIndex();
  if (idx < allowedMonths.length - 1) {
    setMonthByIndex(idx + 1);
    renderCalendar();
  }
});

const timeGroups = [
  { name: "Өглөө ☀️", sub: "10:00 – 12:00", times: ["10:00","10:30","11:00","11:30","12:00"] },
  { name: "Өдөр 🌤️", sub: "12:30 – 15:30", times: ["12:30","13:00","13:30","14:00","14:30","15:00","15:30"] },
  { name: "Орой 🌙", sub: "16:00 – 22:00", times: ["16:00","16:30","17:00","17:30","18:00","18:30","19:00","19:30","20:00","20:30","21:00","21:30","22:00"] }
];

function renderTimes() {
  const box = document.querySelector("#times");
  box.innerHTML = "";
  timeGroups.forEach(group => {
    const section = document.createElement("div");
    section.className = "time-group";
    section.innerHTML = `<div class="time-group-title">${group.name}</div><div class="time-group-sub">${group.sub}</div>`;
    const grid = document.createElement("div");
    grid.className = "times";
    group.times.forEach(t => {
      const b = document.createElement("button");
      b.className = "time";
      b.textContent = t;
      if(selectedTime === t) b.classList.add("selected");
      if(!selectedDate) b.disabled = true;
      b.addEventListener("click", () => {
        selectedTime = t;
        renderTimes();
        updateSend();
      });
      grid.appendChild(b);
    });
    section.appendChild(grid);
    box.appendChild(section);
  });
}

function updateSend() {
  document.querySelector("#sendBtn").disabled = !(selectedDate && selectedTime);
}

document.querySelector("#backBtn").addEventListener("click", () => {
  document.querySelector("#picker").classList.add("hidden");
  document.querySelector("#intro").classList.remove("hidden");
});

document.querySelector("#sendBtn").addEventListener("click", async () => {
  const btn = document.querySelector("#sendBtn");
  const status = document.querySelector("#status");
  btn.disabled = true;
  btn.textContent = "Илгээж байна...";
  status.textContent = "";

  const payload = {
    _subject: "💕 Болзооны урилга — шинэ хариулт",
    from: CONFIG.from,
    to: CONFIG.to,
    answer: "Зөвшөөрч байна 💕",
    selected_date: selectedDate,
    selected_time: selectedTime,
    message: `Сонгосон цаг: ${selectedDate} ${selectedTime}. Гэрийн чинь гадаа хүлээж байна😊`,
    timezone: CONFIG.timezone,
    submitted_at: new Date().toISOString()
  };

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);
    let response;
    try {
      response = await fetch(CONFIG.emailEndpoint, {
        method: "POST",
        headers: {"Content-Type":"application/json","Accept":"application/json"},
        body: JSON.stringify(payload),
        signal: controller.signal
      });
    } finally {
      clearTimeout(timeoutId);
    }

    // FormSubmit-ийн бодит хариуг уншиж, амжилттай эсэхийг шалгана.
    const responseText = await response.text();
    let result = {};

    try {
      result = responseText ? JSON.parse(responseText) : {};
    } catch {
      result = { message: responseText };
    }

    if (!response.ok || result.success === false) {
      const detail =
        result.message ||
        result.error ||
        `Серверийн алдаа (HTTP ${response.status})`;
      throw new Error(detail);
    }

    showDone(payload);
  } catch (err) {
    console.error("FormSubmit илгээх алдаа:", err);

    let message;
    if (err.name === "AbortError") {
      message = "Холболтын хугацаа дууслаа. Дахин оролдоорой.";
    } else if (err instanceof TypeError) {
      message = "Сервертэй холбогдож чадсангүй. Интернэт эсвэл FormSubmit холболтоо шалгаарай.";
    } else {
      message = `Илгээхэд алдаа гарлаа: ${err.message || "Тодорхойгүй алдаа"}`;
    }

    status.textContent = message;
    btn.disabled = false;
    btn.textContent = "Хариулт илгээх 💌";
  }
});

function showDone(payload) {
  document.querySelector("#picker").classList.add("hidden");
  document.querySelector("#done").classList.remove("hidden");
  document.querySelector("#doneText").innerHTML =
    `<b>${payload.selected_date}</b>-ны <b>${payload.selected_time}</b>-д уулзахаар тэмдэглэлээ 💕<br><br>` +
    "Энэ цагт гэрийн чинь гадаа хүлээж байна😊";
  window.scrollTo({top:0, behavior:"smooth"});
}

renderCalendar();
