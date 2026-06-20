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


const materialsQuery = `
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
  "material": *[_type == "material"][0]{
    heroSection,
    materialGuideSection{
      ...,
      materials[]{
        ...,
        "poulticePdfUrl": poulticePdf.asset->url
      }
    }
  }
}
`;


const processQuery = `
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
  "process": *[_type == "process"][0]{
    heroSection,
    howItWorksSection,
    beforeTemplatingSection{
      ...,
      card4{
        ...,
        "prepGuidePdfUrl": prepGuidePdf.asset->url
      }
    },
    faqSection
  }
}
`;


const workQuery = `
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
  "project": *[_type == "project"][0]{
    heroSection,
    portfolioProjects[]{
      projectTitle,
      attributionName,
      attributionUrl,
      photographerName,
      photographerUrl,
      altText,
      cropPosition,
      "url": image.asset->url
    }
  }
}
`;


const serviceAreaQuery = `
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
  "serviceArea": *[_type == "serviceArea"][0]{
    heroSection,
    whereWeWorkSection
  }
}
`;


const careSheetsQuery = `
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
  "careSheets": *[_type == "careSheets"][0]{
    heroSection,
    careGuidesSection{
      careGuides[]{
        ...,
        "careSheetPdfUrl": careSheetPdf.asset->url
      }
    },
    faqSection
  }
}
`;


const serviceRequestQuery = `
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
  "serviceRequest": *[_type == "serviceRequest"][0]{
    heroSection,
    importantNoticeSection{
      ...,
      "poulticePdfUrl": poulticePdf.asset->url
    },
    formContent
  }
}
`;

module.exports = {
  homepageQuery,
  aboutQuery,
  materialsQuery,
  processQuery,
  workQuery,
  serviceAreaQuery,
  careSheetsQuery,
  serviceRequestQuery,
};
