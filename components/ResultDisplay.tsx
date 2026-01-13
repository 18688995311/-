
import React, { useState } from 'react';
import { TransformationResult } from '../types';

interface ResultDisplayProps {
  result: TransformationResult;
  onReset: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, onReset }) => {
  const [activeTab, setActiveTab] = useState<'after' | 'before'>('after');

  const downloadImage = () => {
    const link = document.createElement('a');
    link.href = result.resultUrl;
    link.download = `styleswap-${result.styleName.toLowerCase()}-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
      <div className="p-4 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
        <h3 className="font-bold text-slate-800 flex items-center gap-2">
          <i className="fas fa-magic text-indigo-500"></i>
          Style: {result.styleName}
        </h3>
        <div className="flex bg-white p-1 rounded-lg shadow-sm border border-slate-200">
          <button
            onClick={() => setActiveTab('before')}
            className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${
              activeTab === 'before' ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            Before
          </button>
          <button
            onClick={() => setActiveTab('after')}
            className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${
              activeTab === 'after' ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            After
          </button>
        </div>
      </div>

      <div className="relative aspect-square sm:aspect-auto sm:h-[450px] bg-slate-900 group">
        <img 
          src={activeTab === 'after' ? result.resultUrl : result.originalUrl} 
          alt="Transformation Result" 
          className="w-full h-full object-contain"
        />
        
        <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-[10px] uppercase font-bold text-white tracking-widest border border-white/20">
          {activeTab}
        </div>
      </div>

      <div className="p-6 grid grid-cols-2 gap-4">
        <button
          onClick={onReset}
          className="py-3 px-4 bg-slate-100 text-slate-700 rounded-xl font-bold text-sm hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
        >
          <i className="fas fa-undo"></i>
          Start Over
        </button>
        <button
          onClick={downloadImage}
          className="py-3 px-4 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center justify-center gap-2"
        >
          <i className="fas fa-download"></i>
          Download
        </button>
      </div>
      
      <div className="px-6 pb-6">
        <div className="bg-indigo-50 rounded-2xl p-4 border border-indigo-100 flex items-center gap-4">
          <div className="flex -space-x-2">
            <img src="https://picsum.photos/32/32?random=1" className="w-8 h-8 rounded-full border-2 border-white shadow-sm" alt="User" />
            <img src="https://picsum.photos/32/32?random=2" className="w-8 h-8 rounded-full border-2 border-white shadow-sm" alt="User" />
            <img src="https://picsum.photos/32/32?random=3" className="w-8 h-8 rounded-full border-2 border-white shadow-sm" alt="User" />
          </div>
          <p className="text-[11px] font-medium text-indigo-700 leading-tight">
            Share your masterpiece with the community and get featured!
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;
