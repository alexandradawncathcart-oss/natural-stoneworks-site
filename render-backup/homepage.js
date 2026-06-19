const { renderPage } = require("./layout");
const { escapeHtml, imageUrl, stars } = require("./helpers");

function renderHeroImage(imageObject, index, fallbackUrl) {
  const url = imageUrl(imageObject, fallbackUrl);
  const cropPosition = imageObject?.cropPosition || "center";
  const activeClass = index === 0 ? " active" : "";

  return `
    <div
      class="hero-slide${activeClass}"
      style="background-image: url('${escapeHtml(url)}'); background-position: ${escapeHtml(cropPosition)};"
    ></div>
  `;
}

function renderTrustItem(item = {}) {
  return `
    <div>
      <strong>${escapeHtml(item.headline || "")}</strong>
      <span>${escapeHtml(item.subtext || "")}</span>
    </div>
  `;
}

function renderFeaturedProject(project = {}, sizeClass = "") {
  const image = project.projectImage || {};
  const url = imageUrl(image, "");
  const cropPosition = image.cropPosition || "center";

  return `
    <div class="project-card ${escapeHtml(sizeClass)}">
      <div
        class="image"
        style="${
          url
            ? `background-image: url('${escapeHtml(url)}'); background-position: ${escapeHtml(cropPosition)};`
            : ""
        }"
      ></div>
      <p>
        <strong>${escapeHtml(project.projectTitle || "")}</strong>
        ${
          project.builderName
            ? ` · <a class="attribution" href="${escapeHtml(project.builderUrl || "#")}" target="_blank" rel="noopener">${escapeHtml(project.builderName)}</a>`
            : ""
        }
        ${
          project.photographerName
            ? `<i> courtesy of <a class="attribution" href="${escapeHtml(project.photographerUrl || "#")}" target="_blank" rel="noopener">${escapeHtml(project.photographerName)}</a></i>`
            : ""
        }
      </p>
    </div>
  `;
}

function renderReview(review = {}) {
  return `
    <article>
      <p class="review-stars">${escapeHtml(stars(review.stars || 5))}</p>
      <blockquote>${escapeHtml(review.reviewText || "")}</blockquote>
      <span>${escapeHtml(review.customerName || "")}</span>
    </article>
  `;
}

function renderProcessStep(step = {}) {
  return `
    <div>
      <span>${escapeHtml(step.stepNumber || "")}</span>
      <p>${escapeHtml(step.title || "")}</p>
      <small>${escapeHtml(step.description || "")}</small>
    </div>
  `;
}

function renderHomepage(data = {}) {
  const homepage = data.homepage || {};
  const siteSettings = data.siteSettings || {};

  const hero = homepage.heroSection || {};
  const trust = homepage.trustStrip || {};
  const quoteBand = homepage.quoteBand || {};
  const featured = homepage.featuredWorkSection || {};
  const reviews = homepage.reviewsSection || {};
  const process = homepage.processSection || {};
  const quote = homepage.quoteRequestSection || {};
  const instagram = homepage.instagramSection || {};

  const reviewList = [
    reviews.review1,
    reviews.review2,
    reviews.review3,
    reviews.review4,
    reviews.review5,
    reviews.review6,
  ].filter(Boolean);

  const processSteps = [
    process.step1,
    process.step2,
    process.step3,
    process.step4,
  ].filter(Boolean);

  const body = `
      <section class="hero carousel-hero">
        <div class="hero-carousel-track" aria-hidden="true">
          ${renderHeroImage(
            hero.heroImage1,
            0,
            "Calacatta Prestige (Header Photo).avif"
          )}
          ${renderHeroImage(hero.heroImage2, 1, "IMG_1415.avif")}
          ${renderHeroImage(hero.heroImage3, 2, "IMG_1563.avif")}
        </div>

        <div class="hero-content">
          <p class="eyebrow">${escapeHtml(hero.eyebrow || "Natural Stoneworks")}</p>
          <h1>${escapeHtml(
            hero.headline || "Stonework that feels designed, not just installed."
          )}</h1>
          <p class="hero-copy">
            ${escapeHtml(
              hero.description ||
                "Custom countertops, vanities, fireplaces, outdoor living spaces, and specialty stonework for homeowners, builders, and designers across Central Pennsylvania."
            )}
          </p>
          <div class="hero-actions">
            <a href="${escapeHtml(hero.primaryButtonLink || "#quote")}" class="primary-btn">${escapeHtml(
              hero.primaryButtonText || "Start Your Project"
            )}</a>
            <a href="${escapeHtml(hero.secondaryButtonLink || "work.html")}" class="secondary-btn">${escapeHtml(
              hero.secondaryButtonText || "View Our Work"
            )}</a>
          </div>
        </div>

        <div class="hero-carousel-controls" aria-label="Hero image carousel controls">
          <button class="carousel-dot active" type="button" aria-label="Show slide 1"></button>
          <button class="carousel-dot" type="button" aria-label="Show slide 2"></button>
          <button class="carousel-dot" type="button" aria-label="Show slide 3"></button>
        </div>
      </section>

      <section class="trust-strip">
        ${renderTrustItem(trust.trustItem1)}
        ${renderTrustItem(trust.trustItem2)}
        ${renderTrustItem(trust.trustItem3)}
      </section>

      <section class="quote-band">
        <p>“${escapeHtml(quoteBand.quoteText || "The only corners we cut are on your stone.")}”</p>
      </section>

      <section class="section soft" id="work">
        <div class="section-intro">
          <p class="eyebrow">${escapeHtml(featured.eyebrow || "Featured Work")}</p>
          <h2>${escapeHtml(featured.headline || "See what the right stone can do.")}</h2>
        </div>

        <div class="featured-work-grid">
          ${renderFeaturedProject(featured.featuredProject1, "large")}
          <div class="home-featured-secondary">
            ${renderFeaturedProject(featured.featuredProject2)}
            ${renderFeaturedProject(featured.featuredProject3)}
          </div>
        </div>

        <div class="button-row">
          <a href="${escapeHtml(featured.buttonLink || "work.html")}" class="secondary-btn">${escapeHtml(
            featured.buttonText || "View Full Portfolio"
          )}</a>
        </div>
      </section>

      <section id="reviews" class="section reviews-stack dark-alt">
        <div class="section-intro">
          <p class="eyebrow">${escapeHtml(reviews.eyebrow || "Customer Reviews")}</p>
          <h2>${escapeHtml(
            reviews.headline || "Trusted by homeowners, builders, and designers."
          )}</h2>
        </div>

        <div class="mobile-review-carousel">
          <button class="review-arrow" type="button" data-review-control="prev" aria-label="Previous review">‹</button>

          <article class="mobile-review-card">
            <p class="review-stars">${escapeHtml(stars(reviewList[0]?.stars || 5))}</p>
            <blockquote id="featuredReviewText">${escapeHtml(reviewList[0]?.reviewText || "")}</blockquote>
            <span id="featuredReviewName">${escapeHtml(reviewList[0]?.customerName || "")}</span>
          </article>

          <button class="review-arrow" type="button" data-review-control="next" aria-label="Next review">›</button>
        </div>

        <div class="review-cta-row">
          <a
            href="${escapeHtml(reviews.googleReviewsUrl || "https://share.google/FhZv35hsOe68nv02q")}"
            class="secondary-btn"
            target="_blank"
            rel="noopener"
          >
            ${escapeHtml(reviews.googleReviewsButtonText || "Read More Google Reviews")}
          </a>
        </div>

        <div class="review-grid expanded">
          ${reviewList.map(renderReview).join("")}
        </div>

        <div class="review-desktop-cta">
          <a
            href="${escapeHtml(reviews.googleReviewsUrl || "https://share.google/FhZv35hsOe68nv02q")}"
            class="secondary-btn"
            target="_blank"
            rel="noopener"
          >
            ${escapeHtml(reviews.googleReviewsButtonText || "View More Google Reviews")}
          </a>
        </div>
      </section>

      <section class="section soft">
        <div class="section-intro narrow">
          <p class="eyebrow">${escapeHtml(process.eyebrow || "Process")}</p>
          <h2>${escapeHtml(process.headline || "A clear path from idea to installation.")}</h2>
        </div>

        <div class="process-line">
          ${processSteps.map(renderProcessStep).join("")}
        </div>

        <div class="button-row">
          <a href="${escapeHtml(process.buttonLink || "process.html")}" class="secondary-btn">${escapeHtml(
            process.buttonText || "See Full Process"
          )}</a>
        </div>
      </section>

      <section id="quote" class="quote-section">
        <div class="quote-copy">
          <p class="eyebrow">${escapeHtml(quote.eyebrow || "Request a quote")}</p>
          <h2>${escapeHtml(quote.headline || "Tell us about your countertop project.")}</h2>
          <p>
            ${escapeHtml(
              quote.description ||
                "Share the details about your project, materials, and timeline — our team will follow up within one business day."
            )}
          </p>
          <div class="next-steps">
            <h3>${escapeHtml(quote.nextStepsHeading || "What happens next")}</h3>
            <ol>
              <li>${escapeHtml(quote.nextStep1 || "We review your project details and attached photos/plans.")}</li>
              <li>${escapeHtml(quote.nextStep2 || "Our estimator will be in touch via email with your quote.")}</li>
              <li>${escapeHtml(
                quote.nextStep3 ||
                  "Once a 50% deposit is received, our team will be in touch via email regarding scheduling."
              )}</li>
            </ol>
          </div>
        </div>

        <!-- Existing quote form stays hardcoded for reliability -->
        ${require("fs").readFileSync("index.html", "utf8").match(/<form class="quote-form"[\s\S]*?<\/form>/)?.[0] || ""}
      </section>

      <section class="instagram-section">
        <div class="instagram-header">
          <div>
            <p class="eyebrow">${escapeHtml(instagram.eyebrow || "Instagram")}</p>
            <h2>${escapeHtml(instagram.headline || "Our Latest Installations")}</h2>
          </div>
          <a
            class="instagram-btn"
            href="${escapeHtml(instagram.instagramUrl || "https://www.instagram.com/natural_stoneworks/")}"
            target="_blank"
            rel="noopener"
          >
            ${escapeHtml(instagram.buttonText || "Follow Us")}
          </a>
        </div>
        <div class="instagram-widget-wrapper">
          <script src="https://cdn.lightwidget.com/widgets/lightwidget.js"></script>
          <iframe
            src="https://cdn.lightwidget.com/widgets/a0f315bfaaa852ee8ad856aad5f8f44c.html"
            scrolling="no"
            allowtransparency="true"
            class="lightwidget-widget"
            style="width:100%;border:0;overflow:hidden;"
          ></iframe>
        </div>
      </section>
  `;

  return renderPage({
    title:
      "Custom Granite, Quartz & Stone Countertops in Lancaster, PA | Natural Stoneworks",
    description:
      "Natural Stoneworks provides custom countertops, vanities, fireplaces, outdoor living spaces, and specialty stonework for homeowners, builders, and designers across Central Pennsylvania.",
    body,
    siteSettings,
    quoteHref: "#quote",
  });
}

module.exports = {
  renderHomepage,
};