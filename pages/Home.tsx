import React from 'react';
import { Link } from 'react-router-dom';
import { PlayCircle, Image as ImageIcon, ArrowRight } from 'lucide-react';
import { WEDDING_VIDEOS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="pb-20 md:pt-16">
      {/* Hero Section */}
      <section className="relative h-[70vh] w-full overflow-hidden flex items-center justify-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1583934555026-6f85ed31313d?q=80&w=2000&auto=format&fit=crop" 
            alt="Traditional Wedding" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-wedding-red/90 via-wedding-maroon/60 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto transform translate-y-8">
           <div className="mb-4 inline-block">
             <span className="px-4 py-1 border border-wedding-gold text-wedding-gold uppercase tracking-[0.3em] text-xs font-medium rounded-full bg-black/30 backdrop-blur-sm">
               The Royal Union
             </span>
           </div>
           <h1 className="font-serif text-5xl md:text-7xl text-white font-bold mb-6 drop-shadow-lg gold-shimmer">
             Gopal & Venkatalakshmi
           </h1>
           <p className="text-wedding-sand text-lg md:text-xl font-light mb-8 max-w-lg mx-auto font-sans leading-relaxed">
             Join us in celebrating moments of love, tradition, and eternity.
           </p>
           
           <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <Link 
               to="/rituals" 
               className="bg-wedding-gold text-wedding-red px-8 py-3 rounded-full font-bold shadow-lg hover:bg-white transition-colors duration-300 flex items-center justify-center gap-2"
             >
               <PlayCircle size={20} />
               Watch Wedding
             </Link>
             <Link 
               to="/gallery"
               className="border-2 border-wedding-gold text-wedding-gold px-8 py-3 rounded-full font-bold hover:bg-wedding-gold/20 transition-colors duration-300 flex items-center justify-center gap-2"
             >
               <ImageIcon size={20} />
               View Photos
             </Link>
           </div>
        </div>
      </section>

      {/* Videos Preview Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-serif font-bold text-wedding-red">
              Ceremony Highlights
            </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {WEDDING_VIDEOS.map((video) => (
             <Link to={`/player/${video.id}`} key={video.id} className="group relative rounded-xl overflow-hidden shadow-xl aspect-video">
                <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex flex-col justify-end p-6">
                    <span className="text-wedding-gold text-xs font-bold uppercase tracking-wider mb-2">{video.duration}</span>
                    <h3 className="text-white font-serif text-2xl font-bold">{video.title}</h3>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="bg-white/90 p-4 rounded-full text-wedding-red">
                        <PlayCircle size={32} />
                    </div>
                </div>
             </Link>
           ))}
        </div>
      </section>

      {/* Gallery Teaser */}
      <section className="py-16 bg-wedding-cream border-t border-wedding-gold/20">
         <div className="max-w-4xl mx-auto px-4 text-center">
            <ImageIcon className="mx-auto text-wedding-maroon mb-4" size={48} />
            <h2 className="text-3xl font-serif font-bold text-wedding-maroon mb-4">Wedding Gallery</h2>
            <p className="text-gray-600 mb-8">
                Explore the beautiful moments captured in still frames. A collection of memories to cherish forever.
            </p>
            <Link to="/gallery" className="inline-flex items-center text-wedding-red font-bold hover:text-wedding-maroon transition-colors">
                Open Gallery <ArrowRight size={20} className="ml-2" />
            </Link>
         </div>
      </section>

      {/* Decorative Quote */}
      <section className="py-16 bg-wedding-red text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')]"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <p className="font-serif text-2xl md:text-4xl text-wedding-gold italic leading-normal">
            "Mangalyam Tantunanena Mama Jeevana Hetuna<br/>
            Kanthe Badhnami Subhage Twam Jeeva Sharada Satam"
          </p>
          <div className="w-24 h-1 bg-wedding-gold mx-auto mt-6"></div>
          <p className="text-wedding-sand mt-4 text-sm uppercase tracking-widest">A Sacred Promise</p>
        </div>
      </section>
    </div>
  );
};

export default Home;