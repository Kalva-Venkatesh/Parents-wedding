import React from 'react';
import { Play, Heart, Clock } from 'lucide-react';
import { Video } from '../types';
import { Link } from 'react-router-dom';

interface VideoCardProps {
  video: Video;
  isFav: boolean;
  onToggleFav: (id: string) => void;
}

const VideoCard: React.FC<VideoCardProps> = ({ video, isFav, onToggleFav }) => {
  return (
    <div className="group relative bg-white rounded-xl overflow-hidden shadow-lg border border-wedding-gold/30 hover:shadow-2xl hover:border-wedding-gold transition-all duration-300 transform hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={video.thumbnail} 
          alt={video.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-300" />
        
        {/* Play Button Overlay */}
        <Link 
          to={`/player/${video.id}`}
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <div className="bg-wedding-red/90 text-wedding-gold p-4 rounded-full shadow-xl transform scale-75 group-hover:scale-100 transition-transform">
            <Play fill="currentColor" size={24} />
          </div>
        </Link>

        {/* Ritual Tag */}
        <div className="absolute top-3 left-3 bg-wedding-maroon/90 text-white text-xs px-3 py-1 rounded-full uppercase tracking-wider font-semibold shadow-md">
          {video.ritual}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 bg-gradient-to-b from-wedding-cream to-white">
        <div className="flex justify-between items-start mb-2">
          <Link to={`/player/${video.id}`} className="flex-1">
            <h3 className="font-serif text-lg font-bold text-wedding-red leading-tight group-hover:text-wedding-maroon transition-colors">
              {video.title}
            </h3>
          </Link>
          <button 
            onClick={(e) => {
              e.preventDefault();
              onToggleFav(video.id);
            }}
            className={`p-2 rounded-full transition-colors ${isFav ? 'text-wedding-red bg-red-100' : 'text-gray-400 hover:text-wedding-red hover:bg-gray-100'}`}
          >
            <Heart size={20} fill={isFav ? "currentColor" : "none"} />
          </button>
        </div>
        
        <p className="text-gray-600 text-sm line-clamp-2 mb-3 font-sans">
          {video.description}
        </p>

        <div className="flex items-center text-gray-500 text-xs font-medium border-t border-wedding-gold/20 pt-3">
            <Clock size={14} className="mr-1" />
            <span>{video.duration || 'Variable'}</span>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;