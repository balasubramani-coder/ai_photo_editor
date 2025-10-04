// IMPORTANT: This is a mock authentication service for demonstration purposes.
// In a real-world application, never store credentials in frontend code.
// Authentication should be handled by a secure backend server.
import type { User } from '../types';

const USERS: (User & { password: string })[] = [
    { username: 'anushka.more@pitchman.in', password: 'Pitchmancs5104', role: 'user' },
    { username: 'minal.bhatnagar@pitchman.in', password: 'Pitchmancs7489', role: 'user' },
    { username: 'sachin@pitchman.in', password: 'pitchmanmgmt101', role: 'user' },
    { username: 'prathamesh@pitchman.in', password: 'pitchmanmgmt102', role: 'user' },
    { username: 'mandar.nalawade@pitchman.in', password: 'Pitchmansls6384', role: 'user' },
    { username: 'roshni.kamble@pitchman.in', password: 'Pitchmansls2349', role: 'user' },
    { username: 'pratik.mane@pitchman.in', password: 'Pitchmansls6141', role: 'user' },
    { username: 'bhakti.kadam@pitchman.in', password: 'Pitchmangd9211', role: 'user' },
    { username: 'prashant.koltharkar@pitchman.in', password: 'Pitchmangd9784', role: 'user' },
    { username: 'aniket.kamble@pitchman.in', password: 'Pitchmangd3216', role: 'user' },
    { username: 'admin', password: 'pitchmanmgmt102', role: 'admin' },
];

export const login = async (username: string, password: string): Promise<User> => {
    return new Promise((resolve, reject) => {
        // Simulate network delay
        setTimeout(() => {
            const user = USERS.find(
                (u) => u.username === username && u.password === password
            );
            if (user) {
                const { password, ...userWithoutPassword } = user;
                resolve(userWithoutPassword);
            } else {
                reject(new Error('Invalid username or password.'));
            }
        }, 500);
    });
};