// 活動資訊與 Google Sheets 網址設定
window.APP_CONFIG = {
  EVENT_DATE: "2026-12-15(二) 18:30",
  EVENT_LOCATION: "精藤大會議室",
  EVENT_ASSEMBLY: "活動前提供晚餐，請準時集合報到",
  GOOGLE_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbzx9-4v2HvQXsvcImR9EIQHEcmKsUv4cFNE2qb-ry98MCwINZJvcvLj9QNghDjdXSSz/exec"
};
document.addEventListener("DOMContentLoaded", () => {
  const c = window.APP_CONFIG;
  document.getElementById("eventDate").textContent = c.EVENT_DATE;
  document.getElementById("eventLocation").textContent = c.EVENT_LOCATION;
  document.getElementById("eventAssembly").textContent = c.EVENT_ASSEMBLY;
});
