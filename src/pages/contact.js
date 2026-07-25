const layout = require("../partials/layout");
const site = require("../content/site");
const c = require("../content/contact");

function renderContact() {
  const body = `
    <section class="hero hero-sm">
      <div class="wrap hero-inner">
        <p class="kicker">${c.hero.kicker}</p>
        <h1>${c.hero.heading}</h1>
        <p class="lede">${c.hero.sub}</p>
      </div>
    </section>

    <section class="section">
      <div class="wrap contact-grid">
        <div class="contact-details">
          <h2>Details</h2>
          <dl>
            ${c.details
              .map(
                (d) => `<div class="detail-row">
              <dt>${d.label}</dt>
              <dd>${d.href ? `<a href="${d.href}">${d.value}</a>` : d.value}</dd>
            </div>`
              )
              .join("\n")}
          </dl>
        </div>

        <form class="contact-form" action="mailto:${site.contact.email}" method="post" enctype="text/plain" novalidate>
          <h2>Send a message</h2>

          <div class="form-row">
            <label for="name">Full name</label>
            <input type="text" id="name" name="name" autocomplete="name" required>
          </div>

          <div class="form-row">
            <label for="company">Company</label>
            <input type="text" id="company" name="company" autocomplete="organization">
          </div>

          <div class="form-row">
            <label for="email">Work email</label>
            <input type="email" id="email" name="email" autocomplete="email" required>
          </div>

          <div class="form-row">
            <label for="warehouse-count">Number of warehouses</label>
            <select id="warehouse-count" name="warehouse-count">
              <option value="1">1</option>
              <option value="2-5">2–5</option>
              <option value="6+">6+</option>
            </select>
          </div>

          <div class="form-row">
            <label for="message">Message</label>
            <textarea id="message" name="message" rows="4" required></textarea>
          </div>

          <button class="btn btn-primary btn-block" type="submit">Send message</button>
          <p class="form-note">This form is wired to open your email client for this assessment demo — a production build would post to a backend or form endpoint instead.</p>
        </form>
      </div>
    </section>
  `;

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: site.siteName,
      url: site.domain,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: site.contact.phone,
        email: site.contact.email,
        contactType: "customer support",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    },
  ];

  return layout({
    activeId: "contact",
    title: "Contact",
    description: c.hero.sub,
    path: "contact.html",
    bodyHtml: body,
    structuredData,
  });
}

module.exports = renderContact;
