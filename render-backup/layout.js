const { escapeHtml, imageUrl } = require("./helpers");

function renderHeader(siteSettings = {}, quoteHref = "index.html#quote") {
  const headerLogo =
    imageUrl(siteSettings?.branding?.headerLogo, "ns_logo_landscape_white.webp");

  const headerLogoAlt =
    siteSettings?.branding?.headerLogo?.altText || "Natural Stoneworks logo";

  return `
    <header class="site-header">
      <a href="index.html" class="brand" aria-label="Natural Stoneworks home">
        <img
          src="${escapeHtml(headerLogo)}"
          class="logo"
          alt="${escapeHtml(headerLogoAlt)}"
        />
      </a>
      <nav class="desktop-nav" aria-label="Main navigation">
        <a href="work.html">Our Work</a>
        <a href="materials.html">Materials</a>
        <a href="process.html">Process</a>
        <a href="about.html">About</a>
        <a href="service-area.html">Service Area</a>
        <a href="care-sheets.html">Care Sheets</a>
        <a href="service-request.html">Service Request</a>
        <a href="${escapeHtml(quoteHref)}" class="nav-cta">Request a Quote</a>
      </nav>
      <div class="mobile-header-actions">
        <a href="${escapeHtml(quoteHref)}" class="mobile-header-cta">Quote</a>
        <button
          class="mobile-menu-toggle"
          type="button"
          aria-label="Open menu"
          aria-expanded="false"
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
    <nav class="mobile-menu" aria-label="Mobile navigation">
      <a href="work.html">Our Work</a>
      <a href="materials.html">Materials</a>
      <a href="process.html">Process</a>
      <a href="about.html">About</a>
      <a href="service-area.html">Service Area</a>
      <a href="care-sheets.html">Care Sheets</a>
      <a href="service-request.html">Service Request</a>
      <a href="${escapeHtml(quoteHref)}">Request a Quote</a>
    </nav>
  `;
}

function renderFooter(siteSettings = {}) {
  const footerLogo =
    imageUrl(siteSettings?.branding?.footerLogo, "ns_logo_landscape_white.webp");

  const footerLogoAlt =
    siteSettings?.branding?.footerLogo?.altText || "Natural Stoneworks logo";

  const business = siteSettings?.businessInformation || {};
  const socials = siteSettings?.socialMedia || {};

  const address = business.address || "455 Ice Ave, Lancaster, PA 17602";
  const phone = business.phone || "(717) 393-5818";
  const email = business.email || "info@naturalstoneworks.com";
  const hours = business.hours || "Monday–Friday · 8:00 AM–4:00 PM";

  return `
    <a href="index.html#quote" class="mobile-sticky-cta">Request a Quote</a>
    <footer>
      <img
        src="${escapeHtml(footerLogo)}"
        class="footer-logo"
        alt="${escapeHtml(footerLogoAlt)}"
      />

      <p>${escapeHtml(address)} · ${escapeHtml(phone)} · ${escapeHtml(email)}</p>
      <p>${escapeHtml(hours)}</p>
      <p>Proudly serving Lancaster County since 2010.</p>

      <div class="footer-socials">
        <a
          href="${escapeHtml(socials.instagramUrl || "https://www.instagram.com/natural_stoneworks/")}"
          target="_blank"
          rel="noopener"
          aria-label="Instagram"
        >
          Instagram
        </a>

        <a
          href="${escapeHtml(socials.facebookUrl || "https://www.facebook.com/NaturalStoneworks/")}"
          target="_blank"
          rel="noopener"
          aria-label="Facebook"
        >
          Facebook
        </a>
      </div>

      <p>© 2026 Natural Stoneworks</p>
    </footer>
  `;
}

function renderPage({ title, description, body, siteSettings, quoteHref = "index.html#quote" }) {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)}</title>
    ${
      description
        ? `<meta name="description" content="${escapeHtml(description)}" />`
        : ""
    }
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    ${renderHeader(siteSettings, quoteHref)}
    <main>
      ${body}
    </main>
    ${renderFooter(siteSettings)}
    <script src="script.js"></script>
  </body>
</html>`;
}

module.exports = {
  renderPage,
};