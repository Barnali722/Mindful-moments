import React from 'react';
import { UserProfile } from '../types';

interface HeaderProps {
  profile: UserProfile;
  onAvatarClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ profile, onAvatarClick }) => {
  return (
    <header className="w-full top-0 sticky z-50 bg-[#16181D] transition-all duration-300 ease-in-out border-b border-[#2D333F]">
      <div className="flex items-center justify-between px-6 md:px-16 py-4 max-w-[1100px] mx-auto">
        {/* Leading Icon & App Title */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Menu"
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#1A1D23] transition-colors duration-300 text-[#6366F1]"
          >
            <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              spa
            </span>
          </button>
          <h1 className="font-['Manrope'] text-[24px] font-semibold leading-[32px] tracking-tight text-[#F8FAFC]">
            Mindful Moments
          </h1>
        </div>

        {/* Trailing Avatar */}
        <button
          type="button"
          onClick={onAvatarClick}
          aria-label="Profile"
          className="w-10 h-10 rounded-full overflow-hidden hover:opacity-80 transition-all duration-300 flex-shrink-0 border-2 border-[#2D333F] hover:border-[#6366F1] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#6366F1]/40"
        >
          <img
            alt={profile.name || 'User profile'}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            src={profile.avatarUrl}
            onError={(e) => {
              // Fallback if image load fails
              (e.target as HTMLImageElement).src =
                'https://lh3.googleusercontent.com/aida-public/AB6AXuAe169CSfwqSKEmMBmHnNAyNOVQ1q-z3eD1i7YA2OkIydv212r-8bckHmoC1htBkYGz5ACMalH37dH7xsh4c4yGfw1CTIE3kJfjfsJk-9i9DdGpLrvtPc8EARziysR0HzDry0tHU7GdFV3pIIRsUmPxzoqDAp3qicY9cIe8_97VuqmWXXvQkfJzqnwulpPb0izsoNWWT1fgeoANgEZryo_nDqu6XGvQxTt3uv2pZdIaCXhdraO-w44lfw';
            }}
          />
        </button>
      </div>
    </header>
  );
};
