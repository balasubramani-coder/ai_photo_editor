import type { HistoryEntry } from '../types';

const HISTORY_STORAGE_KEY = 'generationHistory';

/**
 * Retrieves the entire generation history from localStorage.
 * @returns {HistoryEntry[]} An array of history entries, sorted from newest to oldest.
 */
export const getHistory = (): HistoryEntry[] => {
    try {
        const historyJson = localStorage.getItem(HISTORY_STORAGE_KEY);
        if (!historyJson) {
            return [];
        }
        const history = JSON.parse(historyJson) as HistoryEntry[];
        // Sort by timestamp descending (newest first)
        return history.sort((a, b) => b.timestamp - a.timestamp);
    } catch (error) {
        console.error("Failed to retrieve or parse history from localStorage", error);
        return [];
    }
};

/**
 * Adds a new entry to the generation history in localStorage.
 * @param {Omit<HistoryEntry, 'id' | 'timestamp'>} newEntry - The new history entry data.
 */
export const addHistoryEntry = (newEntry: Omit<HistoryEntry, 'id' | 'timestamp'>): void => {
    try {
        const currentHistory = getHistory();
        const entryToAdd: HistoryEntry = {
            ...newEntry,
            id: `gen_${Date.now()}`,
            timestamp: Date.now(),
        };
        const updatedHistory = [...currentHistory, entryToAdd];
        localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updatedHistory));
    } catch (error) {
        console.error("Failed to save history to localStorage", error);
    }
};
