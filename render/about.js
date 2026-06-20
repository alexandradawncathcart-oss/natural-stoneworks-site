const { renderPage } = require("./layout");
const { escapeHtml, imageUrl } = require("./helpers");

function paragraph(text) {
  return text ? `<p>${escapeHtml(text)}</p>` : "";
}

function renderChapter(chapter = {}) {
  return `
    <article>
      <h3>${escapeHtml(chapter.title || "")}</h3>
      ${paragraph(chapter.paragraph1)}
      ${paragraph(chapter.paragraph2)}
    </article>
  `;
}

function renderStat(stat = {}) {
  return `
    <article>
      <strong>${escapeHtml(stat.statNumber || "")}</strong>
      <span>${escapeHtml(stat.statDescription || "")}</span>
    </article>
  `;
}

function renderAbout(data = {}) {
  const siteSettings = data.siteSettings || {};
  const about = data.about || {};

  const hero = about.heroSection || {};
  const quoteBand = about.quoteBand || {};
  const story = about.ourStorySection || {};
  const capabilities = about.capabilitiesSection || {};
  const showroom = about.showroomSection || {};

  const chapters = [story.chapter1, story.chapter2, story.chapter3, story.chapter4].filter(Boolean);
  const stats = [capabilities.stat1, capabilities.stat2, capabilities.stat3, capabilities.stat4].filter(Boolean);
  const showroomImage = imageUrl(showroom.showroomImage, "");

  const body = `
      <section class="page-hero">
        <p class="eyebrow">${escapeHtml(hero.eyebrow || "About Natural Stoneworks")}</p>
        <h1>${escapeHtml(hero.headline || "Family-owned. Craftsmanship-led. Lancaster-based.")}</h1>
        <p>${escapeHtml(hero.description || "")}</p>
      </section>

      <section class="quote-band">
        <p>“${escapeHtml(quoteBand.quoteText || "We craft the surfaces your life happens on.")}”</p>
      </section>

      <section class="section soft">
        <div class="about-story-layout">
          <aside class="about-sidebar">
            <p class="eyebrow">${escapeHtml(story.eyebrow || "Our Story")}</p>
            <h2>${escapeHtml(story.headline || "")}</h2>
            <p>${escapeHtml(story.description || "")}</p>
          </aside>
          <div class="about-chapters">
            ${chapters.map(renderChapter).join("")}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="section-intro">
          <p class="eyebrow">${escapeHtml(capabilities.eyebrow || "Capabilities")}</p>
          <h2>${escapeHtml(capabilities.headline || "")}</h2>
          <p>${escapeHtml(capabilities.description || "")}</p>
        </div>
        <div class="stats-grid">
          ${stats.map(renderStat).join("")}
        </div>
      </section>

      <section class="about-showroom">
        <div
          class="about-showroom-image"
          ${
            showroomImage
              ? `style="background-image: url('${escapeHtml(showroomImage)}');"`
              : ""
          }
          role="img"
          aria-label="${escapeHtml(showroom.showroomImage?.altText || "Natural Stoneworks showroom")}"
        ></div>
        <div class="about-showroom-copy">
          <p class="eyebrow">${escapeHtml(showroom.eyebrow || "Showroom")}</p>
          <h2>${escapeHtml(showroom.headline || "")}</h2>
          <p>${escapeHtml(showroom.description || "")}</p>
          <div class="button-row">
            <a href="${escapeHtml(showroom.primaryButtonLink || "index.html#quote")}" class="primary-btn">${escapeHtml(showroom.primaryButtonText || "Start Your Project")}</a>
            <a href="${escapeHtml(showroom.secondaryButtonLink || "materials.html")}" class="secondary-btn">${escapeHtml(showroom.secondaryButtonText || "Explore Materials")}</a>
          </div>
        </div>
      </section>
  `;

  return renderPage({
    title: "About Natural Stoneworks",
    body,
    siteSettings,
    quoteHref: "index.html#quote",
  });
}

module.exports = { renderAbout };
