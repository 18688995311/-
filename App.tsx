
import React, { useState, useCallback, useRef } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ImageUploader from './components/ImageUploader';
import StyleGrid from './components/StyleGrid';
import ResultDisplay from './components/ResultDisplay';
import LoadingOverlay from './components/LoadingOverlay';
import { AppStatus, StyleOption, TransformationResult } from './types';
import { transformImage } from './services/geminiService';
import { PRESET_STYLES } from './constants';

const App: React.FC = () => {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [error, setError] = useState<string | null>(null);
  const [originalImage, setOriginalImage] = useState<{ base64: string; mimeType: string } | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<StyleOption | null>(null);
  const [customPrompt, setCustomPrompt] = useState('');
  const [result, setResult] = useState<TransformationResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleImageUpload = (base64: string, mimeType: string) => {
    setOriginalImage({ base64, mimeType });
    setShowResult(false);
    setResult(null);
  };

  const handleTransform = async () => {
    if (!originalImage) {
      setError('Please upload an image first.');
      return;
    }

    const finalPrompt = selectedStyle 
      ? selectedStyle.prompt 
      : (customPrompt ? customPrompt : 'Improve the artistic style of this image.');

    setStatus(AppStatus.LOADING);
    setError(null);

    try {
      const resultBase64 = await transformImage(
        originalImage.base64,
        originalImage.mimeType,
        finalPrompt
      );

      const transformationResult: TransformationResult = {
        originalUrl: originalImage.base64,
        resultUrl: resultBase64,
        styleName: selectedStyle ? selectedStyle.name : 'Custom Style',
        timestamp: Date.now()
      };

      setResult(transformationResult);
      setStatus(AppStatus.SUCCESS);
      setShowResult(true);
      
      // Scroll to result
      setTimeout(() => {
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
      }, 300);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An error occurred during transformation.');
      setStatus(AppStatus.ERROR);
    }
  };

  const reset = () => {
    setOriginalImage(null);
    setSelectedStyle(null);
    setCustomPrompt('');
    setResult(null);
    setShowResult(false);
    setStatus(AppStatus.IDLE);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-8 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Inputs */}
          <div className="lg:col-span-7 space-y-8">
            <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                <span className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mr-3 text-sm">1</span>
                Upload Your Image
              </h2>
              <ImageUploader onUpload={handleImageUpload} currentImage={originalImage?.base64} />
            </section>

            <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                <span className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mr-3 text-sm">2</span>
                Choose a Style
              </h2>
              <StyleGrid 
                styles={PRESET_STYLES} 
                selectedStyleId={selectedStyle?.id || null} 
                onSelect={setSelectedStyle} 
              />
              
              <div className="mt-6 pt-6 border-t border-slate-100">
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Or Describe Your Own Style
                </label>
                <textarea
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none h-24 text-slate-700"
                  placeholder="e.g., A watercolor sketch of a peaceful mountain village during sunset..."
                  value={customPrompt}
                  onChange={(e) => {
                    setCustomPrompt(e.target.value);
                    if (e.target.value && selectedStyle) setSelectedStyle(null);
                  }}
                />
              </div>
            </section>

            <button
              onClick={handleTransform}
              disabled={!originalImage || status === AppStatus.LOADING}
              className={`w-full py-4 rounded-2xl font-bold text-lg shadow-lg transform transition-all active:scale-95 flex items-center justify-center gap-2 ${
                !originalImage || status === AppStatus.LOADING
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-indigo-200'
              }`}
            >
              {status === AppStatus.LOADING ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  Transforming...
                </>
              ) : (
                <>
                  <i className="fas fa-magic"></i>
                  Magic Transform
                </>
              )}
            </button>

            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-start gap-3 border border-red-100 animate-shake">
                <i className="fas fa-exclamation-circle mt-1"></i>
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}
          </div>

          {/* Right Column: Preview/Result Sticky */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 space-y-6">
              {showResult && result ? (
                <ResultDisplay result={result} onReset={reset} />
              ) : (
                <div className="bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200 p-12 text-center">
                  <div className="w-20 h-20 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6">
                    <i className="fas fa-wand-magic-sparkles text-3xl text-indigo-400"></i>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-700 mb-2">Transformation Preview</h3>
                  <p className="text-slate-500 text-sm">
                    Upload an image and pick a style to see the magic happen here.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
      {status === AppStatus.LOADING && <LoadingOverlay />}
    </div>
  );
};

export default App;
