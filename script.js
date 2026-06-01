async function submitWebsiteForm(form, endpoint, successMessage) {
  const formData = new FormData(form);

  const response = await fetch(endpoint, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Form submission failed");
  }

  successMessage.classList.add("show");
  form.reset();
  form.scrollIntoView({ behavior: "smooth", block: "center" });
}

/* Intake / Quote Form */
const quoteForm = document.getElementById("quoteForm");
const successMessage = document.getElementById("successMessage");

if (quoteForm && successMessage) {
  quoteForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    try {
      await submitWebsiteForm(quoteForm, "/api/intake", successMessage);
    } catch (error) {
      console.error(error);
      alert(
        "Something went wrong. Please call Natural Stoneworks directly at (717) 393-5818."
      );
    }
  });
}

/* Service Request Form */
const serviceRequestForm = document.getElementById("serviceRequestForm");
const serviceSuccessMessage = document.getElementById("serviceSuccessMessage");

if (serviceRequestForm && serviceSuccessMessage) {
  serviceRequestForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    try {
      await submitWebsiteForm(
        serviceRequestForm,
        "/api/service-request",
        serviceSuccessMessage
      );
    } catch (error) {
      console.error(error);
      alert(
        "Something went wrong. Please call Natural Stoneworks directly at (717) 393-5818."
      );
    }
  });
}

const customerTypeSelect = document.querySelector(
  'select[name="customerType"]'
);

const jobNameField = document.getElementById("jobNameField");
const jobNameInput = document.getElementById("jobNameInput");

if (customerTypeSelect && jobNameField && jobNameInput) {
  function toggleJobNameField() {
    const value = customerTypeSelect.value;

    if (value === "Builder" || value === "Designer" || value === "Contractor") {
      jobNameField.style.display = "block";
      jobNameInput.required = true;
    } else {
      jobNameField.style.display = "none";
      jobNameInput.required = false;
      jobNameInput.value = "";
    }
  }

  customerTypeSelect.addEventListener("change", toggleJobNameField);

  toggleJobNameField();
}
const heroSlides = document.querySelectorAll(".hero-slide"),
  heroDots = document.querySelectorAll(".carousel-dot");
let heroIndex = 0;
function setHeroSlide(e) {
  heroSlides.length &&
    (heroSlides.forEach((t, o) => t.classList.toggle("active", o === e)),
    heroDots.forEach((t, o) => t.classList.toggle("active", o === e)),
    (heroIndex = e));
}
heroSlides.length &&
  (heroDots.forEach((e, t) => {
    e.addEventListener("click", () => setHeroSlide(t));
    e.addEventListener(
      "touchstart",
      (e) => {
        e.preventDefault();
        setHeroSlide(t);
      },
      { passive: !1 }
    );
  }),
  setInterval(() => setHeroSlide((heroIndex + 1) % heroSlides.length), 5500));
const featuredReviewText = document.getElementById("featuredReviewText");
const featuredReviewName = document.getElementById("featuredReviewName");

const featuredReviews = [
  {
    quote: "“Beautiful work and a very smooth installation process.”",
    name: "Lancaster homeowner",
  },
  {
    quote: "“Clear communication from quote through install.”",
    name: "York renovation client",
  },
  {
    quote: "“Reliable team, clean work, and great finished product.”",
    name: "Builder partner",
  },
  {
    quote:
      "“They helped us choose the right stone and made the whole process easy.”",
    name: "Kitchen remodel client",
  },
  {
    quote: "“Professional, responsive, and the countertops look incredible.”",
    name: "Central PA homeowner",
  },
];

let featuredReviewIndex = 0;

function updateFeaturedReview() {
  if (!featuredReviewText || !featuredReviews.length) return;

  featuredReviewText.textContent = featuredReviews[featuredReviewIndex].quote;

  if (featuredReviewName) {
    featuredReviewName.textContent = featuredReviews[featuredReviewIndex].name;
  }
}

document.querySelectorAll("[data-review-control]").forEach((button) => {
  button.addEventListener("click", () => {
    const direction = button.getAttribute("data-review-control");

    featuredReviewIndex =
      direction === "next"
        ? (featuredReviewIndex + 1) % featuredReviews.length
        : (featuredReviewIndex - 1 + featuredReviews.length) %
          featuredReviews.length;

    updateFeaturedReview();
  });
});

if (featuredReviewText) {
  updateFeaturedReview();

  setInterval(() => {
    featuredReviewIndex = (featuredReviewIndex + 1) % featuredReviews.length;
    updateFeaturedReview();
  }, 6000);
}
const menuToggle = document.querySelector(".mobile-menu-toggle"),
  mobileMenuLinks = document.querySelectorAll(".mobile-menu a");
menuToggle &&
  menuToggle.addEventListener("click", () => {
    const e = document.body.classList.toggle("menu-open");
    menuToggle.setAttribute("aria-expanded", String(e));
  });
mobileMenuLinks.forEach((e) => {
  e.addEventListener("click", () => {
    document.body.classList.remove("menu-open");
    menuToggle && menuToggle.setAttribute("aria-expanded", "false");
  });
});
const otherCheckbox = document.getElementById("materials-other-checkbox");

const otherInput = document.getElementById("materials-other-input");

otherCheckbox.addEventListener("change", function () {
  if (this.checked) {
    otherInput.style.display = "block";
  } else {
    otherInput.style.display = "none";
    otherInput.value = "";
  }
});
