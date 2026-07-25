const site = require("../content/site");
const header = require("./header");
const footer = require("./footer");

function layout({ activeId, title, description, path, bodyHtml, structuredData = [] }) {
  const fullTitle = title === "Home" ? `${site.siteName} — ${site.tagline}` : `${title} — ${site.siteName}`;
  const canonical = `${site.domain}/${path}`;
  const ldJson = structuredData
    .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
    .join("\n  ");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${fullTitle}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${canonical}">

  <meta property="og:type" content="website">
  <meta property="og:title" content="${fullTitle}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${site.domain}/assets/img/og-cover.svg">
  <meta property="og:site_name" content="${site.siteName}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${fullTitle}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${site.domain}/assets/img/og-cover.svg">

  <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="assets/css/style.css">
  ${ldJson}
</head>
<body>
  ${header(activeId)}
  <main id="main">
    ${bodyHtml}
  </main>
  ${footer()}
  <script src="assets/js/main.js" defer></script>
</body>
</html>`;
}

module.exports = layout;
