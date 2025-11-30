import React, { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { WEDDING_VIDEOS } from '../constants';
import { getFavorites, toggleFavorite } from '../services/storage';
import VideoCard from '../components/VideoCard';

const Favorites: React.FC = () => {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  const handleToggleFav = (id: string) => {
    const updated = toggleFavorite(id);
    setFavorites(updated);
  };

  const favVideos = WEDDING_VIDEOS.filter(v => favorites.includes(v.id));

  return (
    <div className="min-h-screen pt-24 px-4 pb-24 max-w-7xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <Heart className="text-wedding-red fill-current" size={32} />
        <h1 className="text-4xl font-serif font-bold text-wedding-red">Your Favourites</h1>
      </div>

      {favVideos.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-xl shadow-inner">
           <div className="bg-red-50 p-6 rounded-full mb-4">
             <Heart size={48} className="text-wedding-red/40" />
           </div>
           <h2 className="text-2xl font-serif text-gray-700 mb-2">No favourites yet</h2>
           <p className="text-gray-500">Mark videos with the heart icon to save them here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {favVideos.map((video) => (
            <VideoCard 
              key={video.id} 
              video={video} 
              isFav={true}
              onToggleFav={handleToggleFav}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;