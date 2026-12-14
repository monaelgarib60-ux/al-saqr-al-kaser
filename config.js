
const SAQR_CONFIG = {
  name: "الصقر الكاسر",
  version: "1.0.0",
  language: "ar",
  direction: "rtl",

  platform: "TikTok",

  defaultTargets: {
    likes: 30,
    views: 1000,
    followers: 10
  },

  features: {
    videoTracking: true,
    dailyTargets: true,
    statistics: true,
    localStorage: true
  }
};

if (typeof window !== "undefined") {
  window.SAQR_CONFIG = SAQR_CONFIG;
}
