const layout = require("../partials/layout");
const site = require("../content/site");
const c = require("../content/pricing");

function renderPricing() {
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
        <div class="pricing-grid">
          ${c.tiers
            .map(
              (t) => `<article class="price-card ${t.highlight ? "highlight" : ""}">
            ${t.highlight ? '<p class="price-badge">Most popular</p>' : ""}
            <h2>${t.name}</h2>
            <p class="price-value">${t.price}<span class="price-period">${t.period}</span></p>
            <p class="price-desc">${t.description}</p>
            <ul class="check-list">
              ${t.features.map((f) => `<li>${f}</li>`).join("\n")}
            </ul>
            <a class="btn ${t.highlight ? "btn-primary" : "btn-ghost"} btn-block" href="${t.cta.href}">${t.cta.label}</a>
          </article>`
            )
            .join("\n")}
        </div>
      </div>
    </section>

    <section class="section alt">
      <div class="wrap narrow">
        <h2 class="section-heading">Frequently asked questions</h2>
        <div class="faq-list">
          ${c.faq
            .map(
              (item, i) => `<details class="faq-item" ${i === 0 ? "open" : ""}>
            <summary>${item.q}</summary>
            <p>${item.a}</p>
          </details>`
            )
            .join("\n")}
        </div>
      </div>
    </section>
  `;

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: c.faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];

  return layout({
    activeId: "pricing",
    title: "Pricing",
    description: c.hero.sub,
    path: "pricing.html",
    bodyHtml: body,
    structuredData,
  });
}

module.exports = renderPricing;
