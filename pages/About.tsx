import React from 'react';
import { Sparkles, Calendar, Users, Music } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 pb-24 px-4 max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-serif font-bold text-wedding-red mb-4">The Sacred Union</h1>
        <div className="w-32 h-1 bg-wedding-gold mx-auto rounded-full"></div>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-wedding-gold/30">
        
        {/* Banner */}
        <div className="h-48 bg-wedding-maroon relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
            <p className="relative z-10 text-wedding-gold font-serif text-3xl italic text-center px-4">
              "Two souls, one heart, seven vows, eternal love."
            </p>
        </div>

        <div className="p-8 md:p-12">
            <div className="mb-10">
                <h2 className="text-2xl font-serif font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <Sparkles className="text-wedding-gold" />
                    Our Tradition
                </h2>
                <p className="text-gray-600 leading-8 text-lg font-light">
                    The Hindu wedding, or <strong>Vivaha</strong>, is not just a contract between two people but a spiritual union of two families. 
                    Steeped in Vedic traditions dating back thousands of years, every ritual holds profound significance. 
                    From the playful <em>Haldi</em> that signifies purity and glow, to the vibrant <em>Mehendi</em> representing love's strength, 
                    and finally the <em>Saptapadi</em> (Seven Steps) around the holy fire where vows of dharma, artha, kama, and moksha are taken.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-red-50 p-6 rounded-xl border-l-4 border-wedding-red">
                    <div className="flex items-center gap-3 mb-3">
                        <Users className="text-wedding-red" />
                        <h3 className="font-serif font-bold text-lg text-wedding-maroon">Family & Community</h3>
                    </div>
                    <p className="text-sm text-gray-600">
                        It is a festival of coming together. Blessings from elders and joy from the young create the divine atmosphere.
                    </p>
                </div>

                <div className="bg-amber-50 p-6 rounded-xl border-l-4 border-wedding-gold">
                    <div className="flex items-center gap-3 mb-3">
                        <Music className="text-amber-600" />
                        <h3 className="font-serif font-bold text-lg text-amber-700">Music & Celebration</h3>
                    </div>
                    <p className="text-sm text-gray-600">
                        The Sangeet and reception bring rhythm to the soul, celebrating the joy of union through dance and song.
                    </p>
                </div>
            </div>

            <div className="mt-12 text-center pt-8 border-t border-gray-100">
                <p className="text-wedding-red font-serif font-bold text-xl">Vivaha App</p>
                <p className="text-gray-500 text-sm mt-2">Version 1.0.0 • Designed with ❤️</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default About;