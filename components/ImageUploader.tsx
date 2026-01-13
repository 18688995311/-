
import React, { useRef } from 'react';

interface ImageUploaderProps {
  onUpload: (base64: string, mimeType: string) => void;
  currentImage?: string;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onUpload, currentImage }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        onUpload(base64, file.type);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="relative group">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />
      
      {currentImage ? (
        <div className="relative rounded-2xl overflow-hidden aspect-video bg-slate-100 border-2 border-slate-200 shadow-inner group-hover:border-indigo-400 transition-all cursor-pointer" onClick={triggerUpload}>
          <img src={currentImage} alt="Uploaded" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
            <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-white font-bold flex items-center gap-2">
              <i className="fas fa-camera"></i>
              Change Photo
            </div>
          </div>
        </div>
      ) : (
        <div 
          onClick={triggerUpload}
          className="border-2 border-dashed border-slate-200 rounded-3xl p-12 text-center cursor-pointer bg-slate-50 hover:bg-indigo-50 hover:border-indigo-200 transition-all"
        >
          <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-4 text-indigo-500">
            <i className="fas fa-cloud-upload-alt text-3xl"></i>
          </div>
          <p className="text-slate-700 font-semibold mb-1">Click to upload your image</p>
          <p className="text-slate-400 text-sm">PNG, JPG, or WEBP up to 10MB</p>
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
