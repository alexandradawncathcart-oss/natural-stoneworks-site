const { renderPage } = require("./layout");
const { escapeHtml } = require("./helpers");

function renderStep(step = {}) {
  return `
    <article>
      <span>${escapeHtml(step.number || "")}</span>
      <div>
        <h3>${escapeHtml(step.title || "")}</h3>
        <p>${escapeHtml(step.description || "")}</p>
        ${step.timingNote ? `<small>${escapeHtml(step.timingNote)}</small>` : ""}
      </div>
    </article>
  `;
}

function renderInfoCard(card = {}, showButton = false) {
  return `
    <article>
      <h3>${escapeHtml(card.title || "")}</h3>
      <p>${escapeHtml(card.description || "")}</p>
      ${
        showButton && card.prepGuidePdfUrl
          ? `<a href="${escapeHtml(card.prepGuidePdfUrl)}" class="secondary-btn" target="_blank" rel="noopener">
              ${escapeHtml(card.buttonText || "Download Prep Guide")}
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

function renderProcess(data = {}) {
  const siteSettings = data.siteSettings || {};
  const page = data.process || {};

  const hero = page.heroSection || {};
  const how = page.howItWorksSection || {};
  const prep = page.beforeTemplatingSection || {};
  const faq = page.faqSection || {};

  const steps = [how.step1, how.step2, how.step3, how.step4, how.step5].filter(Boolean);
  const cards = [prep.card1, prep.card2, prep.card3].filter(Boolean);
  const faqs = [faq.faq1, faq.faq2, faq.faq3].filter(Boolean);

  const body = `
      <section class="page-hero">
        <p class="eyebrow">${escapeHtml(hero.eyebrow || "Process")}</p>
        <h1>${escapeHtml(hero.headline || "From project details to final install.")}</h1>
        <p>${escapeHtml(hero.description || "")}</p>
      </section>

      <section class="section process-page-section">
        <div class="section-intro narrow">
          <p class="eyebrow">${escapeHtml(how.eyebrow || "How It Works")}</p>
          <h2>${escapeHtml(how.headline || "A clear countertop installation process.")}</h2>
          <p>${escapeHtml(how.description || "")}</p>
        </div>

        <div class="process-detail-list">
          ${steps.map(renderStep).join("")}
        </div>
      </section>

      <section class="section soft">
        <div class="section-intro">
          <p class="eyebrow">${escapeHtml(prep.eyebrow || "Before Templating")}</p>
          <h2>${escapeHtml(prep.headline || "What helps keep the project moving.")}</h2>
          <p>${escapeHtml(prep.description || "")}</p>
        </div>
        <div class="info-card-grid four">
          ${cards.map((card) => renderInfoCard(card)).join("")}
          ${renderInfoCard(prep.card4 || {}, true)}
        </div>
      </section>

      <section class="section">
        <div class="section-intro narrow">
          <p class="eyebrow">${escapeHtml(faq.eyebrow || "Questions")}</p>
          <h2>${escapeHtml(faq.headline || "Process FAQ")}</h2>
        </div>
        <div class="faq-list">
          ${faqs.map((item, index) => renderFaq(item, index === 0)).join("")}
        </div>
        <div class="button-row">
          <a href="${escapeHtml(faq.ctaButtonLink || "index.html#quote")}" class="primary-btn">${escapeHtml(
            faq.ctaButtonText || "Start Your Project"
          )}</a>
        </div>
      </section>
  `;

  return renderPage({
    title: "Process | Natural Stoneworks",
    description:
      "Learn what to expect during the Natural Stoneworks countertop quote, templating, fabrication, and installation process.",
    body,
    siteSettings,
    quoteHref: "index.html#quote",
  });
}

module.exports = { renderProcess };
