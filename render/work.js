const { renderPage } = require("./layout");
const { escapeHtml } = require("./helpers");

function renderProjectCard(project = {}) {
  const imageStyle = project.url
    ? `background-image: url('${escapeHtml(project.url)}'); background-position: ${escapeHtml(project.cropPosition || "center")};`
    : "";

  return `
    <article class="project-card">
      <div
        class="image"
        style="${imageStyle}"
        role="img"
        aria-label="${escapeHtml(project.altText || project.projectTitle || "Natural Stoneworks project")}"
      ></div>
      <p>
        <strong>${escapeHtml(project.projectTitle || "")}</strong>
        ${
          project.attributionName
            ? ` · <a class="attribution" href="${escapeHtml(project.attributionUrl || "#")}" target="_blank" rel="noopener">${escapeHtml(project.attributionName)}</a>`
            : ""
        }
        ${
          project.photographerName
            ? `<i> courtesy of <a class="attribution" href="${escapeHtml(project.photographerUrl || "#")}" target="_blank" rel="noopener">${escapeHtml(project.photographerName)}</a></i>`
            : ""
        }
      </p>
    </article>
  `;
}

function renderWork(data = {}) {
  const siteSettings = data.siteSettings || {};
  const page = data.project || {};
  const hero = page.heroSection || {};
  const projects = page.portfolioProjects || [];

  const body = `
      <section class="page-hero">
        <p class="eyebrow">${escapeHtml(hero.eyebrow || "Portfolio")}</p>
        <h1>${escapeHtml(hero.headline || "Our Work.")}</h1>
        <p>${escapeHtml(hero.description || "")}</p>
      </section>

      <section class="section">
        <div class="portfolio-grid">
          ${projects.map(renderProjectCard).join("")}
        </div>
      </section>
  `;

  return renderPage({
    title: "Our Work | Natural Stoneworks",
    description:
      "View Natural Stoneworks kitchen, bathroom, fireplace, outdoor, and custom stone projects.",
    body,
    siteSettings,
    quoteHref: "index.html#quote",
  });
}

module.exports = { renderWork };
