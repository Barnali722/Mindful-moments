import React from 'react';

interface ErrorViewProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export const ErrorView: React.FC<ErrorViewProps> = ({
  title = 'Something went wrong',
  message,
  onRetry,
}) => {
  return (
    <div className="bg-[#2D1A1A] border border-[#EF4444]/40 text-[#FCA5A5] rounded-2xl p-6 md:p-8 max-w-lg mx-auto my-6 ambient-shadow flex flex-col items-center text-center">
      <div className="w-12 h-12 rounded-full bg-[#EF4444]/20 flex items-center justify-center mb-3">
        <span className="material-symbols-outlined text-[28px] text-[#EF4444]">
          warning
        </span>
      </div>
      <h3 className="font-['Manrope'] text-[20px] font-semibold mb-2 text-white">{title}</h3>
      <p className="font-['Manrope'] text-[15px] opacity-90 mb-6 leading-relaxed">
        {message}
      </p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="bg-[#EF4444] text-white font-['Manrope'] text-[14px] font-semibold px-6 py-2.5 rounded-full hover:bg-[#DC2626] transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-[#EF4444]"
        >
          Try Again
        </button>
      )}
    </div>
  );
};
