// Google アナリティクス（GA4）。どのくらい開かれているかだけを数える。
//
// 送るのは「ページが開かれたこと」だけ。練習の記録・入力した文字・選んだ練習は送らない。
// こどもモードでは読みこまない。読みこんだあとで切り替えたときも、送るのを止める。
//
// 測定 ID（G- で始まる）。空のあいだは何も読みこまず、ページ下の案内も出さない。
export const GA_ID = "G-25K13FK3CR";

// 開発中や web.app のアドレスで開いた分は数えない
const HOST = "kmty.yythzy.com";

let loaded = false;

function load() {
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  // gtag.js は、配列ではなく arguments そのものを受けとる決まり
  function gtag() {
    window.dataLayer.push(arguments);
  }
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  gtag("js", new Date());
  gtag("config", GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.append(script);
}

export function updateAnalytics(audience) {
  if (!GA_ID) return;
  document.getElementById("analyticsNote").hidden = false;
  window[`ga-disable-${GA_ID}`] = audience === "kids";
  if (audience !== "kids" && !loaded && location.hostname === HOST) load();
}
