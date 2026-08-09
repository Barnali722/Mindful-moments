import React, { useState } from 'react';
import { REFRESH_ACTIVITIES } from '../data';
import { RefreshActivity } from '../types';
import { OfficeDB } from '../db/officeDb';
import { Loader } from './Loader';
import { ErrorView } from './ErrorView';

export const RefreshView: React.FC = () => {
  const [activeActivity, setActiveActivity] = useState<RefreshActivity | null>(null);
  const [isLogging, setIsLogging] = useState(false);
  const [completedMessage, setCompletedMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const handleStartActivity = (act: RefreshActivity) => {
    setActiveActivity(act);
    setActiveStepIndex(0);
    setCompletedMessage(null);
    setError(null);
  };

  const handleCompleteActivity = async () => {
    if (!activeActivity) return;
    setIsLogging(true);
    setError(null);

    try {
      await OfficeDB.logSession(
        activeActivity.id,
        activeActivity.title,
        activeActivity.durationMinutes
      );
      setIsLogging(false);
      setCompletedMessage(`Logged ${activeActivity.title} session in Office DB!`);
      setActiveActivity(null);
    } catch (err: any) {
      setIsLogging(false);
      setError(err?.message || 'Failed to record completed session in Office DB.');
    }
  };

  return (
    <main className="flex-grow w-full max-w-[1100px] mx-auto px-6 md:px-16 py-8 md:py-12 pb-32 md:pb-12">
      {/* Hero Section */}
      <section className="mb-12 relative z-10">
        <h2 className="font-['Manrope'] text-[26px] md:text-[32px] font-semibold leading-[32px] md:leading-[40px] text-[#F8FAFC] mb-2">
          Refresh Library
        </h2>
        <p className="font-['Manrope'] text-[18px] leading-[28px] text-[#94A3B8] max-w-2xl">
          Quick micro-breaks designed to help you reset, refocus, and release tension without leaving your desk.
        </p>
      </section>

      {/* Completed feedback message */}
      {completedMessage && (
        <div className="mb-8 p-4 rounded-xl bg-[#22C55E]/15 border border-[#22C55E]/30 text-[#86EFAC] flex items-center justify-between ambient-shadow">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-2xl text-[#22C55E]">
              task_alt
            </span>
            <span className="font-['Manrope'] text-sm font-semibold">{completedMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setCompletedMessage(null)}
            className="text-xs font-semibold uppercase tracking-wider underline hover:opacity-80"
          >
            Dismiss
          </button>
        </div>
      )}

      {error && (
        <ErrorView
          title="Office DB Error"
          message={error}
          onRetry={handleCompleteActivity}
        />
      )}

      {isLogging && <Loader message="Saving completed session to Office DB..." />}

      {/* Active Session Guide Modal */}
      {activeActivity && !isLogging && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1A1D23] rounded-3xl p-6 md:p-8 max-w-lg w-full ambient-shadow relative animate-fadeIn border border-[#2D333F]">
            <button
              type="button"
              onClick={() => setActiveActivity(null)}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#0F1115] border border-[#2D333F] flex items-center justify-center text-[#94A3B8] hover:bg-[#2D333F] hover:text-white"
            >
              <span className="material-symbols-outlined text-lg">close</span>
            </button>

            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-full bg-[#6366F1]/20 border border-[#6366F1]/30 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl text-[#A5B4FC]">
                  {activeActivity.icon}
                </span>
              </div>
              <div>
                <h3 className="font-['Manrope'] text-[22px] font-semibold text-[#F8FAFC]">
                  {activeActivity.title}
                </h3>
                <span className="font-['Manrope'] text-xs font-semibold text-[#94A3B8] uppercase tracking-wider">
                  {activeActivity.durationMinutes} min session
                </span>
              </div>
            </div>

            <p className="font-['Manrope'] text-[15px] text-[#94A3B8] mb-6">
              {activeActivity.subtitle}
            </p>

            {/* Step-by-step guidance */}
            {activeActivity.guideSteps && (
              <div className="bg-[#0F1115] border border-[#2D333F] p-5 rounded-2xl mb-6">
                <h4 className="font-['Manrope'] text-xs font-bold text-[#94A3B8] uppercase tracking-wider mb-3">
                  Guided Steps ({activeStepIndex + 1} of {activeActivity.guideSteps.length})
                </h4>
                <p className="font-['Manrope'] text-[16px] text-[#F8FAFC] font-medium leading-relaxed min-h-[60px]">
                  {activeActivity.guideSteps[activeStepIndex]}
                </p>
                <div className="flex justify-between items-center mt-4 pt-3 border-t border-[#2D333F]">
                  <button
                    type="button"
                    disabled={activeStepIndex === 0}
                    onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                    className="text-xs font-semibold text-[#94A3B8] disabled:opacity-30 hover:underline"
                  >
                    &larr; Previous Step
                  </button>

                  <button
                    type="button"
                    disabled={activeStepIndex === activeActivity.guideSteps.length - 1}
                    onClick={() =>
                      setActiveStepIndex((prev) =>
                        Math.min(activeActivity.guideSteps!.length - 1, prev + 1)
                      )
                    }
                    className="text-xs font-semibold text-[#6366F1] disabled:opacity-30 hover:underline"
                  >
                    Next Step &rarr;
                  </button>
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setActiveActivity(null)}
                className="flex-1 py-3 rounded-full text-sm font-semibold bg-[#2D333F] text-[#94A3B8] hover:bg-[#374151] hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleCompleteActivity}
                className="flex-1 py-3 rounded-full text-sm font-semibold bg-[#6366F1] text-white hover:bg-[#4F46E5] transition-colors shadow-sm"
              >
                Mark Complete in Office DB
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bento Grid Layout for Micro-breaks */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 auto-rows-[160px] md:auto-rows-[180px]">
        {/* Item 1: Large Box Breathing */}
        <button
          type="button"
          onClick={() => handleStartActivity(REFRESH_ACTIVITIES[0])}
          className="md:col-span-8 row-span-1 rounded-2xl bg-[#1A1D23] ambient-shadow p-6 flex items-center justify-between hover:-translate-y-1 hover:border-[#6366F1]/50 transition-all duration-300 relative overflow-hidden group text-left w-full border border-[#2D333F]"
        >
          <div className="absolute -right-12 -top-12 w-48 h-48 bg-[#6366F1]/10 rounded-full blur-2xl transition-transform duration-700 group-hover:scale-150" />
          <div className="z-10 flex items-center gap-6">
            <div className="w-16 h-16 rounded-full bg-[#22C55E]/20 border border-[#22C55E]/30 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[32px] text-[#86EFAC]">
                air
              </span>
            </div>
            <div>
              <h3 className="font-['Manrope'] text-[24px] font-semibold text-[#F8FAFC] mb-1">
                {REFRESH_ACTIVITIES[0].title}
              </h3>
              <p className="font-['Manrope'] text-[16px] text-[#94A3B8] line-clamp-1">
                {REFRESH_ACTIVITIES[0].subtitle}
              </p>
            </div>
          </div>
          <div className="z-10 bg-[#2D333F] rounded-full px-4 py-2 hidden sm:block">
            <span className="font-['Manrope'] text-[13px] font-semibold text-[#94A3B8]">
              {REFRESH_ACTIVITIES[0].durationMinutes} min
            </span>
          </div>
        </button>

        {/* Item 2: Quick Stretch */}
        <button
          type="button"
          onClick={() => handleStartActivity(REFRESH_ACTIVITIES[1])}
          className="md:col-span-4 row-span-1 rounded-2xl bg-[#1A1D23] ambient-shadow p-6 flex flex-col justify-between hover:-translate-y-1 hover:border-[#6366F1]/50 transition-all duration-300 relative overflow-hidden group text-left w-full border border-[#2D333F]"
        >
          <div className="flex justify-between items-start z-10 w-full">
            <div className="w-12 h-12 rounded-full bg-[#6366F1]/20 border border-[#6366F1]/30 flex items-center justify-center">
              <span className="material-symbols-outlined text-[24px] text-[#A5B4FC]">
                accessibility_new
              </span>
            </div>
            <span className="font-['Manrope'] text-[13px] font-semibold text-[#94A3B8]">
              {REFRESH_ACTIVITIES[1].durationMinutes} min
            </span>
          </div>
          <div className="z-10 mt-auto">
            <h3 className="font-['Manrope'] text-[24px] font-semibold text-[#F8FAFC]">
              {REFRESH_ACTIVITIES[1].title}
            </h3>
          </div>
        </button>

        {/* Item 3: Silent Observation */}
        <button
          type="button"
          onClick={() => handleStartActivity(REFRESH_ACTIVITIES[2])}
          className="md:col-span-4 row-span-1 rounded-2xl bg-[#1A1D23] ambient-shadow p-6 flex flex-col justify-between hover:-translate-y-1 hover:border-[#6366F1]/50 transition-all duration-300 text-left w-full border border-[#2D333F]"
        >
          <div className="flex justify-between items-start z-10 w-full">
            <div className="w-12 h-12 rounded-full bg-[#0F1115] border border-[#2D333F] flex items-center justify-center">
              <span className="material-symbols-outlined text-[24px] text-[#94A3B8]">
                visibility
              </span>
            </div>
            <span className="font-['Manrope'] text-[13px] font-semibold text-[#94A3B8]">
              {REFRESH_ACTIVITIES[2].durationMinutes} min
            </span>
          </div>
          <div className="z-10 mt-auto">
            <h3 className="font-['Manrope'] text-[24px] font-semibold text-[#F8FAFC]">
              {REFRESH_ACTIVITIES[2].title}
            </h3>
          </div>
        </button>

        {/* Item 4: Neck Release (Image Background) */}
        <button
          type="button"
          onClick={() => handleStartActivity(REFRESH_ACTIVITIES[3])}
          className="md:col-span-4 row-span-1 rounded-2xl ambient-shadow flex flex-col justify-end hover:-translate-y-1 transition-all duration-300 relative overflow-hidden text-left w-full group border border-[#2D333F]"
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 opacity-60"
            style={{ backgroundImage: `url('${REFRESH_ACTIVITIES[3].bgImage}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1115] via-[#0F1115]/50 to-transparent" />
          <div className="relative z-10 p-6">
            <div className="flex justify-between items-end w-full">
              <h3 className="font-['Manrope'] text-[24px] font-semibold text-white">
                {REFRESH_ACTIVITIES[3].title}
              </h3>
              <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px] text-white">
                  play_arrow
                </span>
              </div>
            </div>
          </div>
        </button>

        {/* Item 5: Desk Posture Reset */}
        <button
          type="button"
          onClick={() => handleStartActivity(REFRESH_ACTIVITIES[4])}
          className="md:col-span-4 row-span-1 rounded-2xl bg-[#1A1D23] ambient-shadow p-6 flex flex-col justify-between hover:-translate-y-1 hover:border-[#6366F1]/50 transition-all duration-300 text-left w-full border border-[#2D333F]"
        >
          <div className="flex justify-between items-start z-10 w-full">
            <div className="w-12 h-12 rounded-full bg-[#6366F1]/20 border border-[#6366F1]/30 flex items-center justify-center">
              <span className="material-symbols-outlined text-[24px] text-[#6366F1]">
                chair_alt
              </span>
            </div>
            <span className="font-['Manrope'] text-[13px] font-semibold text-[#94A3B8]">
              {REFRESH_ACTIVITIES[4].durationMinutes} min
            </span>
          </div>
          <div className="z-10 mt-auto">
            <h3 className="font-['Manrope'] text-[24px] font-semibold text-[#F8FAFC]">
              {REFRESH_ACTIVITIES[4].title}
            </h3>
          </div>
        </button>

        {/* Item 6: Eye Strain Relief */}
        <button
          type="button"
          onClick={() => handleStartActivity(REFRESH_ACTIVITIES[5])}
          className="md:col-span-6 row-span-1 rounded-2xl bg-[#1A1D23] ambient-shadow p-6 flex items-center gap-6 hover:-translate-y-1 hover:border-[#6366F1]/50 transition-all duration-300 text-left w-full border border-[#2D333F]"
        >
          <div className="w-16 h-16 rounded-full bg-[#6366F1]/20 border border-[#6366F1]/30 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[32px] text-[#A5B4FC]">
              remove_red_eye
            </span>
          </div>
          <div>
            <h3 className="font-['Manrope'] text-[24px] font-semibold text-[#F8FAFC] mb-1">
              {REFRESH_ACTIVITIES[5].title}
            </h3>
            <p className="font-['Manrope'] text-[16px] text-[#94A3B8] line-clamp-1">
              {REFRESH_ACTIVITIES[5].subtitle}
            </p>
          </div>
        </button>

        {/* Item 7: Mindful Sips */}
        <button
          type="button"
          onClick={() => handleStartActivity(REFRESH_ACTIVITIES[6])}
          className="md:col-span-6 row-span-1 rounded-2xl bg-[#1A1D23] ambient-shadow p-6 flex items-center gap-6 hover:-translate-y-1 hover:border-[#6366F1]/50 transition-all duration-300 text-left w-full border border-[#2D333F]"
        >
          <div className="w-16 h-16 rounded-full bg-[#38BDF8]/20 border border-[#38BDF8]/30 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[32px] text-[#38BDF8]">
              local_drink
            </span>
          </div>
          <div>
            <h3 className="font-['Manrope'] text-[24px] font-semibold text-[#F8FAFC] mb-1">
              {REFRESH_ACTIVITIES[6].title}
            </h3>
            <p className="font-['Manrope'] text-[16px] text-[#94A3B8] line-clamp-1">
              {REFRESH_ACTIVITIES[6].subtitle}
            </p>
          </div>
        </button>
      </div>
    </main>
  );
};
