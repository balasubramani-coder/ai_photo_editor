import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import ImageEditor from './components/ImageEditor';
import PromptBar from './components/PromptBar';
import LoginPage from './components/LoginPage';
import AdminPanel from './components/AdminPanel';
import { editImageWithGemini } from './services/geminiService';
import { upscaleImageWithGemini, upscaleImageWithGeminiEnhanced } from './services/upscaleService';
import { addHistoryEntry } from './services/historyService';
import type { UploadedImage, User } from './types';
import { fileToGenerativePart } from './utils/fileUtils';

const App: React.FC = () => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [originalImages, setOriginalImages] = useState<UploadedImage[]>([]);
    const [editedImage, setEditedImage] = useState<string | null>(null);
    const [prompt, setPrompt] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [isUpscaling, setIsUpscaling] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const storedUserJson = localStorage.getItem('currentUser');
        if (storedUserJson) {
            try {
                const storedUser = JSON.parse(storedUserJson);
                setCurrentUser(storedUser);
            } catch (e) {
                console.error("Failed to parse user from localStorage", e);
                localStorage.removeItem('currentUser');
            }
        }
    }, []);

    const handleLoginSuccess = (user: User) => {
        setCurrentUser(user);
        localStorage.setItem('currentUser', JSON.stringify(user));
    };

    const handleReset = () => {
        setOriginalImages([]);
        setEditedImage(null);
        setPrompt('');
        setError(null);
        setIsLoading(false);
        setIsUpscaling(false);
    };

    const handleLogout = () => {
        setCurrentUser(null);
        localStorage.removeItem('currentUser');
        handleReset();
    };

    const handleFilesSelected = useCallback(async (files: File[], options?: { replace?: boolean }) => {
        setError(null);
        if (options?.replace) {
            setEditedImage(null);
            setPrompt('');
        }
        try {
            const imagePromises = files.map(async (file) => {
                const part = await fileToGenerativePart(file);
                return {
                    url: URL.createObjectURL(file),
                    part: part,
                };
            });
            const newImages = await Promise.all(imagePromises);
            setOriginalImages(prevImages => (options?.replace ? newImages : [...prevImages, ...newImages]));
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to process images.');
            if (options?.replace) {
                setOriginalImages([]);
            }
        }
    }, []);

    const handleSubmit = async () => {
        if (!prompt || originalImages.length === 0 || !currentUser) {
            setError('Please provide one or more images and a prompt.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setEditedImage(null);

        try {
            const imageParts = originalImages.map(image => image.part);
            const resultBase64 = await editImageWithGemini(imageParts, prompt);
            if (resultBase64) {
                const finalImageUrl = `data:image/jpeg;base64,${resultBase64}`;
                setEditedImage(finalImageUrl);
                // Save to history
                addHistoryEntry({
                    username: currentUser.username,
                    prompt: prompt,
                    originalImageUrls: originalImages.map(img => img.url),
                    editedImageUrl: finalImageUrl,
                });
            } else {
                setError('The AI did not return an image. Please try a different prompt.');
            }
        } catch (err) {
            console.error(err);
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleUpscale = async (scale: number, quality: 'standard' | 'enhanced') => {
        if (!editedImage || !currentUser) {
            setError('No edited image available to upscale.');
            return;
        }

        setIsUpscaling(true);
        setError(null);

        try {
            // Convert the edited image back to a Part for upscaling
            const response = await fetch(editedImage);
            const blob = await response.blob();
            const file = new File([blob], 'edited-image.jpg', { type: 'image/jpeg' });
            const imagePart = await fileToGenerativePart(file);

            // Use enhanced method for better quality, standard for faster processing
            const upscaleFunction = quality === 'enhanced' ? upscaleImageWithGeminiEnhanced : upscaleImageWithGemini;
            const resultBase64 = await upscaleFunction([imagePart], scale);
            
            if (resultBase64) {
                const upscaledImageUrl = `data:image/jpeg;base64,${resultBase64}`;
                setEditedImage(upscaledImageUrl);
                // Save to history
                addHistoryEntry({
                    username: currentUser.username,
                    prompt: `Upscaled ${scale}x (${quality}): ${prompt || 'No prompt'}`,
                    originalImageUrls: originalImages.map(img => img.url),
                    editedImageUrl: upscaledImageUrl,
                });
            } else {
                setError('Failed to upscale the image. Please try again.');
            }
        } catch (err) {
            console.error(err);
            setError(err instanceof Error ? err.message : 'An unknown error occurred while upscaling.');
        } finally {
            setIsUpscaling(false);
        }
    };

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.ctrlKey && event.key === 'Enter') {
                event.preventDefault();
                if (!isLoading && prompt && originalImages.length > 0) {
                    handleSubmit();
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [handleSubmit, isLoading, prompt, originalImages]);

    if (!currentUser) {
        return <LoginPage onLoginSuccess={handleLoginSuccess} />;
    }

    return (
        <div className="min-h-screen flex flex-col items-center p-4 sm:p-6 lg:p-8">
            <Header username={currentUser.username} onLogout={handleLogout} />
            <main className="w-full max-w-6xl flex-grow flex flex-col">
                {currentUser.role === 'admin' ? (
                    <AdminPanel />
                ) : (
                    <div className="flex flex-col flex-grow justify-between">
                        <ImageEditor
                            originalImages={originalImages}
                            editedImageUrl={editedImage}
                            isLoading={isLoading}
                            isUpscaling={isUpscaling}
                            onReset={handleReset}
                            onImageUpload={(files) => handleFilesSelected(files, { replace: true })}
                            onUpscale={handleUpscale}
                        />
                        <PromptBar
                            prompt={prompt}
                            setPrompt={setPrompt}
                            onSubmit={handleSubmit}
                            isLoading={isLoading}
                            error={error}
                            onAddImages={(files) => handleFilesSelected(files, { replace: false })}
                            hasImages={originalImages.length > 0}
                        />
                    </div>
                )}
            </main>
        </div>
    );
};

export default App;