import React, { useState, useEffect } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { WEDDING_VIDEOS } from '../constants';
import VideoCard from '../components/VideoCard';
import { getFavorites, toggleFavorite } from '../services/storage';

const Rituals: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);

  // Load favorites on mount
  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  const handleToggleFav = (id: string) => {
    const updated = toggleFavorite(id);
    setFavorites(updated);
  };

  const filteredVideos = WEDDING_VIDEOS.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          video.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="min-h-screen pt-24 pb-24 px-4 md:px-8 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-serif font-bold text-wedding-red mb-2">Wedding Videos</h1>
        <p className="text-gray-600 italic">Relive the sacred moments of Gopal & Venkatalakshmi</p>
      </div>

      {/* Search */}
      <div className="mb-10 max-w-md mx-auto relative">
          <input 
            type="text"
            placeholder="Search videos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-full border-2 border-wedding-gold/30 focus:border-wedding-gold focus:outline-none bg-white shadow-sm transition-all"
          />
          <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
          {searchTerm && (
            <button 
                onClick={() => setSearchTerm('')}
                className="absolute right-4 top-3.5 text-gray-400 hover:text-wedding-red"
            >
                <X size={18} />
            </button>
          )}
      </div>

      {/* Video Grid */}
      {filteredVideos.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVideos.map((video) => (
            <VideoCard 
              key={video.id} 
              video={video} 
              isFav={favorites.includes(video.id)}
              onToggleFav={handleToggleFav}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white/50 rounded-xl border border-dashed border-wedding-gold">
          <Filter className="mx-auto text-wedding-maroon/30 mb-4" size={48} />
          <h3 className="text-xl font-serif text-gray-600">No videos found</h3>
        </div>
      )}
    </div>
  );
};

export default Rituals;