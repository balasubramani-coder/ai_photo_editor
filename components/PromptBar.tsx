import React, { useRef } from 'react';
import { PlusIcon, ReturnIcon } from './Icons';

interface PromptBarProps {
    prompt: string;
    setPrompt: (prompt: string) => void;
    onSubmit: () => void;
    isLoading: boolean;
    error: string | null;
    onAddImages: (files: File[]) => void;
    hasImages: boolean;
}

const PromptBar: React.FC<PromptBarProps> = ({
    prompt,
    setPrompt,
    onSubmit,
    isLoading,
    error,
    onAddImages,
    hasImages
}) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleAddClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            onAddImages(Array.from(e.target.files));
        }
        if (e.target) {
            e.target.value = '';
        }
    };

    return (
        <div className="w-full mt-auto pt-8">
             {error && (
                <div className="mb-4 text-red-400 bg-red-900/30 p-3 rounded-lg w-full text-center">
                    {error}
                </div>
            )}
            <div className="bg-[#1e1f20] border border-zinc-700 rounded-lg p-2 flex items-center gap-3 shadow-2xl focus-within:ring-2 focus-within:ring-yellow-400 transition-all">
                <button
                    onClick={handleAddClick}
                    className="p-2 rounded-md hover:bg-zinc-700 text-gray-400 hover:text-gray-200 transition-colors"
                    aria-label="Add more images"
                    title="Add more images"
                >
                    <PlusIcon className="w-6 h-6" />
                </button>
                <input
                    ref={fileInputRef}
                    type="file"
                    className="hidden"
                    accept="image/png, image/jpeg, image/webp"
                    onChange={handleFileChange}
                    multiple
                />
                <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Generate an image"
                    className="flex-grow w-full bg-transparent text-base text-gray-200 placeholder-gray-500 focus:outline-none"
                    disabled={isLoading}
                    aria-label="Editing prompt"
                />
                <button
                    onClick={onSubmit}
                    disabled={isLoading || !prompt || !hasImages}
                    className="flex items-center justify-center gap-2 bg-yellow-400 text-black font-semibold px-4 pl-5 py-2 rounded-md hover:bg-yellow-500 disabled:bg-zinc-700 disabled:text-gray-500 disabled:cursor-not-allowed transition-all duration-300"
                    aria-label="Generate edited image"
                >
                    <span>{isLoading ? 'Running...' : 'Run'}</span>
                    <div className="hidden sm:flex items-center gap-1 text-black/60">
                        <kbd className="font-sans text-xs">Ctrl</kbd>
                        <ReturnIcon className="w-3 h-3 -scale-x-100" />
                    </div>
                </button>
            </div>
        </div>
    );
};

export default PromptBar;