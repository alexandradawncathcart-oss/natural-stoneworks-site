const fs = require("fs");
const { renderPage } = require("./layout");
const { escapeHtml } = require("./helpers");

function getStaticServiceForm() {
  const html = fs.readFileSync("service-request.html", "utf8");
  const match = html.match(/<form[\s\S]*?id="serviceRequestForm"[\s\S]*?<\/form>/);
  return match ? match[0] : "";
}

function applyFormContent(formHtml, formContent = {}) {
  let output = formHtml;

  if (formContent.submitButtonText) {
    output = output.replace(
      /<button type="submit" class="primary-btn full">[\s\S]*?<\/button>/,
      `<button type="submit" class="primary-btn full">${escapeHtml(
        formContent.submitButtonText
      )}</button>`
    );
  }

  if (formContent.acceptedFileTypesText) {
    output = output.replace(
      /<p class="form-note">[\s\S]*?<\/p>/,
      `<p class="form-note">${escapeHtml(formContent.acceptedFileTypesText)}</p>`
    );
  }

  if (formContent.successMessage) {
    output = output.replace(
      /<div class="success-message" id="serviceSuccessMessage">[\s\S]*?<\/div>/,
      `<div class="success-message" id="serviceSuccessMessage">${escapeHtml(
        formContent.successMessage
      )}</div>`
    );
  }

  return output;
}

function renderServiceRequest(data = {}) {
  const siteSettings = data.siteSettings || {};
  const page = data.serviceRequest || {};

  const hero = page.heroSection || {};
  const notice = page.importantNoticeSection || {};
  const formContent = page.formContent || {};

  const staticForm = applyFormContent(getStaticServiceForm(), formContent);

  const body = `
      <section class="page-hero">
        <p class="eyebrow">${escapeHtml(hero.eyebrow || "Service Request")}</p>
        <h1>${escapeHtml(hero.headline || "Submit a service request.")}</h1>
        <p>${escapeHtml(hero.description || "")}</p>
      </section>

      <section class="quote-section">
        <div class="quote-copy">
          <p class="eyebrow">${escapeHtml(notice.eyebrow || "Important Notice")}</p>
          <h2>${escapeHtml(notice.headline || "Before you submit")}</h2>

          <div class="warning-box">
            <strong>IMPORTANT:</strong> ${escapeHtml(notice.warningText || "")}
          </div>

          <div class="poultice-help">
            <p>${escapeHtml(notice.poulticeDescription || "")}</p>
            ${
              notice.poulticePdfUrl
                ? `<a href="${escapeHtml(notice.poulticePdfUrl)}" class="secondary-btn poultice-btn" target="_blank" rel="noopener">
                    ${escapeHtml(notice.poulticeButtonText || "Download Poultice Instructions")}
                  </a>`
                : ""
            }
          </div>
        </div>

        ${staticForm}
      </section>
  `;

  return renderPage({
    title: "Service Request | Natural Stoneworks",
    description:
      "Submit a Natural Stoneworks service request for surfaces installed by Natural Stoneworks.",
    body,
    siteSettings,
    quoteHref: "index.html#quote",
  });
}

module.exports = { renderServiceRequest };
