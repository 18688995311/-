
import React from 'react';
import { StyleOption } from '../types';

interface StyleGridProps {
  styles: StyleOption[];
  selectedStyleId: string | null;
  onSelect: (style: StyleOption) => void;
}

const StyleGrid: React.FC<StyleGridProps> = ({ styles, selectedStyleId, onSelect }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
      {styles.map((style) => (
        <button
          key={style.id}
          onClick={() => onSelect(style)}
          className={`flex flex-col items-center p-4 rounded-2xl transition-all border-2 ${
            selectedStyleId === style.id
              ? 'border-indigo-600 bg-indigo-50 ring-4 ring-indigo-50 shadow-md'
              : 'border-slate-100 bg-white hover:border-indigo-200 hover:shadow-sm'
          }`}
        >
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white mb-3 shadow-lg ${style.color}`}>
            <i className={`fas ${style.icon} text-lg`}></i>
          </div>
          <span className={`text-xs font-bold ${
            selectedStyleId === style.id ? 'text-indigo-600' : 'text-slate-600'
          }`}>
            {style.name}
          </span>
        </button>
      ))}
    </div>
  );
};

export default StyleGrid;
