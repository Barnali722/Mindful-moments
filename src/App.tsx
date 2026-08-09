import React, { useEffect, useState } from 'react';
import { TabType, UserProfile } from './types';
import { OfficeDB } from './db/officeDb';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { MoodView } from './components/MoodView';
import { RefreshView } from './components/RefreshView';
import { ProgressView } from './components/ProgressView';
import { ProfileView } from './components/ProfileView';
import { Loader } from './components/Loader';
import { ErrorView } from './components/ErrorView';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('mood');
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [initError, setInitError] = useState<string | null>(null);

  const initApp = async () => {
    setIsInitializing(true);
    setInitError(null);
    try {
      const userProfile = await OfficeDB.getProfile();
      setProfile(userProfile);
      setIsInitializing(false);
    } catch (err: any) {
      setIsInitializing(false);
      setInitError(err?.message || 'Failed to connect to Office DB on launch.');
    }
  };

  useEffect(() => {
    initApp();
  }, []);

  const handleProfileUpdated = async () => {
    try {
      const updated = await OfficeDB.getProfile();
      setProfile(updated);
    } catch (err) {
      console.error('Error refreshing profile:', err);
    }
  };

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-[#0F1115] text-[#F8FAFC] flex items-center justify-center">
        <Loader message="Launching Mindful Moments with Office DB..." />
      </div>
    );
  }

  if (initError) {
    return (
      <div className="min-h-screen bg-[#0F1115] text-[#F8FAFC] flex items-center justify-center p-6">
        <ErrorView
          title="Database Initialization Failed"
          message={initError}
          onRetry={initApp}
        />
      </div>
    );
  }

  return (
    <div className="bg-[#0F1115] text-[#F8FAFC] min-h-screen flex flex-col font-['Manrope',sans-serif] selection:bg-[#6366F1] selection:text-white">
      {/* Top Bar Header */}
      {profile && (
        <Header
          profile={profile}
          onAvatarClick={() => setActiveTab('profile')}
        />
      )}

      {/* Primary Views */}
      <div className="flex-grow flex flex-col">
        {activeTab === 'mood' && (
          <MoodView
            onNavigateToRefresh={() => setActiveTab('refresh')}
          />
        )}
        {activeTab === 'refresh' && <RefreshView />}
        {activeTab === 'progress' && <ProgressView />}
        {activeTab === 'profile' && (
          <ProfileView onProfileUpdated={handleProfileUpdated} />
        )}
      </div>

      {/* Bottom Navigation for Mobile / Tablet */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab)}
      />
    </div>
  );
}
