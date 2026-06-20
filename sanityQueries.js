const homepageQuery = `
{
  "siteSettings": *[_type == "siteSettings"][0]{
    branding{
      headerLogo{altText, "url": image.asset->url},
      footerLogo{altText, "url": image.asset->url}
    },
    businessInformation,
    socialMedia,
    interiorPageHero{
      altText,
      "url": backgroundImage.asset->url
    }
  },
  "homepage": *[_type == "homepage"][0]{
    heroSection{
      ...,
      heroImage1{altText, cropPosition, "url": image.asset->url},
      heroImage2{altText, cropPosition, "url": image.asset->url},
      heroImage3{altText, cropPosition, "url": image.asset->url}
    },
    trustStrip,
    quoteBand,
    featuredWorkSection{
      ...,
      featuredProject1{..., projectImage{altText, cropPosition, "url": image.asset->url}},
      featuredProject2{..., projectImage{altText, cropPosition, "url": image.asset->url}},
      featuredProject3{..., projectImage{altText, cropPosition, "url": image.asset->url}}
    },
    reviewsSection,
    processSection,
    quoteRequestSection,
    instagramSection
  }
}
`;

module.exports = {
  homepageQuery,
};
const aboutQuery = `
{
  "siteSettings": *[_type == "siteSettings"][0]{
    branding{
      headerLogo{altText, "url": image.asset->url},
      footerLogo{altText, "url": image.asset->url}
    },
    businessInformation,
    socialMedia,
    interiorPageHero{
      altText,
      "url": backgroundImage.asset->url
    }
  },
  "about": *[_type == "about"][0]{
    heroSection,
    quoteBand,
    ourStorySection,
    capabilitiesSection,
    showroomSection{
      ...,
      showroomImage{
        altText,
        "url": image.asset->url
      }
    }
  }
}
`;

module.exports = {
  homepageQuery,
  aboutQuery,
};
