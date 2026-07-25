const site = require("../content/site");

function header(activeId) {
  const links = site.nav
    .map((item) => {
      const current = item.id === activeId ? ` aria-current="page"` : "";
      return `<li><a href="${item.href}"${current}>${item.label}</a></li>`;
    })
    .join("\n        ");

  return `
  <a class="skip-link" href="#main">Skip to main content</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="index.html" aria-label="${site.siteName} home">
        <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true" focusable="false">
          <rect width="28" height="28" rx="7" fill="var(--brand)"/>
          <path d="M8 15.5l4 4 8-9" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span>${site.siteName}</span>
      </a>
      <nav class="main-nav" aria-label="Primary">
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav-list">
          <span class="sr-only">Menu</span>
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" focusable="false">
            <path d="M2 5h18M2 11h18M2 17h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
        <ul id="primary-nav-list">
          ${links}
        </ul>
      </nav>
      <a class="btn btn-primary btn-sm nav-cta" href="contact.html">Book a demo</a>
    </div>
  </header>`;
}

module.exports = header;
