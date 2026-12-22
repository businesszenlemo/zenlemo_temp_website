const React = require("react")

const GA_MEASUREMENT_ID = "G-7K3QNK3GVY"

/**
 * Google Analytics 4, loaded directly rather than through Tag Manager.
 *
 * Internal links on this site are plain anchors, so every navigation is a full
 * document load and gtag records the pageview by itself - no route-change
 * handling needed.
 *
 * The snippet only runs on the live domain. Builds served from localhost, a
 * Netlify deploy preview or anywhere else load nothing, so testing never shows
 * up in the reports.
 *
 * If you later add Tag Manager, do NOT also fire a GA4 tag with this same ID
 * from inside it, or every pageview is counted twice.
 */
const analytics = `
(function () {
  var host = window.location.hostname;
  if (host !== "zenlemo.com" && host !== "www.zenlemo.com") return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;

  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}";
  document.head.appendChild(s);

  gtag("js", new Date());
  gtag("config", "${GA_MEASUREMENT_ID}");
})();
`

exports.onRenderBody = ({ setHeadComponents }) => {
  setHeadComponents([
    <script key="ga4" dangerouslySetInnerHTML={{ __html: analytics }} />,
  ])
}
