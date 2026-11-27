// Free stock footage (Mixkit License) streamed straight from mixkit.co.
// Drop your own files into /public/videos and point these at them if you prefer.
const mk = (id: number, q = 720) => `https://assets.mixkit.co/videos/${id}/${id}-${q}.mp4`;

export const media = {
  // Background of the welcome intro
  introVideo: mk(49878), // big city at night, aerial
  // Behind the hero section
  heroVideo: mk(46635), // programming & coding
  // Frames on the 3D film roll (video textures, fallback to generated art)
  filmVideos: [mk(50748, 360), mk(9757, 360), mk(31510, 360), mk(42048, 360), mk(23282, 360), mk(31497, 360)],
  // Background music. Put "timeless.mp3" in /public/music to play the local file.
  // If the file is missing, the dock falls back to the official YouTube video.
  music: {
    title: "Timeless",
    artist: "The Weeknd & Playboi Carti",
    localSrc: "/music/timeless.mp3",
    youtubeId: "5EpyN_6dqyk",
  },
};
