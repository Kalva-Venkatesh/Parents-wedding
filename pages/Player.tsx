import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, Heart, ExternalLink, AlertCircle } from 'lucide-react';
import { WEDDING_VIDEOS } from '../constants';
import { getFavorites, toggleFavorite } from '../services/storage';

const Player: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const video = WEDDING_VIDEOS.find(v => v.id === id);
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    if (!video) {
        navigate('/rituals');
        return;
    }
    const favs = getFavorites();
    setIsFav(favs.includes(video.id));
    window.scrollTo(0, 0);
  }, [id, video, navigate]);

  if (!video) return null;

  const handleToggleFav = () => {
    toggleFavorite(video.id);
    setIsFav(!isFav);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: video.title,
        text: `Watch ${video.title} on Vivaha`,
        url: window.location.href,
      }).catch(console.error);
    } else {
        alert("Link copied to clipboard!");
        navigator.clipboard.writeText(window.location.href);
    }
  };

  const isMega = video.url.includes('mega.nz');

  // Helper to check for Mega.nz links and convert to embed format
  const getPlayerContent = () => {
    
    if (isMega) {
      // Robust conversion for Mega.nz embed links
      let embedUrl = video.url;
      
      // Ensure we convert /file/ to /embed/
      if (embedUrl.includes('/file/')) {
         embedUrl = embedUrl.replace('/file/', '/embed/');
      } else if (embedUrl.includes('/#!')) {
         // Older format support
         embedUrl = embedUrl.replace('/#!', '/embed/#!');
      }

      return (
        <iframe 
            src={embedUrl}
            className="absolute top-0 left-0 w-full h-full bg-zinc-900"
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            title={video.title}
            referrerPolicy="origin"
        ></iframe>
      );
    }

    // Default HTML5 video player for direct links
    return (
        <video 
            className="absolute top-0 left-0 w-full h-full"
            controls
            autoPlay
            poster={video.thumbnail}
            src={video.url}
        >
            Your browser does not support the video tag.
        </video>
    );
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col md:pt-16 pb-safe">
      
      {/* Back Button (Mobile Overlay) */}
      <div className="absolute top-4 left-4 z-20 md:hidden">
        <Link to="/rituals" className="bg-black/50 p-2 rounded-full backdrop-blur-md">
            <ArrowLeft className="text-white" />
        </Link>
      </div>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col lg:flex-row lg:gap-8 lg:p-8">
        
        {/* Left Column: Player */}
        <div className="w-full lg:w-3/4 flex flex-col">
            {/* Player Wrapper for 16:9 Aspect Ratio */}
            <div className="relative w-full pb-[56.25%] bg-zinc-900 rounded-none md:rounded-xl overflow-hidden shadow-2xl border border-wedding-gold/20">
                {getPlayerContent()}
            </div>

            {/* Video Info (Mobile & Desktop) */}
            <div className="p-4 md:p-6 bg-zinc-900 md:rounded-b-xl md:mt-0">
                <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                    <div className="flex-1">
                        <span className="inline-block px-2 py-1 bg-wedding-gold text-wedding-red text-xs font-bold rounded uppercase mb-2">
                            {video.ritual}
                        </span>
                        <h1 className="text-2xl md:text-3xl font-serif font-bold text-wedding-cream mb-2">
                            {video.title}
                        </h1>
                    </div>
                    
                    <div className="flex gap-3 shrink-0">
                         {isMega && (
                           <a 
                             href={video.url}
                             target="_blank"
                             rel="noopener noreferrer"
                             className="p-3 rounded-full bg-red-600 hover:bg-red-700 text-white transition flex items-center gap-2 px-4"
                             title="Watch on Mega"
                           >
                             <ExternalLink size={18} />
                             <span className="hidden md:inline font-bold text-sm">Watch on Mega</span>
                           </a>
                         )}
                         <button 
                            onClick={handleToggleFav}
                            className={`p-3 rounded-full bg-zinc-800 hover:bg-zinc-700 transition ${isFav ? 'text-wedding-red' : 'text-gray-300'}`}
                         >
                            <Heart fill={isFav ? "currentColor" : "none"} size={22} />
                         </button>
                         <button 
                            onClick={handleShare}
                            className="p-3 rounded-full bg-zinc-800 hover:bg-zinc-700 text-gray-300 transition"
                         >
                            <Share2 size={22} />
                         </button>
                    </div>
                </div>
                
                <p className="text-gray-400 mt-4 leading-relaxed font-light border-t border-gray-800 pt-4">
                    {video.description}
                </p>
                
                {isMega && (
                    <div className="mt-6 p-4 bg-zinc-800/50 rounded-lg border border-zinc-700 flex gap-3">
                        <AlertCircle className="text-wedding-gold shrink-0" size={20} />
                        <div className="text-xs text-gray-400 space-y-1">
                            <p><strong>Trouble playing?</strong> Mega.nz videos use client-side decryption which may be blocked by some browser privacy settings or ad-blockers.</p>
                            <p>If the video remains black or loading, please use the <strong>"Watch on Mega"</strong> button above to open it directly.</p>
                        </div>
                    </div>
                )}
            </div>
        </div>

        {/* Right Column: Up Next */}
        <div className="hidden lg:flex lg:w-1/4 flex-col bg-zinc-900 rounded-xl p-4 h-fit border border-gray-800">
            <h3 className="text-wedding-gold font-serif text-xl mb-4 pb-2 border-b border-gray-700">More Moments</h3>
            <div className="space-y-4">
                {WEDDING_VIDEOS.filter(v => v.id !== video.id).map(v => (
                    <Link to={`/player/${v.id}`} key={v.id} className="flex gap-3 group">
                        <div className="relative w-24 h-16 rounded-md overflow-hidden flex-shrink-0">
                            <img src={v.thumbnail} alt={v.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-white group-hover:text-wedding-gold line-clamp-2">{v.title}</p>
                            <p className="text-xs text-gray-500 mt-1">{v.ritual}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Player;