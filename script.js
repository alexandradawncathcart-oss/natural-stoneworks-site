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

  successMessage.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });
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

function setupSubmitterConditionalFields({
  formId,
  selectId,
  homeownerSelector,
  businessSelector,
  jobNameId,
  companyNameId,
}) {
  const form = document.getElementById(formId);
  const select = document.getElementById(selectId);

  if (!form || !select) return;

  const homeownerFields = form.querySelectorAll(homeownerSelector);
  const businessFields = form.querySelectorAll(businessSelector);
  const fullNameInputs = form.querySelectorAll('input[name="fullName"]');

  const jobNameInput = document.getElementById(jobNameId);
  const companyNameInput = document.getElementById(companyNameId);

  function updateFields() {
    const isHomeowner = select.value === "Homeowner";
    const isBusiness =
      select.value === "Contractor" || select.value === "Designer";

    homeownerFields.forEach((field) => {
      field.style.display = isHomeowner ? "block" : "none";
    });

    businessFields.forEach((field) => {
      field.style.display = isBusiness ? "block" : "none";
    });

    fullNameInputs.forEach((input) => {
      const isVisible = input.closest("label").style.display !== "none";
      input.required = isVisible;
      if (!isVisible) input.value = "";
    });

    if (jobNameInput) {
      jobNameInput.required = isBusiness;
      if (!isBusiness) jobNameInput.value = "";
    }

    if (companyNameInput) {
      companyNameInput.required = isBusiness;
      if (!isBusiness) companyNameInput.value = "";
    }
  }

  select.addEventListener("change", updateFields);
  updateFields();
}

setupSubmitterConditionalFields({
  formId: "quoteForm",
  selectId: "quoteSubmitterType",
  homeownerSelector: ".homeowner-only",
  businessSelector: ".business-only",
  jobNameId: "quoteJobName",
  companyNameId: "quoteCompanyName",
});

setupSubmitterConditionalFields({
  formId: "serviceRequestForm",
  selectId: "serviceSubmitterType",
  homeownerSelector: ".service-homeowner-only",
  businessSelector: ".service-business-only",
  jobNameId: "serviceJobName",
  companyNameId: "serviceCompanyName",
});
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
    quote: `“Our experience from beginning to end was great!!! Tiffany provided excellent guidance, and her pleasing personality made our experience enjoyable. Harold's and Rick's knowledge and skill in their trades made the countertop and tile installations seamless. We love our new kitchen and look forward to working with this team for future projects.”`,
    name: "Debra Long",
  },
  {
    quote: `“Everyone at Natural Stoneworks was great to work with, and we are absolutely thrilled with the results! We had a unique vision for our house, and they helped locate a specific type of stone, they were patient with us as we weighed our options, and they communicated well regarding the process, the schedule, costs, etc. The template and install was done on schedule, and the installers were very professional and careful.”`,
    name: "J Thatcher",
  },
  {
    quote: `“Love, love 💕 the new Quartz countertops, that natural stonework put in and the subway tile backsplash!! My white kitchen is so cheerful and looks brighter and bigger!! The Whole process with them was seamless!!”`,
    name: "Dawn Hubler",
  },
  {
    quote: `“We recently had our 20 year old kitchen updated. The Team at Natural Stoneworks did our countertops and backsplash! We couldn’t be happier with the end result. The entire process was flawless.”`,
    name: "Chrissy Krackow",
  },
  {
    quote: `“As the saying goes, “a picture is worth a thousand words!” The Natural Stoneworks team hit it out of the park. Our experience from day one was outstanding.”`,
    name: "Delbert Turman",
  },
  {
    quote: `“Excellent craftsmanship and first rate customer service. The selection at the showroom is vast, and we were able to find exactly what we were looking for.”`,
    name: "Scott Frye",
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
