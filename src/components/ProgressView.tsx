import React, { useEffect, useState } from 'react';
import { MoodEntry, CompletedSession } from '../types';
import { OfficeDB } from '../db/officeDb';
import { Loader } from './Loader';
import { ErrorView } from './ErrorView';
import { MOODS } from '../data';

export const ProgressView: React.FC = () => {
  const [moods, setMoods] = useState<MoodEntry[]>([]);
  const [sessions, setSessions] = useState<CompletedSession[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [fetchedMoods, fetchedSessions] = await Promise.all([
        OfficeDB.getMoods(),
        OfficeDB.getCompletedSessions(),
      ]);
      setMoods(fetchedMoods);
      setSessions(fetchedSessions);
      setIsLoading(false);
    } catch (err: any) {
      setIsLoading(false);
      setError(err?.message || 'Failed to fetch analytics from Office DB.');
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDeleteEntry = async (id: string) => {
    try {
      await OfficeDB.deleteMood(id);
      setMoods((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      console.error('Failed to delete entry:', err);
    }
  };

  // Compute stats
  const totalLogs = moods.length;
  const totalSessions = sessions.length;
  const totalMindfulMinutes = sessions.reduce((acc, s) => acc + s.durationMinutes, 0);

  // Most frequent mood
  const moodCounts: Record<string, number> = {};
  moods.forEach((m) => {
    moodCounts[m.mood] = (moodCounts[m.mood] || 0) + 1;
  });

  let topMoodKey = 'calm';
  let maxCount = 0;
  Object.entries(moodCounts).forEach(([k, count]) => {
    if (count > maxCount) {
      maxCount = count;
      topMoodKey = k;
    }
  });

  const topMoodConfig = MOODS.find((m) => m.id === topMoodKey) || MOODS[1];

  return (
    <main className="max-w-[1100px] mx-auto px-6 md:px-16 py-8 md:py-12 flex flex-col gap-12 pb-32 md:pb-12">
      {/* Header Section */}
      <section className="flex flex-col gap-3 text-center items-center justify-center pt-4">
        <h2 className="font-['Manrope'] text-[26px] md:text-[32px] font-semibold leading-[32px] md:leading-[40px] text-[#F8FAFC]">
          Your week in flow
        </h2>
        <p className="font-['Manrope'] text-[18px] text-[#94A3B8] max-w-lg">
          A quiet look at your moments of calm over the past few days.
        </p>
      </section>

      {error && (
        <ErrorView
          title="Office DB Fetch Error"
          message={error}
          onRetry={loadData}
        />
      )}

      {isLoading ? (
        <Loader message="Analyzing Office DB records..." />
      ) : (
        <>
          {/* Wave / Calm Visualization Section */}
          <section className="w-full bg-[#1A1D23] rounded-3xl p-8 md:p-12 ambient-shadow flex flex-col items-center justify-center min-h-[380px] relative overflow-hidden border border-[#2D333F]">
            {/* Abstract Gradient Background */}
            <div
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 30% 50%, #6366F1 0%, transparent 50%), radial-gradient(circle at 70% 60%, #22C55E 0%, transparent 50%)',
              }}
            />

            <div className="z-10 flex flex-col items-center gap-10 w-full max-w-2xl">
              <div className="flex justify-between w-full text-[#94A3B8] font-['Manrope'] text-[13px] font-semibold uppercase tracking-wider px-4">
                <span>Earlier</span>
                <span>Recent</span>
              </div>

              {/* Soft Circles Visualization matching mockup */}
              <div className="flex items-end justify-between w-full h-44 px-4 sm:px-8 gap-3 sm:gap-6">
                {/* Day 1 */}
                <div className="flex flex-col items-center gap-2 group">
                  <div className="w-10 sm:w-12 h-16 rounded-full bg-[#6366F1]/40 calm-circle blur-[2px] transition-all duration-700 group-hover:blur-none group-hover:-translate-y-2 group-hover:scale-110" />
                </div>
                {/* Day 2 */}
                <div className="flex flex-col items-center gap-2 group">
                  <div className="w-12 sm:w-16 h-24 rounded-full bg-[#22C55E]/40 calm-circle blur-[4px] transition-all duration-700 group-hover:blur-none group-hover:-translate-y-2 group-hover:scale-110" />
                </div>
                {/* Day 3 */}
                <div className="flex flex-col items-center gap-2 group">
                  <div className="w-10 sm:w-14 h-20 rounded-full bg-[#38BDF8]/40 calm-circle blur-[3px] transition-all duration-700 group-hover:blur-none group-hover:-translate-y-2 group-hover:scale-110" />
                </div>
                {/* Day 4 */}
                <div className="flex flex-col items-center gap-2 group">
                  <div className="w-14 sm:w-20 h-32 rounded-full bg-[#6366F1]/50 calm-circle blur-[5px] transition-all duration-700 group-hover:blur-none group-hover:-translate-y-2 group-hover:scale-110" />
                </div>
                {/* Day 5 */}
                <div className="flex flex-col items-center gap-2 group">
                  <div className="w-12 sm:w-16 h-28 rounded-full bg-[#A855F7]/40 calm-circle blur-[3px] transition-all duration-700 group-hover:blur-none group-hover:-translate-y-2 group-hover:scale-110" />
                </div>
                {/* Day 6 */}
                <div className="flex flex-col items-center gap-2 group">
                  <div className="w-16 sm:w-24 h-36 sm:h-40 rounded-full bg-[#6366F1]/60 calm-circle blur-[6px] transition-all duration-700 group-hover:blur-none group-hover:-translate-y-2 group-hover:scale-110" />
                </div>
              </div>

              <div className="bg-[#0F1115]/80 px-6 py-3 rounded-full backdrop-blur-sm border border-[#2D333F]">
                <p className="font-['Manrope'] text-[16px] text-[#F8FAFC] flex items-center gap-2">
                  <span
                    className="material-symbols-outlined text-[#6366F1] text-[20px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    self_improvement
                  </span>
                  Your vibe has been increasingly settled.
                </p>
              </div>
            </div>
          </section>

          {/* Insights Bento Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Rest Card */}
            <div className="bg-[#1A1D23] rounded-2xl p-6 ambient-shadow flex flex-col gap-3 border border-[#2D333F]">
              <div className="flex items-center gap-3">
                <div className="bg-[#6366F1]/20 border border-[#6366F1]/30 p-3 rounded-full text-[#A5B4FC]">
                  <span
                    className="material-symbols-outlined text-2xl"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    bedtime
                  </span>
                </div>
                <h3 className="font-['Manrope'] text-[24px] font-semibold text-[#F8FAFC]">
                  Restful Patterns
                </h3>
              </div>
              <p className="font-['Manrope'] text-[16px] text-[#94A3B8] mt-1">
                Nights following a 'Refresh' session seem to lead to smoother mornings. You've logged{' '}
                <strong className="text-[#F8FAFC] font-semibold">{totalSessions} micro-break sessions</strong> ({totalMindfulMinutes} mins total).
              </p>
            </div>

            {/* Focus Card */}
            <div className="bg-[#1A1D23] rounded-2xl p-6 ambient-shadow flex flex-col gap-3 border border-[#2D333F]">
              <div className="flex items-center gap-3">
                <div className="bg-[#22C55E]/20 border border-[#22C55E]/30 p-3 rounded-full text-[#86EFAC]">
                  <span
                    className="material-symbols-outlined text-2xl"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    psychology
                  </span>
                </div>
                <h3 className="font-['Manrope'] text-[24px] font-semibold text-[#F8FAFC]">
                  Mental Clarity
                </h3>
              </div>
              <p className="font-['Manrope'] text-[16px] text-[#94A3B8] mt-1">
                Gentle sustained focus observed. Most frequent state:{' '}
                <strong className="text-[#F8FAFC] font-semibold capitalize">{topMoodConfig.label}</strong> with{' '}
                <strong className="text-[#F8FAFC] font-semibold">{totalLogs} total mood check-ins</strong>.
              </p>
            </div>
          </section>

          {/* Recent History in Office DB */}
          <section className="bg-[#1A1D23] rounded-2xl p-6 md:p-8 ambient-shadow border border-[#2D333F]">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#6366F1]">
                  database
                </span>
                <h3 className="font-['Manrope'] text-[20px] font-semibold text-[#F8FAFC]">
                  Office DB Journal History
                </h3>
              </div>
              <span className="font-['Manrope'] text-xs font-semibold text-[#94A3B8] uppercase tracking-wider bg-[#0F1115] border border-[#2D333F] px-3 py-1 rounded-full">
                {moods.length} Entries
              </span>
            </div>

            {moods.length === 0 ? (
              <p className="font-['Manrope'] text-sm text-[#94A3B8] text-center py-6">
                No entries stored in Office DB yet. Log your mood on the home tab!
              </p>
            ) : (
              <div className="space-y-3">
                {moods.slice(0, 8).map((m) => {
                  const mConfig = MOODS.find((cfg) => cfg.id === m.mood) || MOODS[1];
                  const dateStr = new Date(m.timestamp).toLocaleDateString(undefined, {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  });

                  return (
                    <div
                      key={m.id}
                      className="flex items-center justify-between p-3.5 rounded-xl bg-[#0F1115] border border-[#2D333F] hover:bg-[#252a34] transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${mConfig.bgColor} ${mConfig.textColor}`}
                        >
                          <span className="material-symbols-outlined text-xl">
                            {mConfig.icon}
                          </span>
                        </div>
                        <div>
                          <p className="font-['Manrope'] text-sm font-semibold text-[#F8FAFC] capitalize">
                            {m.mood} {m.intensity ? `• Intensity ${m.intensity}/5` : ''}
                          </p>
                          <p className="font-['Manrope'] text-xs text-[#94A3B8]">
                            {m.note || dateStr}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDeleteEntry(m.id)}
                        aria-label="Delete entry"
                        className="text-[#94A3B8] hover:text-[#EF4444] p-1.5 rounded-lg hover:bg-[#1A1D23] transition-colors"
                      >
                        <span className="material-symbols-outlined text-lg">delete</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
};
