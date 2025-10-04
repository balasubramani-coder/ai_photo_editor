import React, { useCallback, useState } from 'react';
import { UploadIcon } from './Icons';

interface ImageUploadProps {
    onImageUpload: (files: File[]) => void;
    error: string | null;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onImageUpload, error }) => {
    const [isDragging, setIsDragging] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            onImageUpload(Array.from(e.target.files));
        }
    };

    const handleDragEnter = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    }, []);

    const handleDragOver = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
    }, []);

    const handleDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            onImageUpload(Array.from(e.dataTransfer.files));
        }
    }, [onImageUpload]);

    return (
        <div className="flex flex-col items-center justify-center h-full max-w-2xl mx-auto mt-10">
            <label
                htmlFor="file-upload"
                className={`relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-300
                    ${isDragging ? 'border-yellow-400 bg-zinc-900' : 'border-zinc-700 bg-zinc-900/50 hover:border-zinc-600 hover:bg-zinc-900'}`}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
            >
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <UploadIcon className="w-10 h-10 mb-3 text-gray-500" />
                    <p className="mb-2 text-sm text-gray-400">
                        <span className="font-semibold text-yellow-400">Click to upload images</span> or drag and drop
                    </p>
                    <p className="text-xs text-gray-500">PNG, JPG, or WEBP</p>
                </div>
                <input id="file-upload" type="file" className="hidden" accept="image/png, image/jpeg, image/webp" onChange={handleFileChange} multiple />
            </label>
            {error && (
                <div className="mt-4 text-red-400 bg-red-900/30 p-3 rounded-lg w-full text-center">
                    {error}
                </div>
            )}
        </div>
    );
};

export default ImageUpload;