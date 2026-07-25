const site = require("../content/site");

function footer() {
  return `
  <footer class="site-footer">
    <div class="wrap footer-inner">
      <div class="footer-col">
        <a class="brand" href="index.html" aria-label="${site.siteName} home">
          <svg width="24" height="24" viewBox="0 0 28 28" aria-hidden="true" focusable="false">
            <rect width="28" height="28" rx="7" fill="var(--brand)"/>
            <path d="M8 15.5l4 4 8-9" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>${site.siteName}</span>
        </a>
        <p class="muted">${site.tagline}.</p>
      </div>
      <nav class="footer-col" aria-label="Footer">
        <h2 class="footer-heading">Product</h2>
        <ul>
          <li><a href="product.html">Features</a></li>
          <li><a href="pricing.html">Pricing</a></li>
          <li><a href="contact.html">Contact sales</a></li>
        </ul>
      </nav>
      <div class="footer-col">
        <h2 class="footer-heading">Contact</h2>
        <ul>
          <li><a href="mailto:${site.contact.email}">${site.contact.email}</a></li>
          <li><a href="tel:${site.contact.phone.replace(/\s/g, "")}">${site.contact.phone}</a></li>
          <li>${site.contact.address}</li>
        </ul>
      </div>
    </div>
    <div class="wrap footer-bottom">
      <p>&copy; ${new Date().getFullYear()} ${site.siteName}. All rights reserved.</p>
      <p><a href="https://digitalheroesco.com" target="_blank" rel="noopener">Built for Digital Heroes Training Task</a></p>
    </div>
  </footer>`;
}

module.exports = footer;
