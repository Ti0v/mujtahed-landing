/*
 * Google Analytics 4 for mujtahidacademy.com.
 * Same property as the web app (app.mujtahidacademy.com), so a visit that
 * starts on a guide page here and continues in the app is one session, and
 * sign-ups there can be traced back to the page that brought the visitor.
 * No UTM tags on the links between the two: they would overwrite the real
 * source (Google search) with our own.
 */
(function () {
  var GA = "G-DS6J0BL7BJ";
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA;
    document.head.appendChild(s);
  }
  window.gtag("config", GA);

  // Where visitors go next: the web app, the app stores, or the question bank.
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var name = null, params = {};
    if (a.hostname === "app.mujtahidacademy.com") name = "open_web_app";
    else if (a.hostname === "apps.apple.com") { name = "store_click"; params.store = "ios"; }
    else if (a.hostname === "play.google.com") { name = "store_click"; params.store = "android"; }
    else if (a.hostname === location.hostname && /^\/(topics|q)(\/|$)/.test(a.pathname)) name = "open_question_bank";
    if (!name) return;
    params.link_url = a.href;
    params.page_path = location.pathname;
    window.gtag("event", name, params);
  }, true);
})();
