import React, { useState } from 'react';
import { MOODS } from '../data';
import { MoodType, MoodConfig, MoodEntry } from '../types';
import { OfficeDB } from '../db/officeDb';
import { Loader } from './Loader';
import { ErrorView } from './ErrorView';

interface MoodViewProps {
  onMoodLogged?: () => void;
  onNavigateToRefresh?: () => void;
}

export const MoodView: React.FC<MoodViewProps> = ({ onMoodLogged, onNavigateToRefresh }) => {
  const [selectedMood, setSelectedMood] = useState<MoodConfig | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [intensity, setIntensity] = useState<number>(3);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleSelectMood = (mood: MoodConfig) => {
    setSelectedMood(mood);
    setShowConfirmation(false);
    setError(null);
  };

  const handleConfirmMood = async () => {
    if (!selectedMood) return;
    setIsSaving(true);
    setError(null);

    try {
      await OfficeDB.addMood({
        mood: selectedMood.id,
        note: note.trim() || undefined,
        intensity,
      });
      setIsSaving(false);
      setShowConfirmation(true);
      if (onMoodLogged) onMoodLogged();
    } catch (err: any) {
      setIsSaving(false);
      setError(err?.message || 'Failed to record mood in Office DB. Please try again.');
    }
  };

  return (
    <main className="flex-grow flex flex-col items-center justify-center px-6 md:px-16 py-12 w-full max-w-[1100px] mx-auto pb-32 md:pb-12">
      {/* Center Prompt */}
      <div className="text-center mb-12 md:mb-16 max-w-2xl mx-auto space-y-3">
        <h2 className="font-['Manrope'] text-[26px] md:text-[32px] font-semibold leading-[32px] md:leading-[40px] tracking-tight text-[#F8FAFC]">
          How are you feeling right now?
        </h2>
        <p className="font-['Manrope'] text-[18px] leading-[28px] text-[#94A3B8]">
          Select the mood that best matches your current state.
        </p>
      </div>

      {/* Error state if DB save fails */}
      {error && (
        <ErrorView
          title="Office DB Connection Notice"
          message={error}
          onRetry={handleConfirmMood}
        />
      )}

      {/* Loading state during Office DB transaction */}
      {isSaving && <Loader message="Logging mood to Office DB..." />}

      {/* Confirmation feedback banner */}
      {showConfirmation && selectedMood && (
        <div className="w-full max-w-lg mb-8 p-6 rounded-2xl bg-[#22C55E]/15 border border-[#22C55E]/30 text-[#86EFAC] ambient-shadow flex flex-col items-center text-center animate-fadeIn">
          <div className="w-12 h-12 rounded-full bg-[#22C55E]/20 border border-[#22C55E]/40 flex items-center justify-center text-[#86EFAC] mb-3">
            <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              check_circle
            </span>
          </div>
          <h3 className="font-['Manrope'] text-[20px] font-semibold mb-1 text-white">
            Logged as {selectedMood.label}!
          </h3>
          <p className="font-['Manrope'] text-[15px] text-[#94A3B8] mb-4">
            Saved to your Office DB history. Take a moment to rest or explore micro-breaks.
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => {
                setShowConfirmation(false);
                setSelectedMood(null);
                setNote('');
              }}
              className="px-5 py-2 rounded-full bg-[#2D333F] text-[#F8FAFC] font-medium text-sm hover:bg-[#374151] transition-colors"
            >
              Log Another Mood
            </button>
            {onNavigateToRefresh && (
              <button
                type="button"
                onClick={onNavigateToRefresh}
                className="px-5 py-2 rounded-full bg-[#6366F1] text-white font-medium text-sm hover:bg-[#4F46E5] transition-colors shadow-sm"
              >
                Try Micro-Breaks
              </button>
            )}
          </div>
        </div>
      )}

      {/* Mood Selector Grid */}
      {!isSaving && !showConfirmation && (
        <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-8 md:gap-12 w-full max-w-4xl">
          {MOODS.map((m) => {
            const isSelected = selectedMood?.id === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleSelectMood(m)}
                className={`group flex flex-col items-center justify-center w-28 h-28 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full ${m.bgColor} ${m.textColor} border border-[#2D333F] ambient-shadow hover:ambient-shadow-hover transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] hover:-translate-y-2 focus:outline-none ${m.ringColor} ${
                  isSelected ? 'ring-4 ring-[#6366F1] scale-105 -translate-y-2 border-[#6366F1]' : ''
                }`}
              >
                <span
                  className="material-symbols-outlined text-4xl md:text-5xl mb-2 transition-transform duration-500 group-hover:scale-110"
                  style={{ fontVariationSettings: "'FILL' 0" }}
                >
                  {m.icon}
                </span>
                <span className="font-['Manrope'] text-[13px] font-semibold tracking-wide uppercase">
                  {m.label}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Mood Detail / Note Drawer Modal when a mood is tapped */}
      {selectedMood && !isSaving && !showConfirmation && (
        <div className="w-full max-w-lg mt-10 p-6 md:p-8 rounded-3xl bg-[#1A1D23] ambient-shadow border border-[#2D333F] flex flex-col items-center animate-fadeIn">
          <div className="flex items-center gap-3 mb-2">
            <span
              className={`material-symbols-outlined text-3xl ${selectedMood.textColor}`}
            >
              {selectedMood.icon}
            </span>
            <h3 className="font-['Manrope'] text-[22px] font-semibold text-[#F8FAFC] capitalize">
              Feeling {selectedMood.label}
            </h3>
          </div>
          <p className="font-['Manrope'] text-[14px] text-[#94A3B8] mb-6 text-center">
            {selectedMood.description}
          </p>

          <div className="w-full space-y-4 mb-6">
            <div>
              <label className="block text-xs font-semibold text-[#94A3B8] uppercase tracking-wider mb-2">
                Intensity Level (1-5)
              </label>
              <div className="flex justify-between items-center bg-[#0F1115] border border-[#2D333F] p-2 rounded-full">
                {[1, 2, 3, 4, 5].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setIntensity(lvl)}
                    className={`w-10 h-10 rounded-full font-semibold text-sm transition-all ${
                      intensity === lvl
                        ? 'bg-[#6366F1] text-white shadow-sm'
                        : 'text-[#94A3B8] hover:bg-[#1A1D23] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#94A3B8] uppercase tracking-wider mb-2">
                Optional Reflection / Note
              </label>
              <textarea
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="What is influencing your mood today?"
                className="w-full p-3 text-sm rounded-xl bg-[#0F1115] border border-[#2D333F] focus:border-[#6366F1] focus:outline-none transition-colors text-[#F8FAFC] placeholder-[#94A3B8]/60"
              />
            </div>
          </div>

          <div className="flex gap-3 w-full">
            <button
              type="button"
              onClick={() => setSelectedMood(null)}
              className="flex-1 py-3 rounded-full text-sm font-semibold bg-[#2D333F] text-[#94A3B8] hover:bg-[#374151] hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirmMood}
              className="flex-1 py-3 rounded-full text-sm font-semibold bg-[#6366F1] text-white hover:bg-[#4F46E5] transition-colors shadow-sm"
            >
              Save to Office DB
            </button>
          </div>
        </div>
      )}
    </main>
  );
};
