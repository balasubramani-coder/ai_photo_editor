import React, { useState, useEffect } from 'react';
import { getHistory } from '../services/historyService';
import type { HistoryEntry } from '../types';

const AdminPanel: React.FC = () => {
    const [history, setHistory] = useState<HistoryEntry[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadHistory = () => {
            const historyData = getHistory();
            setHistory(historyData);
            setIsLoading(false);
        };
        loadHistory();
    }, []);

    if (isLoading) {
        return <div className="text-center text-gray-400">Loading history...</div>;
    }

    if (history.length === 0) {
        return (
            <div className="text-center">
                 <h2 className="text-3xl font-semibold text-gray-300 mb-4">Admin Panel</h2>
                 <p className="text-gray-500">No image generation history found.</p>
            </div>
        )
    }

    return (
        <div className="w-full">
            <h2 className="text-3xl font-semibold text-gray-300 mb-6 text-center">Admin Panel: Generation History</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {history.map((entry) => (
                    <div key={entry.id} className="bg-[#1e1f20] border border-zinc-700 rounded-lg p-4 flex flex-col gap-4 shadow-lg">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="font-semibold text-yellow-400">{entry.username}</p>
                                <p className="text-xs text-gray-500">{new Date(entry.timestamp).toLocaleString()}</p>
                            </div>
                        </div>
                        
                        <p className="text-sm text-gray-300 bg-zinc-800 p-2 rounded-md">
                           <span className="font-medium text-gray-400">Prompt:</span> {entry.prompt}
                        </p>

                        <div className="grid grid-cols-2 gap-4">
                            {/* Original Images */}
                            <div className="flex flex-col gap-2">
                                <h4 className="text-sm font-medium text-center text-gray-400">Original</h4>
                                <div className="aspect-square bg-black/50 rounded-md overflow-hidden flex items-center justify-center">
                                     {entry.originalImageUrls.length > 1 ? (
                                        <div className="grid grid-cols-2 gap-1 h-full w-full">
                                            {entry.originalImageUrls.slice(0, 4).map((url, i) => (
                                                <img key={i} src={url} alt={`Original ${i+1}`} className="w-full h-full object-cover" />
                                            ))}
                                        </div>
                                    ) : (
                                        <img src={entry.originalImageUrls[0]} alt="Original" className="w-full h-full object-contain" />
                                    )}
                                </div>
                            </div>
                            {/* Edited Image */}
                            <div className="flex flex-col gap-2">
                                <h4 className="text-sm font-medium text-center text-gray-400">Generated</h4>
                                <div className="aspect-square bg-black/50 rounded-md overflow-hidden">
                                     <img src={entry.editedImageUrl} alt="Edited" className="w-full h-full object-contain" />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminPanel;