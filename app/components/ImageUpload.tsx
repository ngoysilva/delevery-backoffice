'use client';

import React, { useRef, useState, useCallback } from 'react';
import { FiUpload, FiX, FiImage } from 'react-icons/fi';
import { AiOutlineLoading } from 'react-icons/ai';
import { uploadFile } from '@/app/lib/api/client';

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  folder?: string;
  label?: string;
  height?: number;
  className?: string;
}

export default function ImageUpload({ value, onChange, folder = 'general', label = 'Image', height = 160, className }: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleUpload = useCallback(async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Seules les images sont acceptées');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Taille max : 5 MB');
      return;
    }

    setError(null);
    setUploading(true);
    try {
      const res = await uploadFile(file, folder);
      onChange(res.data.url);
    } catch (err: any) {
      setError(err.message || 'Échec de l\'upload');
    } finally {
      setUploading(false);
    }
  }, [folder, onChange]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleUpload(file);
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleUpload(file);
  };

  const handleRemove = () => {
    onChange('');
    setError(null);
  };

  return (
    <div className={`w-full ${className || ''}`}>
      <label className="block text-sm font-medium text-[#1e3372] mb-3">{label}</label>
      <input ref={inputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />

      {value ? (
        <div className="relative rounded overflow-hidden border border-[#5b7fb817] group" style={{ height }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="Upload" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
              disabled={uploading}
            >
              <FiUpload className="w-4 h-4 text-gray-700" />
            </button>
            <button
              type="button"
              onClick={handleRemove}
              className="p-2 bg-white rounded-full hover:bg-red-50 transition-colors cursor-pointer"
            >
              <FiX className="w-4 h-4 text-red-600" />
            </button>
          </div>
          {uploading && (
            <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
              <AiOutlineLoading className="w-6 h-6 text-blue-600 animate-spin" />
            </div>
          )}
        </div>
      ) : (
        <div
          onClick={() => !uploading && inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
            className={`flex flex-col items-center justify-center rounded border-[1px] border-dashed cursor-pointer transition-colors ${
              dragOver ? 'border-[#97adef] bg-blue-50' : 'border-[#97adef]  hover:border-[#97adef] duration-500 bg-gray-50'
          }`}
          style={{ height }}
        >
          {uploading ? (
            <AiOutlineLoading className="w-6 h-6 text-blue-600 animate-spin" />
          ) : (
            <>
              <FiImage className="w-8 h-8 text-gray-400 mb-2" />
              <span className="text-xs text-gray-500">Cliquer ou glisser-déposer</span>
              <span className="text-[10px] text-gray-400 mt-0.5">PNG, JPG, WebP (max 5 MB)</span>
            </>
          )}
        </div>
      )}

      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
