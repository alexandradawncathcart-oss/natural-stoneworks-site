const { renderPage } = require("./layout");
const { escapeHtml } = require("./helpers");

function renderTips(tips = []) {
  return `
    <ul>
      ${(tips || []).map((tip) => `<li>${escapeHtml(tip)}</li>`).join("")}
    </ul>
  `;
}

function renderCareGuide(guide = {}) {
  return `
    <article>
      <h3>${escapeHtml(guide.guideTitle || "")}</h3>
      <p>${escapeHtml(guide.guideDescription || "")}</p>
      ${renderTips(guide.careTips)}
      ${
        guide.specialNote
          ? `<div class="material-note"><p><b>${escapeHtml(guide.specialNote)}</b></p></div>`
          : ""
      }
      ${
        guide.careSheetPdfUrl
          ? `<a href="${escapeHtml(guide.careSheetPdfUrl)}" class="secondary-btn" target="_blank" rel="noopener">
              ${escapeHtml(guide.downloadButtonText || "Download Care Sheet")}
            </a>`
          : ""
      }
    </article>
  `;
}

function renderFaq(faq = {}, open = false) {
  return `
    <details ${open ? "open" : ""}>
      <summary>${escapeHtml(faq.question || "")}</summary>
      <p>${escapeHtml(faq.answer || "")}</p>
    </details>
  `;
}

function renderCareSheets(data = {}) {
  const siteSettings = data.siteSettings || {};
  const page = data.careSheets || {};
  const hero = page.heroSection || {};
  const guides = page.careGuidesSection?.careGuides || [];
  const faq = page.faqSection || {};
  const faqs = faq.faqs || [];

  const body = `
      <section class="page-hero">
        <p class="eyebrow">${escapeHtml(hero.eyebrow || "Care Guides")}</p>
        <h1>${escapeHtml(hero.headline || "Protect the surface you chose.")}</h1>
        <p>${escapeHtml(hero.description || "")}</p>
      </section>

      <section class="section care-page">
        <div class="care-grid">
          ${guides.map(renderCareGuide).join("")}
        </div>
      </section>

      <section class="section soft">
        <div class="section-intro">
          <p class="eyebrow">${escapeHtml(faq.eyebrow || "Care FAQs")}</p>
          <h2>${escapeHtml(faq.headline || "Common countertop care questions.")}</h2>
        </div>
        <div class="faq-list">
          ${faqs.map((item, index) => renderFaq(item, index === 0)).join("")}
        </div>
      </section>
  `;

  return renderPage({
    title: "Care Sheets | Natural Stoneworks",
    description:
      "Care guides for granite, quartz, marble, soapstone, quartzite, and natural stone countertops from Natural Stoneworks.",
    body,
    siteSettings,
    quoteHref: "index.html#quote",
  });
}

module.exports = { renderCareSheets };
