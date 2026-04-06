const express = require('express');
const router = express.Router();
const ytDlp = require('../utils/yt-dlp');

// @route   POST /api/download/info
// @desc    Get video info and available formats
router.post('/info', async (req, res) => {
  try {
    const { url } = req.body;
    
    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    // Basic URL validation
    try {
      new URL(url);
    } catch (err) {
      return res.status(400).json({ error: 'Invalid URL format' });
    }

    const info = await ytDlp.getVideoInfo(url);
    
    res.json({
      success: true,
      data: info
    });
  } catch (error) {
    console.error('Info fetching error:', error.message);
    res.status(500).json({ 
      error: 'Failed to fetch video information',
      details: error.message 
    });
  }
});

// @route   GET /api/download/file
// @desc    Stream the file right to the client
router.get('/file', (req, res) => {
  const { url, format } = req.query;

  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  // Set the correct file format extension based on user selection
  const ext = (format === 'mp3' || format === 'audio') ? 'm4a' : 'mp4';
  const contentType = ext === 'm4a' ? 'audio/x-m4a' : 'video/mp4';
  
  res.setHeader('Content-Disposition', `attachment; filename="download.${ext}"`);
  
  try {
    // ytDlp stream creates a stream that we pipe into res
    const stream = ytDlp.downloadStream(url, format);
    
    res.setHeader('Content-Type', contentType);
    
    stream.pipe(res);
    
    stream.on('error', (err) => {
      console.error('Stream error:', err);
      if (!res.headersSent) {
        res.status(500).send('Streaming error');
      } else {
        res.end();
      }
    });
  } catch (error) {
    console.error('Download error:', error.message);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Failed to download file' });
    }
  }
});

module.exports = router;
