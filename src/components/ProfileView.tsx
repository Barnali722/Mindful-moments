import React, { useEffect, useState } from 'react';
import { UserProfile, Preferences } from '../types';
import { OfficeDB } from '../db/officeDb';
import { Loader } from './Loader';
import { ErrorView } from './ErrorView';

interface ProfileViewProps {
  onProfileUpdated?: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ onProfileUpdated }) => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [prefs, setPrefs] = useState<Preferences | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [editRole, setEditRole] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const loadData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [p, pr] = await Promise.all([
        OfficeDB.getProfile(),
        OfficeDB.getPreferences(),
      ]);
      setProfile(p);
      setPrefs(pr);
      setEditName(p.name);
      setEditRole(p.role);
      setIsLoading(false);
    } catch (err: any) {
      setIsLoading(false);
      setError(err?.message || 'Failed to load profile settings from Office DB.');
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleToggleReminder = async () => {
    if (!prefs) return;
    const newStatus = !prefs.dailyReminder;
    setPrefs((prev) => (prev ? { ...prev, dailyReminder: newStatus } : null));
    try {
      await OfficeDB.updatePreferences({ dailyReminder: newStatus });
    } catch (err) {
      console.error('Failed to update preference:', err);
    }
  };

  const handleSaveProfile = async () => {
    if (!editName.trim()) return;
    setIsSaving(true);
    setError(null);

    try {
      const updated = await OfficeDB.updateProfile({
        name: editName.trim(),
        role: editRole.trim(),
      });
      setProfile(updated);
      setIsSaving(false);
      setIsEditing(false);
      setSuccessMessage('Profile details updated in Office DB.');
      if (onProfileUpdated) onProfileUpdated();
    } catch (err: any) {
      setIsSaving(false);
      setError(err?.message || 'Failed to save profile changes to Office DB.');
    }
  };

  const handleResetDB = async () => {
    if (window.confirm('Reset Office DB to default initial data?')) {
      setIsLoading(true);
      await OfficeDB.resetDatabase();
      await loadData();
      if (onProfileUpdated) onProfileUpdated();
    }
  };

  return (
    <main className="flex-grow w-full max-w-[1100px] mx-auto px-6 md:px-16 py-8 md:py-12 flex flex-col items-center pb-32 md:pb-12">
      {error && (
        <ErrorView
          title="Office DB Settings Error"
          message={error}
          onRetry={loadData}
        />
      )}

      {successMessage && (
        <div className="w-full max-w-md mb-6 p-4 rounded-xl bg-[#22C55E]/15 border border-[#22C55E]/30 text-[#86EFAC] flex items-center justify-between text-sm font-semibold">
          <span>{successMessage}</span>
          <button
            type="button"
            onClick={() => setSuccessMessage(null)}
            className="uppercase tracking-wider text-xs underline"
          >
            Close
          </button>
        </div>
      )}

      {isLoading ? (
        <Loader message="Fetching account settings from Office DB..." />
      ) : profile && prefs ? (
        <>
          {/* Profile Overview Card */}
          <section className="w-full max-w-md bg-[#1A1D23] rounded-2xl soft-shadow p-8 mb-8 flex flex-col items-center text-center transition-all hover:shadow-md border border-[#2D333F]">
            <div className="w-24 h-24 rounded-full overflow-hidden mb-6 relative border-2 border-[#6366F1]">
              <img
                alt="Profile Avatar"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                src={profile.avatarUrl}
              />
            </div>

            {isEditing ? (
              <div className="w-full space-y-3 mb-6">
                <div>
                  <label className="block text-xs font-semibold text-[#94A3B8] uppercase text-left mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full p-2.5 text-sm rounded-xl bg-[#0F1115] border border-[#2D333F] text-[#F8FAFC] font-medium focus:border-[#6366F1] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#94A3B8] uppercase text-left mb-1">
                    Major / Status
                  </label>
                  <input
                    type="text"
                    value={editRole}
                    onChange={(e) => setEditRole(e.target.value)}
                    className="w-full p-2.5 text-sm rounded-xl bg-[#0F1115] border border-[#2D333F] text-[#F8FAFC] focus:border-[#6366F1] focus:outline-none"
                  />
                </div>
                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="flex-1 py-2 text-xs font-semibold rounded-full bg-[#2D333F] text-[#94A3B8] hover:bg-[#374151]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveProfile}
                    disabled={isSaving}
                    className="flex-1 py-2 text-xs font-semibold rounded-full bg-[#6366F1] text-white hover:bg-[#4F46E5]"
                  >
                    {isSaving ? 'Saving...' : 'Save to Office DB'}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h2 className="font-['Manrope'] text-[26px] font-semibold text-[#F8FAFC] mb-1">
                  {profile.name}
                </h2>
                <p className="font-['Manrope'] text-[16px] text-[#94A3B8] mb-6">
                  {profile.role}
                </p>
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="bg-[#6366F1] text-white font-['Manrope'] text-[13px] font-semibold px-6 py-2.5 rounded-full hover:bg-[#4F46E5] transition-all shadow-sm"
                >
                  Edit Profile
                </button>
              </>
            )}
          </section>

          {/* Preferences Minimal Section */}
          <section className="w-full max-w-md flex flex-col gap-3">
            <h3 className="font-['Manrope'] text-[13px] font-semibold text-[#94A3B8] uppercase tracking-wider mb-1 ml-2">
              Preferences
            </h3>

            <div className="bg-[#1A1D23] rounded-2xl soft-shadow p-6 flex items-center justify-between border border-[#2D333F] hover:bg-[#252a34] cursor-pointer group transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#6366F1]/20 border border-[#6366F1]/30 flex items-center justify-center text-[#A5B4FC]">
                  <span className="material-symbols-outlined text-xl">
                    notifications_active
                  </span>
                </div>
                <div>
                  <p className="font-['Manrope'] text-[18px] font-medium text-[#F8FAFC]">
                    Daily Reminder
                  </p>
                  <p className="font-['Manrope'] text-[14px] text-[#94A3B8]">
                    Gentle nudge to log your mood
                  </p>
                </div>
              </div>

              {/* Custom Minimal Toggle */}
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={prefs.dailyReminder}
                  onChange={handleToggleReminder}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-[#2D333F] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#6366F1]" />
              </label>
            </div>

            {/* Reset Database Button */}
            <div
              onClick={handleResetDB}
              className="bg-[#1A1D23] rounded-2xl soft-shadow p-6 flex items-center justify-between border border-[#2D333F] hover:bg-[#2D1A1A] hover:border-[#EF4444]/40 cursor-pointer group transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#0F1115] border border-[#2D333F] flex items-center justify-center text-[#94A3B8] group-hover:bg-[#EF4444]/20 group-hover:text-[#FCA5A5] transition-colors">
                  <span className="material-symbols-outlined text-xl">restart_alt</span>
                </div>
                <div>
                  <p className="font-['Manrope'] text-[18px] font-medium text-[#F8FAFC] group-hover:text-[#FCA5A5]">
                    Reset Office DB
                  </p>
                  <p className="font-['Manrope'] text-[12px] text-[#94A3B8]">
                    Restore initial sample dataset
                  </p>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : null}
    </main>
  );
};
