import React from 'react';

interface HeaderProps {
    username?: string | null;
    onLogout?: () => void;
}

const Header: React.FC<HeaderProps> = ({ username, onLogout }) => {
    return (
        <header className="w-full flex items-center justify-between mb-8 py-4">
            {/* Left spacer to push title to center */}
            <div className="flex-1"></div>

            <div className="text-center">
                <h1 className="text-4xl sm:text-5xl font-bold text-gray-200 tracking-wide">
                    AI STUDIO
                </h1>
                <p className="text-gray-500 mt-2 text-base">
                    powered by PITCHMAN AI LABS
                </p>
            </div>

            {/* Right container for logout button, aligned to the end */}
            <div className="flex-1 flex justify-end">
             {username && onLogout && (
                <div className="flex items-center gap-4">
                    <button
                        onClick={onLogout}
                        className="bg-zinc-700 text-white font-semibold px-4 py-2 rounded-md hover:bg-zinc-600 transition-colors text-sm"
                    >
                        Logout
                    </button>
                </div>
            )}
            </div>
        </header>
    );
};

export default Header;