/* 從 LINE 內建瀏覽器開啟時，自動改用手機預設瀏覽器（Chrome / Safari）。
   LINE 官方支援網址加上 openExternalBrowser=1 就會用外部瀏覽器開。
   已經帶了這個參數就不再跳，避免舊版 LINE 不支援時一直重新整理。
   在 index.html 的 <head> 同步載入，畫面還沒畫出來就先轉走。
   （IIS 的 CSP 是 script-src 'self'，不能寫成內嵌 <script>） */
(function () {
  try {
    if (!/\bLine\//i.test(navigator.userAgent)) return;
    var url = new URL(location.href);
    if (url.searchParams.has("openExternalBrowser")) return;
    url.searchParams.set("openExternalBrowser", "1");
    location.replace(url.toString());
  } catch (e) {}
})();
