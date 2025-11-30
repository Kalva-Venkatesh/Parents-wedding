import React from 'react';

const MandalaBg: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden opacity-10">
      {/* Top Right Mandala */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full border-4 border-wedding-red animate-[spin_60s_linear_infinite]">
        <div className="absolute inset-4 border-2 border-wedding-red rounded-full border-dashed" />
        <div className="absolute inset-8 border border-wedding-red rounded-full" />
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-1 bg-wedding-red absolute rotate-0"></div>
            <div className="w-full h-1 bg-wedding-red absolute rotate-45"></div>
            <div className="w-full h-1 bg-wedding-red absolute rotate-90"></div>
            <div className="w-full h-1 bg-wedding-red absolute rotate-135"></div>
        </div>
      </div>

      {/* Bottom Left Mandala */}
      <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full border-4 border-wedding-maroon animate-[spin_50s_linear_infinite_reverse]">
         <div className="absolute inset-4 border-2 border-wedding-maroon rounded-full border-dotted" />
         <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-2/3 h-2/3 border-4 border-wedding-maroon rotate-45"></div>
        </div>
      </div>
    </div>
  );
};

export default MandalaBg;