import React from 'react';

interface LoaderProps {
  message?: string;
}

export const Loader: React.FC<LoaderProps> = ({ message = 'Connecting to Office DB...' }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center my-8">
      <div className="relative w-16 h-16 mb-4">
        <div className="absolute inset-0 rounded-full border-4 border-[#6366F1]/20 animate-ping" />
        <div className="w-16 h-16 rounded-full border-4 border-[#6366F1] border-t-transparent animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center text-[#6366F1]">
          <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            spa
          </span>
        </div>
      </div>
      <p className="font-['Manrope'] text-[16px] font-medium text-[#94A3B8] animate-pulse">
        {message}
      </p>
    </div>
  );
};
