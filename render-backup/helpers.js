function escapeHtml(value = "") {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }
  
  function safe(value, fallback = "") {
    return value ?? fallback;
  }
  
  function imageUrl(imageObject, fallback = "") {
    return imageObject?.url || fallback;
  }
  
  function stars(count = 5) {
    return "★".repeat(Number(count || 5));
  }
  
  module.exports = {
    escapeHtml,
    safe,
    imageUrl,
    stars,
  };