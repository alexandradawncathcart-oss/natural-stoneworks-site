const { createClient } = require("@sanity/client");

const sanityClient = createClient({
  projectId: "o8atq5pg",
  dataset: "production",
  apiVersion: "2025-01-01",
  useCdn: false,
});

module.exports = sanityClient;