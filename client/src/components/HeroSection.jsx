import React, { useState } from 'react';
import { Search, Loader2, ClipboardType } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';

const HeroSection = ({ onInfoFetched }) => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchInfo = async (submittedUrl) => {
    if (!submittedUrl) {
      toast.error('Please enter a valid URL');
      return;
    }

    setLoading(true);
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await axios.post(`${apiUrl}/api/download/info`, { url: submittedUrl });
      if (response.data.success) {
        onInfoFetched(response.data.data);
      } else {
        toast.error('Failed to fetch info');
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.error || 'Could not fetch video info. Ensure the link is correct and public.');
    } finally {
      setLoading(false);
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text.startsWith('http')) {
        setUrl(text);
        toast.success('Pasted from clipboard!');
      } else {
        toast.error('Clipboard does not contain a valid URL');
      }
    } catch (err) {
      toast.error('Failed to read clipboard permissions');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchInfo(url);
  };

  return (
    <div className="w-full max-w-3xl mt-8 relative z-20">
      <form onSubmit={handleSubmit} className="relative group">
        
        {/* Glow Effect around input */}
        <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-secondary rounded-3xl blur-md opacity-30 group-hover:opacity-50 transition duration-700 animate-gradient"></div>
        
        <div className="relative glass-input rounded-3xl p-2 flex items-center gap-3">
          
          <button 
            type="button"
            onClick={handlePaste}
            className="p-3 text-textMuted hover:text-white transition-all duration-300 rounded-2xl hover:bg-white/10 active:scale-95 text-xs flex flex-col items-center justify-center gap-1 min-w-[70px] group-hover:text-white/80"
            title="Paste"
          >
            <ClipboardType size={22} className="opacity-80 group-hover:opacity-100 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all" />
            Paste
          </button>

          <input
            type="url"
            className="flex-1 bg-transparent border-none outline-none text-xl px-3 placeholder:text-textMuted/40 text-white w-full placeholder:font-light focus:placeholder:opacity-30 transition-all font-medium"
            placeholder="Paste YouTube, Instagram or FB link here..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
            disabled={loading}
          />
          
          <button
            type="submit"
            disabled={loading}
            className="bg-white text-background hover:bg-primaryHov hover:text-white shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_25px_rgba(255,46,147,0.5)] font-bold py-4 px-8 rounded-2xl transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[140px] text-lg overflow-hidden relative isolate"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] hover:translate-x-[100%] transition-transform duration-1000 ease-out z-[-1]" />
            {loading ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              <>
                <Search className="w-6 h-6 mr-2" strokeWidth={3} />
                Fetch
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default HeroSection;
