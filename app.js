
const SaqrApp = {
  videos: [],

  addVideo(url, targets) {
    if (!url || !url.startsWith("https://www.tiktok.com/")) {
      alert("أدخل رابط فيديو TikTok صحيح");
      return;
    }

    const video = {
      id: Date.now(),
      url: url,
      targets: {
        likes: Number(targets.likes),
        views: Number(targets.views),
        followers: Number(targets.followers)
      },
      stats: {
        likes: 0,
        views: 0,
        followers: 0
      }
    };

    this.videos.push(video);
    this.save();
    return video;
  },

  save() {
    localStorage.setItem(
      "saqrVideos",
      JSON.stringify(this.videos)
    );
  },

  load() {
    this.videos = JSON.parse(
      localStorage.getItem("saqrVideos") || "[]"
    );
  },

  getSummary() {
    return this.videos.reduce((total, video) => {
      total.likes += video.stats.likes;
      total.views += video.stats.views;
      total.followers += video.stats.followers;
      return total;
    }, {likes: 0, views: 0, followers: 0});
  }
};

SaqrApp.load();
