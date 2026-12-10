
// 時計と日付
function updateClock() {
  const now = new Date();

  document.getElementById("lock-time").textContent =
    now.toLocaleTimeString("ja-JP", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    });

  document.getElementById("lock-date").textContent =
    now.toLocaleDateString("ja-JP", {
      month: "long",
      day: "numeric",
      weekday: "long"
    });
}

updateClock();
setInterval(updateClock, 1000);


// 画面切り替え
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });
  document.getElementById(id).classList.add("active");
}

// ロック画面から開く
document.getElementById("open-phone").addEventListener("click", () => {
  showScreen("passcode");
});

// パスコード入力（好きな4桁で開くデモ）
let code = "";

document.querySelectorAll("[data-digit]").forEach(button => {
  button.addEventListener("click", () => {
    code += button.dataset.digit;

    if (code.length >= 4) {
      code = "";
      showScreen("home");
    }
  });
});

// アプリの中身
const appContents = {
  "メモ": "♡ 今日も一日おつかれさま！",
  "KakaoTalk": "MEMBER A：今日もありがとう！",
  "写真": "📷 思い出のアルバム（サンプル）",
  "検索履歴": "最近の検索：お気に入りの曲",
  "音楽": "🎵 お気に入りのプレイリスト",
  "カレンダー": "📅 明日の予定（架空）"
};

// アプリを開く
document.querySelectorAll("[data-app]").forEach(button => {
  button.addEventListener("click", () => {
    const name = button.dataset.app;
    document.getElementById("app-title").textContent = name;
    document.getElementById("app-content").textContent = appContents[name];
    showScreen("app-view");
  });
});

// ホームに戻る
document.getElementById("back-home").addEventListener("click", () => {
  showScreen("home");
});
