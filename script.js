
// 現在時刻を表示する
function updateClock() {
  const now = new Date();

  const time = now.toLocaleTimeString("ja-JP", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });

  const lockTime = document.getElementById("lock-time");
  const statusTime = document.getElementById("status-time");

  if (lockTime) lockTime.textContent = time;
  if (statusTime) statusTime.textContent = time;
}

updateClock();
setInterval(updateClock, 1000);

// 画面を切り替える
function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  const target = document.getElementById(screenId);

  if (target) {
    target.classList.add("active");
  }
}

// ロック画面からパスコード画面へ
const openPhone = document.getElementById("open-phone");

if (openPhone) {
  openPhone.addEventListener("click", () => {
    showScreen("passcode");
  });
}

// 上方向のスワイプでも開けるようにする
let touchStartY = 0;

document.addEventListener("touchstart", event => {
  touchStartY = event.changedTouches[0].screenY;
}, { passive: true });

document.addEventListener("touchend", event => {
  const touchEndY = event.changedTouches[0].screenY;

  if (
    document.getElementById("lock")?.classList.contains("active") &&
    touchStartY - touchEndY > 50
  ) {
    showScreen("passcode");
  }
}, { passive: true });

// パスコード入力
let enteredCode = "";

function updateDots() {
  const dots = document.querySelectorAll("#dots i");

  dots.forEach((dot, index) => {
    dot.classList.toggle("filled", index < enteredCode.length);
  });
}

document.querySelectorAll("[data-digit]").forEach(button => {
  button.addEventListener("click", () => {
    if (enteredCode.length >= 6) return;

    enteredCode += button.dataset.digit;
    updateDots();

    // 好きな4〜6桁を入力するとホームへ
    if (enteredCode.length >= 4) {
      setTimeout(() => {
        showScreen("home");
        enteredCode = "";
        updateDots();
      }, 250);
    }
  });
});

// 数字を1つ消す
const deleteButton = document.getElementById("delete-digit");

if (deleteButton) {
  deleteButton.addEventListener("click", () => {
    enteredCode = enteredCode.slice(0, -1);
    updateDots();
  });
}

// 戻るボタン
document.querySelectorAll("[data-screen]").forEach(button => {
  button.addEventListener("click", () => {
    showScreen(button.dataset.screen);
  });
});

// アプリの中身
const apps = {
  notes: {
    title: "メモ",
    content: `
      <div class="note-card">
        <div class="note-date">今日 23:18</div>
        <h3>忘れないこと</h3>
        <p>明日は早く起きる。
帰ったら新しい曲を聴く。
みんなにありがとうって伝える。</p>
      </div>
      <div class="note-card">
        <div class="note-date">昨日 18:42</div>
        <h3>ひとりごと</h3>
        <p>今日は少し疲れたけど、
いい一日だった。</p>
      </div>`
  },

  chat: {
    title: "KakaoTalk",
    content: `
      <div class="chat-bubble">
        <div class="chat-name">MEMBER A（架空）</div>
        <p>今日の練習おつかれ！</p>
        <div class="chat-time">21:12</div>
      </div>
      <div class="chat-bubble mine">
        <p>ありがとう！明日も頑張ろうね</p>
        <div class="chat-time">21:13</div>
      </div>
      <div class="chat-bubble">
        <div class="chat-name">MEMBER B（架空）</div>
        <p>帰ったらちゃんと休んでねㅋㅋ</p>
        <div class="chat-time">21:15</div>
      </div>`
  },

  photos: {
    title: "写真",
    content: `
      <div class="photo-grid">
        <div class="photo-tile">🌅</div>
        <div class="photo-tile">🌃</div>
        <div class="photo-tile">🌿</div>
        <div class="photo-tile">☕</div>
      </div>
      <p class="photo-caption">思い出のアルバム（サンプル）</p>`
  },

  search: {
    title: "検索履歴",
    content: `
      <div class="history-row">明日の天気は？<small>今日 22:10</small></div>
      <div class="history-row">おいしいパスタの作り方<small>昨日 19:32</small></div>
      <div class="history-row">おすすめの映画<small>12月8日</small></div>`
  },

  music: {
    title: "ミュージック",
    content: `
      <div class="track">
        <div class="track-art">🎧</div>
        <div>お気に入りの曲<small>架空のプレイリスト</small></div>
      </div>
      <div class="track">
        <div class="track-art">🎵</div>
        <div>帰り道に聴く曲<small>架空のプレイリスト</small></div>
      </div>`
  },

  calendar: {
    title: "カレンダー",
    content: `
      <div class="event-card">
        <strong>12月11日</strong>
        <span>レッスン（架空の予定）</span>
      </div>
      <div class="event-card">
        <strong>12月12日</strong>
        <span>メンバーとごはん（架空の予定）</span>
      </div>`
  }
};

// アプリアイコンを押したとき
document.querySelectorAll("[data-app]").forEach(button => {
  button.addEventListener("click", () => {
    const app = apps[button.dataset.app];

    if (!app) return;

    document.getElementById("app-title").textContent = app.title;
    document.getElementById("app-content").innerHTML = app.content;

    showScreen("app-view");
  });
});

// ホームに戻る
const backHome = document.getElementById("back-home");

if (backHome) {
  backHome.addEventListener("click", () => {
    showScreen("home");
  });
}
