import React, { useState, useEffect } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { DownloadCloud, Sun, Moon } from 'lucide-react';
import HeroSection from './components/HeroSection';
import VideoPreview from './components/VideoPreview';
import History from './components/History';

function App() {
  const [videoInfo, setVideoInfo] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('downloadHistory');
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  const addToHistory = (info) => {
    const updated = [info, ...history.filter(item => item.id !== info.id)].slice(0, 10);
    setHistory(updated);
    localStorage.setItem('downloadHistory', JSON.stringify(updated));
  };

  const handleInfoFetched = (info) => {
    setVideoInfo(info);
    addToHistory(info);
    toast.success('Video format info loaded!');
  };

  return (
    <div className="min-h-screen flex flex-col items-center pt-24 pb-12 px-4 relative overflow-hidden">
      {/* Dynamic Background Glowing Orbs */}
      <div className="absolute top-[5%] left-[10%] w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] bg-primary/20 rounded-full blur-[150px] pointer-events-none animate-float" />
      <div className="absolute bottom-[10%] right-[5%] w-[50vw] h-[50vw] max-w-[500px] max-h-[500px] bg-secondary/20 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute top-[40%] left-[40%] w-[40vw] h-[40vw] max-w-[400px] max-h-[400px] bg-accent/20 rounded-full blur-[120px] pointer-events-none delay-1000 animate-float" />

      <Toaster position="top-center" toastOptions={{
        style: {
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          color: '#fff',
        },
      }} />

      <div className="z-10 w-full max-w-4xl flex flex-col items-center gap-12 text-center">
        
        {/* Header */}
        <header className="flex flex-col items-center gap-6 mt-4 relative">
          <div className="p-5 bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-md border border-white/10 rounded-3xl shadow-2xl relative shadow-primary/20 group">
            <div className="absolute inset-0 bg-white/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <DownloadCloud className="w-14 h-14 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
            Universal <span className="bg-[length:200%_200%] bg-gradient-to-r from-primary via-secondary to-primary text-transparent bg-clip-text animate-gradient drop-shadow-sm">Downloader</span>
          </h1>
          <p className="text-textMuted text-lg md:text-xl max-w-2xl font-light">
            Download your favorite videos and audio from YouTube, Instagram, and Facebook in the highest quality instantly.
          </p>
        </header>

        {/* URL Input & Hero */}
        <HeroSection onInfoFetched={handleInfoFetched} />

        {/* Video Preview */}
        {videoInfo && <VideoPreview info={videoInfo} />}

        {/* Downloads History */}
        {history.length > 0 && <History history={history} onSelectVideo={(info) => {
          setVideoInfo(info);
          window.scrollTo({ top: 300, behavior: 'smooth' });
        }} />}

      </div>
    </div>
  );
}

export default App;
