const youtubedl = require('youtube-dl-exec');

/**
 * Get video metadata and available formats
 * @param {string} url - The video URL (YouTube, Instagram, etc)
 * @returns {Promise<Object>}
 */
const getVideoInfo = async (url) => {
  try {
    const rawInfo = await youtubedl(url, {
      dumpJson: true,
      noWarnings: true,
      noCallHome: true,
      noCheckCertificate: true,
      preferFreeFormats: true,
      youtubeSkipDashManifest: true
    });
    
    // Parse info for client
    // We filter out audio-only or video-only formats unless necessary, 
    // or just pass them back formatted nicely.
    
    const formats = rawInfo.formats
      .filter((f) => f.format_note || f.resolution)
      .map((f) => ({
        format_id: f.format_id,
        ext: f.ext,
        resolution: f.resolution,
        filesize: f.filesize || f.filesize_approx,
        vcodec: f.vcodec !== 'none' ? f.vcodec : null,
        acodec: f.acodec !== 'none' ? f.acodec : null,
        has_video: f.vcodec !== 'none',
        has_audio: f.acodec !== 'none'
      }));

    return {
      id: rawInfo.id,
      title: rawInfo.title,
      thumbnail: rawInfo.thumbnail,
      duration: rawInfo.duration,
      extractor_key: rawInfo.extractor_key,
      formats: formats
    };
  } catch (err) {
    throw err;
  }
};

/**
 * Stream a specific format or best format for a URL
 * @param {string} url - The video URL
 * @param {string} format - The format specifier, e.g., 'best', 'mp4', 'bestaudio', or a specific format_id
 * @returns {import('child_process').ReadableStream}
 */
const downloadStream = (url, format = 'best') => {
  let formatArg = 'best';
  if (format === 'mp4') {
    // When outputting to stdout (-o -), yt-dlp CANNOT merge separate 'video' + 'audio' streams smoothly without downloading files first.
    // Specifying 'best' guarantees the highest quality PRE-MERGED format (video AND audio together).
    formatArg = 'best';
  } else if (format === 'mp3' || format === 'audio') {
    formatArg = 'bestaudio/best';
  } else if (format && format.startsWith('res-')) {
    const res = format.split('-')[1];
    // Fallback to 'best' if the requested resolution pre-merged is not available
    formatArg = `best[height<=${res}]/best`;
  } else if (format && format !== 'best') {
    formatArg = `${format}`;
  }
  
  const ytDlpProcess = youtubedl.exec(url, {
    format: formatArg,
    output: '-', // output to stdout
    noWarnings: true,
    noCallHome: true,
    noCheckCertificate: true,
    // Add audio-specific extraction if mp3 is requested but youtube-dl-exec handles raw stream.
    // If we want true MP3, yt-dlp needs ffmpeg to convert. For streaming directly, bestaudio is often webm or m4a.
    // We'll just stream whatever 'bestaudio' provides.
  });
  
  return ytDlpProcess.stdout;
};

module.exports = {
  getVideoInfo,
  downloadStream
};
