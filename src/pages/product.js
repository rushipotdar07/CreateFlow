const layout = require("../partials/layout");
const site = require("../content/site");
const c = require("../content/product");

function renderProduct() {
  const body = `
    <section class="hero hero-sm">
      <div class="wrap hero-inner">
        <p class="kicker">${c.hero.kicker}</p>
        <h1>${c.hero.heading}</h1>
        <p class="lede">${c.hero.sub}</p>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="module-list">
          ${c.modules
            .map(
              (m, i) => `<article class="module-row ${i % 2 ? "reverse" : ""}">
            <div class="module-copy">
              <h2>${m.title}</h2>
              <p>${m.body}</p>
              <ul class="check-list">
                ${m.points.map((pt) => `<li>${pt}</li>`).join("\n")}
              </ul>
            </div>
            <div class="module-visual" aria-hidden="true">
              <svg viewBox="0 0 200 140" width="100%" height="100%">
                <rect width="200" height="140" rx="12" fill="var(--surface-alt)"/>
                <rect x="20" y="24" width="120" height="10" rx="5" fill="var(--brand)" opacity="0.85"/>
                <rect x="20" y="48" width="160" height="8" rx="4" fill="var(--border)"/>
                <rect x="20" y="66" width="160" height="8" rx="4" fill="var(--border)"/>
                <rect x="20" y="84" width="100" height="8" rx="4" fill="var(--border)"/>
                <circle cx="168" cy="30" r="14" fill="var(--accent)" opacity="0.8"/>
              </svg>
            </div>
          </article>`
            )
            .join("\n")}
        </div>
      </div>
    </section>

    <section class="cta-band">
      <div class="wrap cta-band-inner">
        <h2>See it against your own stock count</h2>
        <p>We'll sync a sample of your real SKUs during your demo — no commitment required.</p>
        <a class="btn btn-primary" href="contact.html">Book a demo</a>
      </div>
    </section>
  `;

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      serviceType: "Multi-channel inventory and warehouse management",
      provider: { "@type": "Organization", name: site.siteName, url: site.domain },
      areaServed: "IN",
      description: c.hero.sub,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${site.siteName} modules`,
        itemListElement: c.modules.map((m) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: m.title, description: m.body },
        })),
      },
    },
  ];

  return layout({
    activeId: "product",
    title: "Product",
    description: c.hero.sub,
    path: "product.html",
    bodyHtml: body,
    structuredData,
  });
}

module.exports = renderProduct;
