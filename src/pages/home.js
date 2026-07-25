const layout = require("../partials/layout");
const site = require("../content/site");
const c = require("../content/home");

function renderHome() {
  const body = `
    <section class="hero">
      <div class="wrap hero-inner">
        <p class="kicker">${c.hero.kicker}</p>
        <h1>${c.hero.heading}</h1>
        <p class="lede">${c.hero.sub}</p>
        <div class="hero-ctas">
          <a class="btn btn-primary" href="${c.hero.ctaPrimary.href}">${c.hero.ctaPrimary.label}</a>
          <a class="btn btn-ghost" href="${c.hero.ctaSecondary.href}">${c.hero.ctaSecondary.label}</a>
        </div>
      </div>
    </section>

    <section class="stats" aria-label="Key metrics">
      <div class="wrap stats-grid">
        ${c.stats
          .map(
            (s) => `<div class="stat">
          <p class="stat-value">${s.value}</p>
          <p class="stat-label">${s.label}</p>
        </div>`
          )
          .join("\n")}
      </div>
    </section>

    <section class="section">
      <div class="wrap narrow">
        <h2>${c.problem.heading}</h2>
        <p class="lede">${c.problem.body}</p>
      </div>
    </section>

    <section class="section alt">
      <div class="wrap">
        <h2 class="section-heading">What ${site.siteName} handles for you</h2>
        <div class="feature-grid">
          ${c.features
            .map(
              (f) => `<article class="feature-card">
            <h3>${f.title}</h3>
            <p>${f.body}</p>
          </article>`
            )
            .join("\n")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <h2 class="section-heading">How it works</h2>
        <ol class="steps">
          ${c.howItWorks
            .map(
              (s) => `<li class="step">
            <span class="step-num" aria-hidden="true">${s.step}</span>
            <h3>${s.title}</h3>
            <p>${s.body}</p>
          </li>`
            )
            .join("\n")}
        </ol>
      </div>
    </section>

    <section class="cta-band">
      <div class="wrap cta-band-inner">
        <h2>${c.ctaBand.heading}</h2>
        <p>${c.ctaBand.body}</p>
        <a class="btn btn-primary" href="${c.ctaBand.cta.href}">${c.ctaBand.cta.label}</a>
      </div>
    </section>
  `;

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: site.siteName,
      url: site.domain,
      logo: `${site.domain}/assets/img/favicon.svg`,
      description: site.description,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: site.contact.phone,
        email: site.contact.email,
        contactType: "sales",
      },
      sameAs: [site.social.twitter, site.social.linkedin],
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: site.siteName,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: site.description,
      offers: {
        "@type": "Offer",
        price: "2499",
        priceCurrency: "INR",
      },
    },
  ];

  return layout({
    activeId: "home",
    title: "Home",
    description: site.description,
    path: "index.html",
    bodyHtml: body,
    structuredData,
  });
}

module.exports = renderHome;
