import React, { useState, useCallback } from 'react';
import Spinner from './Spinner';
import { ResetIcon, DownloadIcon, UploadIcon, ZoomInIcon } from './Icons';
import type { UploadedImage } from '../types';

interface ImageEditorProps {
    originalImages: UploadedImage[];
    editedImageUrl: string | null;
    isLoading: boolean;
    onReset: () => void;
    onImageUpload: (files: File[]) => void;
    onUpscale?: (scale: number, quality: 'standard' | 'enhanced') => void;
    isUpscaling?: boolean;
}

const ImageEditor: React.FC<ImageEditorProps> = ({
    originalImages,
    editedImageUrl,
    isLoading,
    onReset,
    onImageUpload,
    onUpscale,
    isUpscaling = false,
}) => {
    const [isDragging, setIsDragging] = useState(false);
    const [showUpscaleOptions, setShowUpscaleOptions] = useState(false);
    const [selectedScale, setSelectedScale] = useState<number>(2);
    const [selectedQuality, setSelectedQuality] = useState<'standard' | 'enhanced'>('enhanced');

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


    const handleDownload = () => {
        if (!editedImageUrl) return;

        const link = document.createElement('a');
        link.href = editedImageUrl;
        link.download = `edited-image-${Date.now()}.jpeg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleUpscaleSubmit = () => {
        if (onUpscale) {
            onUpscale(selectedScale, selectedQuality);
            setShowUpscaleOptions(false);
        }
    };

    const toggleUpscaleOptions = () => {
        setShowUpscaleOptions(!showUpscaleOptions);
    };

    return (
        <div className="flex flex-col gap-8 flex-grow">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Original Images Panel */}
                <div className="flex flex-col gap-4">
                    <div className="flex justify-between items-center px-1">
                        <h2 className="text-2xl font-medium text-gray-300 text-center">
                            Original Image{originalImages.length > 1 ? 's' : ''}
                        </h2>
                        <button
                            onClick={onReset}
                            disabled={isLoading}
                            className="flex items-center justify-center gap-2 bg-zinc-700 text-white font-semibold px-4 py-2 rounded-md hover:bg-zinc-600 disabled:bg-zinc-800 disabled:text-gray-500 disabled:cursor-not-allowed transition-all text-sm"
                            aria-label="Start Over"
                        >
                             <ResetIcon className="w-4 h-4" />
                             Start Over
                        </button>
                    </div>
                    <div className="aspect-square w-full bg-[#1e1f20] border border-zinc-700 rounded-xl overflow-hidden shadow-lg p-2">
                       {originalImages.length > 0 ? (
                            <div className="h-full w-full overflow-y-auto">
                                <div className={`grid ${originalImages.length > 3 ? 'grid-cols-3' : 'grid-cols-2'} ${originalImages.length === 1 ? 'grid-cols-1' : ''} gap-2`}>
                                    {originalImages.map((image, index) => (
                                        <div key={index} className="relative aspect-square bg-black/50 rounded-md overflow-hidden">
                                            <img src={image.url} alt={`Original ${index + 1}`} className="w-full h-full object-contain" />
                                        </div>

                                    ))}
                                </div>
                            </div>
                        ) : (
                             <label
                                htmlFor="file-upload-editor"
                                className={`relative flex flex-col items-center justify-center w-full h-full border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-300
                                    ${isDragging ? 'border-yellow-400 bg-zinc-800' : 'border-zinc-700 hover:border-zinc-600'}`}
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
                                <input id="file-upload-editor" type="file" className="hidden" accept="image/png, image/jpeg, image/webp" onChange={handleFileChange} multiple />
                            </label>
                        )}
                    </div>
                </div>

                {/* Edited Image Panel */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium text-gray-300 text-center">Edited</h2>
                    <div className="relative aspect-square w-full bg-[#1e1f20] border border-zinc-700 rounded-xl overflow-hidden shadow-lg flex items-center justify-center">
                        {(isLoading || isUpscaling) && <Spinner />}
                        {!isLoading && editedImageUrl && (
                            <>
                                <img src={editedImageUrl} alt="Edited" className="w-full h-full object-contain" />
                                <div className="absolute top-3 right-3 flex gap-2">
                                    {onUpscale && (
                                        <div className="relative">
                                            <button
                                                onClick={toggleUpscaleOptions}
                                                disabled={isUpscaling}
                                                className={`p-2 rounded-full transition-all duration-200 ${
                                                    isUpscaling 
                                                        ? 'bg-yellow-400/20 text-yellow-400 border border-yellow-400/50' 
                                                        : 'bg-black/50 text-white/80 hover:bg-black/70 hover:text-white'
                                                } disabled:cursor-not-allowed`}
                                                aria-label="Upscale options"
                                                title={isUpscaling ? "Upscaling in progress..." : "Upscale options"}
                                            >
                                                {isUpscaling ? (
                                                    <div className="w-5 h-5 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin" />
                                                ) : (
                                                    <ZoomInIcon className="w-5 h-5" />
                                                )}
                                            </button>
                                            {showUpscaleOptions && !isUpscaling && (
                                                <div className="absolute top-12 right-0 bg-zinc-800 border border-zinc-600 rounded-lg p-3 shadow-lg z-10 min-w-[180px]">
                                                    <div className="flex flex-col gap-3">
                                                        <label className="text-sm text-gray-300">Upscale Factor:</label>
                                                        <select
                                                            value={selectedScale}
                                                            onChange={(e) => setSelectedScale(Number(e.target.value))}
                                                            className="bg-zinc-700 text-white text-sm rounded px-2 py-1 border border-zinc-600 focus:outline-none focus:border-yellow-400"
                                                        >
                                                            <option value={2}>2x</option>
                                                            <option value={4}>4x</option>
                                                        </select>
                                                        
                                                        <label className="text-sm text-gray-300">Quality Mode:</label>
                                                        <select
                                                            value={selectedQuality}
                                                            onChange={(e) => setSelectedQuality(e.target.value as 'standard' | 'enhanced')}
                                                            className="bg-zinc-700 text-white text-sm rounded px-2 py-1 border border-zinc-600 focus:outline-none focus:border-yellow-400"
                                                        >
                                                            <option value="enhanced">Enhanced (Recommended)</option>
                                                            <option value="standard">Standard</option>
                                                        </select>
                                                        
                                                        <div className="text-xs text-gray-400 mt-1">
                                                            {selectedQuality === 'enhanced' 
                                                                ? 'Better quality, slower processing' 
                                                                : 'Faster processing, basic quality'
                                                            }
                                                        </div>
                                                        
                                                        <div className="flex gap-2">
                                                            <button
                                                                onClick={handleUpscaleSubmit}
                                                                disabled={isUpscaling}
                                                                className="flex-1 bg-yellow-400 text-black text-xs font-semibold px-3 py-1 rounded hover:bg-yellow-500 disabled:bg-zinc-600 disabled:text-gray-400 disabled:cursor-not-allowed transition-all"
                                                            >
                                                                Submit
                                                            </button>
                                                            <button
                                                                onClick={() => setShowUpscaleOptions(false)}
                                                                className="px-2 py-1 text-xs text-gray-400 hover:text-white transition-colors"
                                                            >
                                                                Cancel
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                            {isUpscaling && (
                                                <div className="absolute top-12 right-0 bg-zinc-800 border border-yellow-400/50 rounded-lg p-3 shadow-lg z-10 min-w-[150px]">
                                                    <div className="flex flex-col items-center gap-2">
                                                        <div className="w-4 h-4 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin" />
                                                        <span className="text-xs text-yellow-400 font-medium">Upscaling {selectedScale}x ({selectedQuality})...</span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                    <button
                                        onClick={handleDownload}
                                        className="p-2 rounded-full bg-black/50 text-white/80 hover:bg-black/70 hover:text-white transition-all duration-200"
                                        aria-label="Download edited image"
                                        title="Download edited image"
                                    >
                                        <DownloadIcon className="w-5 h-5" />
                                    </button>
                                </div>
                            </>
                        )}
                        {!isLoading && !editedImageUrl && (
                             <div className="text-center">
                                <p className="text-gray-500">Your edited image will appear here.</p>
                                <p className="text-gray-600 text-sm">Use the prompt bar below to get started.</p>
                             </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ImageEditor;
