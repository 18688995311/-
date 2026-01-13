
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 w-full glass-effect shadow-sm">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
            <i className="fas fa-brush text-xl"></i>
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-800 tracking-tight leading-none">StyleSwap</h1>
            <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-500">AI Studio</span>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-medium text-indigo-600 border-b-2 border-indigo-600 pb-1">Create</a>
          <a href="#" className="text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors">Showcase</a>
          <a href="#" className="text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors">Pricing</a>
        </nav>

        <div className="flex items-center gap-4">
          <button className="hidden sm:block text-sm font-semibold text-slate-700 hover:text-slate-900">Sign In</button>
          <button className="px-5 py-2.5 bg-slate-900 text-white rounded-full text-sm font-bold hover:bg-slate-800 transition-all shadow-md">
            Get Pro
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
