import React, { useState } from 'react';
import { Download, Clock, Video, Music, Check, ArrowDownCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const VideoPreview = ({ info }) => {
  const [downloadingFormat, setDownloadingFormat] = useState(null);
  const [videoQuality, setVideoQuality] = useState('mp4');

  const formatDuration = (seconds) => {
    if (!seconds) return 'Unknown';
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (h > 0) return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleDownload = (formatCategory) => {
    toast.success(`Starting download: ${formatCategory}`);
    setDownloadingFormat(formatCategory);
    
    // Instead of blob fetching via fetch(), we can do an implicit download by opening the window
    // OR we create an anchor tag
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const dlUrl = `${apiUrl}/api/download/file?url=${encodeURIComponent(info.id)}&format=${formatCategory}`;
    
    const a = document.createElement('a');
    a.href = dlUrl;
    a.download = '';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    setTimeout(() => {
      setDownloadingFormat(null);
    }, 3000);
  };

  return (
    <div className="w-full max-w-4xl glass-panel relative z-20 rounded-[2.5rem] p-6 flex flex-col md:flex-row gap-8 mt-12 animate-in fade-in slide-in-from-bottom-10 duration-[800ms] ease-out border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
      
      {/* Thumbnail */}
      <div className="w-full md:w-1/2 relative group overflow-hidden rounded-[2rem] aspect-video bg-black/40 shadow-inner">
        {info.thumbnail ? (
          <img 
            src={info.thumbnail} 
            alt={info.title} 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-textMuted">No Thumbnail</div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-80" />
        <div className="absolute bottom-3 right-3 bg-white/10 backdrop-blur-md border border-white/20 text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5 font-mono shadow-lg text-white font-medium">
          <Clock size={14} />
          {formatDuration(info.duration)}
        </div>
      </div>

      {/* Info & Actions */}
      <div className="flex-1 flex flex-col justify-between text-left gap-6">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <span className="px-3 py-1 text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-primary/20 to-secondary/20 border border-white/10 rounded-full text-white drop-shadow-md">
              {info.extractor_key || 'Source'}
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold line-clamp-3 leading-snug drop-shadow-md">{info.title}</h2>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-center mb-1">
            <p className="text-sm text-textMuted/80 font-medium tracking-wide uppercase">Choose format & quality:</p>
            <select 
              value={videoQuality}
              onChange={(e) => setVideoQuality(e.target.value)}
              className="bg-white/5 border border-white/20 rounded-lg text-xs px-3 py-1.5 text-white outline-none focus:border-primary/50 font-medium"
            >
              <option value="mp4" className="bg-[#1a1a2e]">Auto (Highest)</option>
              <option value="res-1080" className="bg-[#1a1a2e]">1080p</option>
              <option value="res-720" className="bg-[#1a1a2e]">720p</option>
              <option value="res-480" className="bg-[#1a1a2e]">480p</option>
              <option value="res-360" className="bg-[#1a1a2e]">360p</option>
            </select>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {/* Best Video */}
            <button 
              onClick={() => handleDownload(videoQuality)}
              disabled={!!downloadingFormat}
              className="flex items-center justify-between p-4 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-primary/60 transition-all duration-300 group shadow-[0_4px_20px_rgba(0,0,0,0.2)] hover:shadow-[0_0_25px_rgba(255,46,147,0.4)] active:scale-95"
            >
              <div className="flex items-center gap-4">
                <div className="p-2.5 bg-gradient-to-br from-primary/20 to-primary/10 border border-primary/30 rounded-xl text-primary group-hover:scale-110 transition-transform">
                  <Video size={22} />
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-bold text-sm text-white group-hover:text-primary transition-colors">Video (HD)</span>
                  <span className="text-[11px] text-textMuted uppercase tracking-wider">MP4 Format</span>
                </div>
              </div>
              {downloadingFormat === videoQuality ? <ArrowDownCircle className="animate-bounce text-primary drop-shadow-[0_0_8px_rgba(255,46,147,0.8)]" size={24} /> : <Download size={20} className="text-textMuted group-hover:text-primary transition-colors" />}
            </button>

            {/* Audio Only */}
            <button 
              onClick={() => handleDownload('mp3')}
              disabled={!!downloadingFormat}
              className="flex items-center justify-between p-4 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-secondary/60 transition-all duration-300 group shadow-[0_4px_20px_rgba(0,0,0,0.2)] hover:shadow-[0_0_25px_rgba(0,229,255,0.4)] active:scale-95"
            >
              <div className="flex items-center gap-4">
                <div className="p-2.5 bg-gradient-to-br from-secondary/20 to-secondary/10 border border-secondary/30 rounded-xl text-secondary group-hover:scale-110 transition-transform">
                  <Music size={22} />
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-bold text-sm text-white group-hover:text-secondary transition-colors">Audio Only</span>
                  <span className="text-[11px] text-textMuted uppercase tracking-wider">MP3/M4A Format</span>
                </div>
              </div>
              {downloadingFormat === 'mp3' ? <ArrowDownCircle className="animate-bounce text-secondary drop-shadow-[0_0_8px_rgba(0,229,255,0.8)]" size={24} /> : <Download size={20} className="text-textMuted group-hover:text-secondary transition-colors" />}
            </button>
          </div>
          
        </div>
      </div>

    </div>
  );
};

export default VideoPreview;
