import React from 'react';
import { History as HistoryIcon, Clock, Play } from 'lucide-react';

const History = ({ history, onSelectVideo }) => {
  if (!history || history.length === 0) return null;

  return (
    <div className="w-full max-w-4xl mt-16 text-left animate-in fade-in duration-700">
      <div className="flex items-center gap-2 mb-6 px-2 text-textLight">
        <HistoryIcon size={24} className="text-primary" />
        <h3 className="text-2xl font-bold text-white">Recent Downloads</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {history.map((item, index) => (
          <div 
            key={`${item.id}-${index}`} 
            onClick={() => onSelectVideo(item)}
            className="glass-panel p-3 rounded-2xl flex gap-4 cursor-pointer hover:-translate-y-1 hover:border-primary/30 transition-all group"
          >
            <div className="w-24 h-16 rounded-xl overflow-hidden relative shrink-0">
              <img 
                src={item.thumbnail} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <Play className="text-white opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all" size={20} fill="currentColor" />
              </div>
            </div>
            
            <div className="flex flex-col justify-center flex-1 min-w-0 pr-2">
              <h4 className="text-sm font-medium text-white truncate group-hover:text-primary transition-colors">{item.title}</h4>
              <div className="flex items-center gap-1 text-xs text-textMuted mt-1">
                <Clock size={12} />
                <span className="capitalize">{item.extractor_key}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;
