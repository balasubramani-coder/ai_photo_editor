import type { Part } from "@google/genai";

export interface UploadedImage {
    url: string;
    part: Part;
}

export interface User {
    username: string;
    role: 'user' | 'admin';
}

export interface HistoryEntry {
    id: string;
    username: string;
    prompt: string;
    originalImageUrls: string[];
    editedImageUrl: string;
    timestamp: number;
}