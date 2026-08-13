import React, { useRef, useState } from 'react';
import { Upload, Image as ImageIcon, Sparkles, Loader2 } from 'lucide-react';
import { processUploadedFile } from '../utils/heicHelper';
import { SAMPLE_AVATARS } from '../utils/sampleAvatars';

interface PhotoUploaderProps {
  onImageSelected: (dataUrl: string) => void;
  currentImage: string | null;
}

export const PhotoUploader: React.FC<PhotoUploaderProps> = ({ onImageSelected, currentImage }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await processFile(file);
  };

  const processFile = async (file: File) => {
    try {
      setLoading(true);
      const dataUrl = await processUploadedFile(file);
      onImageSelected(dataUrl);
    } catch (err) {
      console.error('Error processing photo:', err);
      alert('Could not process photo. Please try a JPG, PNG, or HEIC image.');
    } finally {
      setLoading(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      await processFile(file);
    }
  };

  return (
    <div className="photo-uploader-card">
      <div className="section-label">
        <Upload className="w-4 h-4 text-[#EC1868]" />
        <span>UPLOAD PHOTO</span>
      </div>

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`dropzone-container ${isDragging ? 'dropzone-active' : ''}`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png, image/jpeg, image/heic, image/heif, image/webp"
          onChange={handleFileChange}
          className="hidden"
        />

        {loading ? (
          <div className="flex flex-col items-center gap-2 py-4">
            <Loader2 className="w-8 h-8 animate-spin text-[#EC1868]" />
            <p className="text-sm font-semibold text-[#0F3D2E]">Processing image...</p>
          </div>
        ) : (
          <div className="dropzone-content">
            <div className="dropzone-icon">
              <ImageIcon className="w-6 h-6 text-[#0F3D2E]" />
            </div>
            <div>
              <p className="dropzone-title">
                {currentImage ? 'Click or drag to change photo' : 'Upload your photo'}
              </p>
              <p className="dropzone-subtitle">Supports JPG, PNG & HEIC formats</p>
            </div>
            <button type="button" className="btn-secondary text-xs py-1.5 px-3">
              Browse File
            </button>
          </div>
        )}
      </div>

      {/* Quick Sample Avatars */}
      <div className="sample-avatars-strip">
        <span className="text-xs font-bold text-[#0F3D2E]/70 flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-[#F4C21A]" /> Or try demo avatar:
        </span>
        <div className="flex items-center gap-2">
          {SAMPLE_AVATARS.map((avatar) => (
            <button
              key={avatar.id}
              type="button"
              onClick={() => onImageSelected(avatar.url)}
              className="sample-avatar-btn"
              title={avatar.name}
            >
              <img src={avatar.url} alt={avatar.name} className="w-8 h-8 rounded-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
