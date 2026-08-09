import React from 'react';
import { TabType } from '../types';

interface BottomNavProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 bg-[#16181D] shadow-[0_-4px_20px_rgba(0,0,0,0.5)] rounded-t-xl transition-all duration-300 ease-in-out border-t border-[#2D333F]">
      <ul className="flex justify-around items-center px-6 py-3 pb-7 w-full max-w-[500px] mx-auto">
        {/* Tab 1: Mood */}
        <li>
          <button
            type="button"
            onClick={() => onTabChange('mood')}
            className={`scale-95 active:scale-90 transition-all duration-300 ease-out flex flex-col items-center justify-center rounded-full px-5 py-1.5 group ${
              activeTab === 'mood'
                ? 'bg-[#6366F1]/20 text-[#6366F1] border border-[#6366F1]/30'
                : 'text-[#94A3B8] hover:bg-[#1A1D23] hover:text-[#F8FAFC]'
            }`}
          >
            <span
              className="material-symbols-outlined text-[24px] mb-0.5"
              style={{ fontVariationSettings: activeTab === 'mood' ? "'FILL' 1" : "'FILL' 0" }}
            >
              sentiment_satisfied
            </span>
            <span className="font-['Manrope'] text-[12px] font-semibold tracking-wide">Mood</span>
          </button>
        </li>

        {/* Tab 2: Refresh */}
        <li>
          <button
            type="button"
            onClick={() => onTabChange('refresh')}
            className={`scale-95 active:scale-90 transition-all duration-300 ease-out flex flex-col items-center justify-center rounded-full px-5 py-1.5 group ${
              activeTab === 'refresh'
                ? 'bg-[#6366F1]/20 text-[#6366F1] border border-[#6366F1]/30'
                : 'text-[#94A3B8] hover:bg-[#1A1D23] hover:text-[#F8FAFC]'
            }`}
          >
            <span
              className="material-symbols-outlined text-[24px] mb-0.5"
              style={{ fontVariationSettings: activeTab === 'refresh' ? "'FILL' 1" : "'FILL' 0" }}
            >
              self_care
            </span>
            <span className="font-['Manrope'] text-[12px] font-semibold tracking-wide">
              Refresh
            </span>
          </button>
        </li>

        {/* Tab 3: Progress */}
        <li>
          <button
            type="button"
            onClick={() => onTabChange('progress')}
            className={`scale-95 active:scale-90 transition-all duration-300 ease-out flex flex-col items-center justify-center rounded-full px-5 py-1.5 group ${
              activeTab === 'progress'
                ? 'bg-[#6366F1]/20 text-[#6366F1] border border-[#6366F1]/30'
                : 'text-[#94A3B8] hover:bg-[#1A1D23] hover:text-[#F8FAFC]'
            }`}
          >
            <span
              className="material-symbols-outlined text-[24px] mb-0.5"
              style={{ fontVariationSettings: activeTab === 'progress' ? "'FILL' 1" : "'FILL' 0" }}
            >
              monitoring
            </span>
            <span className="font-['Manrope'] text-[12px] font-semibold tracking-wide">
              Progress
            </span>
          </button>
        </li>
      </ul>
    </nav>
  );
};
