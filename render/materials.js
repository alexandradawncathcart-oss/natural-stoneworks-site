const { renderPage } = require("./layout");
const { escapeHtml } = require("./helpers");

function renderList(items = []) {
  return `
    <ul>
      ${(items || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
    </ul>
  `;
}

function renderMaterialAccordion(material = {}, index = 0) {
  const number = material.materialNumber || String(index + 1).padStart(2, "0");
  const showButton = material.showPoulticeButton && material.poulticePdfUrl;

  return `
    <details class="material-accordion">
      <summary>
        <span>${escapeHtml(number)}</span>
        <strong>${escapeHtml(material.materialName || "")}</strong>
      </summary>

      <div class="material-accordion-content">
        <h4>What It Is</h4>
        <p>${escapeHtml(material.whatItIs || "")}</p>

        <h4>Durability</h4>
        ${renderList(material.durability)}

        <h4>Maintenance</h4>
        ${renderList(material.maintenance)}

        ${
          material.specialNote || showButton
            ? `<div class="material-note">
                ${material.specialNote ? `<p>${escapeHtml(material.specialNote)}</p>` : ""}
                ${
                  showButton
                    ? `<a href="${escapeHtml(material.poulticePdfUrl)}" class="secondary-btn" target="_blank" rel="noopener">
                        ${escapeHtml(material.poulticeButtonText || "Download Poultice Instructions")}
                      </a>`
                    : ""
                }
              </div>`
            : ""
        }
      </div>
    </details>
  `;
}

function renderMaterials(data = {}) {
  const siteSettings = data.siteSettings || {};
  const page = data.material || {};
  const hero = page.heroSection || {};
  const guide = page.materialGuideSection || {};
  const materials = guide.materials || [];

  const body = `
      <section class="page-hero">
        <p class="eyebrow">${escapeHtml(hero.eyebrow || "Materials")}</p>
        <h1>${escapeHtml(hero.headline || "Luxury surfaces, built to last.")}</h1>
      </section>

      <section class="section">
        <div class="material-feature">
          <div class="copy-block">
            <p class="eyebrow">${escapeHtml(guide.eyebrow || "Material Guide")}</p>
            <h2>${escapeHtml(guide.headline || "Natural depth. Modern performance.")}</h2>
          </div>

          <div class="material-list">
            ${materials.map(renderMaterialAccordion).join("")}
          </div>
        </div>
      </section>
  `;

  return renderPage({
    title: "Materials | Natural Stoneworks",
    description:
      "Learn about granite, quartz, quartzite, marble, porcelain, and other stone surfaces.",
    body,
    siteSettings,
    quoteHref: "index.html#quote",
  });
}

module.exports = { renderMaterials };
