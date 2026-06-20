const { renderPage } = require("./layout");
const { escapeHtml } = require("./helpers");

function renderServiceArea(data = {}) {
  const siteSettings = data.siteSettings || {};
  const page = data.serviceArea || {};
  const hero = page.heroSection || {};
  const section = page.whereWeWorkSection || {};
  const areas = section.serviceAreas || [];

  const body = `
      <section class="page-hero">
        <p class="eyebrow">${escapeHtml(hero.eyebrow || "Service Area")}</p>
        <h1>${escapeHtml(hero.headline || "Serving Lancaster and surrounding Pennsylvania communities.")}</h1>
        <p>${escapeHtml(hero.description || "")}</p>
      </section>

      <section class="section service-area-page">
        <div class="section-intro narrow">
          <p class="eyebrow">${escapeHtml(section.eyebrow || "Where We Work")}</p>
          <h2>${escapeHtml(section.headline || "Lancaster County and beyond.")}</h2>
        </div>

        <div class="location-grid">
          ${areas
            .map(
              (area) =>
                `<a href="${escapeHtml(area.cityLink || "#")}">${escapeHtml(area.cityName || "")}</a>`
            )
            .join("")}
        </div>
      </section>
  `;

  return renderPage({
    title: "Service Area | Natural Stoneworks",
    description:
      "Natural Stoneworks serves Lancaster, Lititz, Manheim, Ephrata, Willow Street, York, Reading, Mechanicsburg, Pottstown, Hershey, Downingtown, West Chester, and surrounding Pennsylvania communities.",
    body,
    siteSettings,
    quoteHref: "index.html#quote",
  });
}

module.exports = { renderServiceArea };
