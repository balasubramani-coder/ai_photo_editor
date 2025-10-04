import React, { useState } from 'react';
import { login } from '../services/authService';
import Spinner from './Spinner';
import type { User } from '../types';

interface LoginPageProps {
    onLoginSuccess: (user: User) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsLoading(true);

        try {
            const user = await login(username, password);
            onLoginSuccess(user);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4">
            <header className="w-full text-center mb-12">
                <h1 className="text-4xl sm:text-5xl font-bold text-gray-200 tracking-wide">
                    AI STUDIO
                </h1>
                <p className="text-gray-500 mt-2 text-base">
                    powered by PITCHMAN AI LABS
                </p>
            </header>
            <main className="w-full max-w-sm">
                <div className="bg-[#1e1f20] border border-zinc-700 rounded-lg p-8 shadow-2xl">
                    <h2 className="text-2xl font-semibold text-center text-gray-200 mb-6">
                        Login
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label
                                htmlFor="username"
                                className="block text-sm font-medium text-gray-400"
                            >
                                Username
                            </label>
                            <input
                                id="username"
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                className="mt-1 block w-full bg-zinc-800 border border-zinc-600 rounded-md shadow-sm py-2 px-3 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-yellow-400 focus:border-yellow-400 sm:text-sm"
                                placeholder="e.g., sachin@pitchman.in"
                                autoFocus
                            />
                        </div>
                        <div>
                            <label
                                htmlFor="password"
                                className="block text-sm font-medium text-gray-400"
                            >
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="mt-1 block w-full bg-zinc-800 border border-zinc-600 rounded-md shadow-sm py-2 px-3 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-yellow-400 focus:border-yellow-400 sm:text-sm"
                                placeholder="••••••••"
                            />
                        </div>
                        {error && (
                            <div className="text-red-400 bg-red-900/30 p-3 rounded-md text-sm text-center">
                                {error}
                            </div>
                        )}
                        <div>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-black bg-yellow-400 hover:bg-yellow-500 disabled:bg-zinc-700 disabled:text-gray-500 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-zinc-900 focus:ring-yellow-500 transition-colors"
                            >
                                {isLoading ? <Spinner className="h-5 w-5" /> : 'Login'}
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
};

export default LoginPage;