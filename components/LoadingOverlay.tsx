
import React, { useState, useEffect } from 'react';

const MESSAGES = [
  "Analyzing image features...",
  "Applying artistic layers...",
  "Gemini is working its magic...",
  "Refining textures and lighting...",
  "Almost there! Just a few more pixels...",
  "Synchronizing style patterns...",
  "Finishing touches with AI..."
];

const LoadingOverlay: React.FC = () => {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-white/80 backdrop-blur-xl flex flex-col items-center justify-center p-6 text-center">
      <div className="relative w-24 h-24 mb-8">
        <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
        <div className="absolute inset-4 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 animate-pulse">
          <i className="fas fa-brush text-2xl"></i>
        </div>
      </div>
      
      <h2 className="text-2xl font-extrabold text-slate-800 mb-2">Transforming Reality</h2>
      <p className="text-slate-500 font-medium h-6 animate-pulse transition-all duration-500">
        {MESSAGES[msgIndex]}
      </p>
      
      <div className="mt-12 w-full max-w-xs h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div className="h-full bg-indigo-600 w-1/2 animate-infinite-scroll rounded-full"></div>
      </div>

      <style>{`
        @keyframes infinite-scroll {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        .animate-infinite-scroll {
          animation: infinite-scroll 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default LoadingOverlay;
