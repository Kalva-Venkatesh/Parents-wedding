import React from 'react';
import { Image as ImageIcon, Sparkles } from 'lucide-react';

const Gallery: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 pb-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center p-3 bg-wedding-gold/10 rounded-full mb-4">
            <Sparkles className="text-wedding-gold" size={24} />
        </div>
        <h1 className="text-4xl font-serif font-bold text-wedding-red mb-4">Wedding Photo Gallery</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
            A visual journey through the sacred ceremonies of Gopal & Venkatalakshmi.
        </p>
      </div>

      <div className="bg-white rounded-2xl p-12 text-center border-2 border-dashed border-wedding-gold/30 shadow-sm">
         <div className="max-w-md mx-auto">
             <div className="bg-wedding-cream w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-6">
                 <ImageIcon size={48} className="text-wedding-maroon/50" />
             </div>
             <h2 className="text-2xl font-serif font-bold text-gray-800 mb-2">Coming Soon</h2>
             <p className="text-gray-500 mb-6">
                 We are currently curating the best moments from the wedding. The photo gallery will be available here shortly.
             </p>
             <div className="h-1 w-20 bg-gradient-to-r from-wedding-gold to-wedding-red mx-auto rounded-full"></div>
         </div>
      </div>
      
      {/* Placeholder Grid Structure for future use */}
      {/* 
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 opacity-50 pointer-events-none grayscale">
          {[1,2,3,4,5,6,7,8].map(i => (
              <div key={i} className="aspect-square bg-gray-200 rounded-lg"></div>
          ))}
      </div> 
      */}
    </div>
  );
};

export default Gallery;