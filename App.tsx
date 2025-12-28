
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, onSnapshot, getDoc } from 'firebase/firestore';
import { auth, db } from './firebase';
import { UserProfile } from './types';

// Components
import LandingPage from './components/LandingPage';
import Auth from './components/Auth';
import ProfileSetup from './components/ProfileSetup';
import Sidebar from './components/Sidebar';
import OnlineUsers from './components/OnlineUsers';
import ChatSection from './components/ChatSection';
import VoiceSection from './components/VoiceSection';
import StatusSection from './components/StatusSection';
import Settings from './components/Settings';
import AdminPanel from './components/AdminPanel';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (authUser) => {
      setUser(authUser);
      if (!authUser) {
        setProfile(null);
        setLoading(false);
      }
    });
    return () => unsubscribeAuth();
  }, []);

  useEffect(() => {
    if (!user) return;
    const profileRef = doc(db, 'users', user.uid);
    const unsubscribeProfile = onSnapshot(profileRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data() as UserProfile;
          setProfile(data);
          applyTheme(data);
        } else {
          setProfile(null);
        }
        setLoading(false);
      },
      (err) => {
        console.error("Profile sync error:", err);
        setLoading(false);
      }
    );
    return () => unsubscribeProfile();
  }, [user]);

  const applyTheme = (p: UserProfile) => {
    const root = document.documentElement;
    const isOled = p.settings?.theme === 'OLED';
    const intensity = p.settings?.accentIntensity || 100;

    root.style.setProperty('--bg-primary', isOled ? '#000000' : '#0a0a0a');
    root.style.setProperty('--bg-secondary', isOled ? '#050505' : '#0d0d0d');
    root.style.setProperty('--accent-glow', `rgba(220, 38, 38, ${0.4 * (intensity / 100)})`);
    root.style.setProperty('--accent-intensity', `${intensity / 100}`);
  };

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-black">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin shadow-lg shadow-red-500/50"></div>
          <p className="mt-6 text-red-600 font-bold tracking-widest animate-pulse uppercase italic">Syncing XR Network</p>
        </div>
      </div>
    );
  }

  return (
    <HashRouter>
      <div className="h-screen w-screen flex overflow-hidden" style={{ backgroundColor: 'var(--bg-primary)' }}>
        {user && profile?.isProfileComplete && <Sidebar profile={profile} />}

        <main className="flex-1 relative overflow-hidden flex flex-col">
          <Routes>
            <Route path="/" element={
              !user ? <LandingPage /> :
                (profile?.isProfileComplete ? <Navigate to="/home" /> : <Navigate to="/setup" />)
            } />
            <Route path="/auth" element={!user ? <Auth /> : <Navigate to="/setup" />} />
            <Route path="/setup" element={
              user ?
                (profile?.isProfileComplete ? <Navigate to="/home" /> : <ProfileSetup user={user} />) :
                <Navigate to="/auth" />
            } />

            <Route path="/home" element={
              user ?
                (profile?.isProfileComplete ? <OnlineUsers profile={profile} /> : <Navigate to="/setup" />) :
                <Navigate to="/auth" />
            } />
            <Route path="/chats" element={user && profile?.isProfileComplete ? <ChatSection profile={profile} /> : <Navigate to="/" />} />
            <Route path="/chats/:chatId" element={user && profile?.isProfileComplete ? <ChatSection profile={profile} /> : <Navigate to="/" />} />
            <Route path="/voice" element={user && profile?.isProfileComplete ? <VoiceSection profile={profile} /> : <Navigate to="/" />} />
            <Route path="/status" element={user && profile?.isProfileComplete ? <StatusSection profile={profile} /> : <Navigate to="/" />} />
            <Route path="/settings/*" element={user && profile?.isProfileComplete ? <Settings profile={profile} /> : <Navigate to="/" />} />

            <Route path="/admin/*" element={user && profile?.isAdmin ? <AdminPanel profile={profile} /> : <Navigate to="/" />} />

            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;
