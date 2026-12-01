// A video thumbnail shows a still from the video (same path, .jpg instead of .mp4,
// made with ffmpeg) under a play button drawn in CSS (.thumbnail-video in photo_style.css).
export const posterOf = (videoPath) => encodeURI(videoPath.replace(/\.mp4$/i, ".jpg"));
