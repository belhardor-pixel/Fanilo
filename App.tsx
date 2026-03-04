
import React, { useState, useEffect } from 'react';
import { View, Song, User } from './types';
import Dashboard from './components/Dashboard';
import AIAssistant from './components/AIAssistant';
import SongForm from './components/SongForm';
import Navigation from './components/Navigation';
import SongDetail from './components/SongDetail';
import Settings from './components/Settings';
import Login from './components/Login';
import Logo from './components/Logo';

const STORAGE_KEY = 'stk_fanilonny_famonjena_songs_v2';
const AUTH_KEY = 'stk_fanilonny_famonjena_auth_v2';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem(AUTH_KEY);
    return saved ? JSON.parse(saved) : null;
  });
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  
  const [songs, setSongs] = useState<Song[]>(() => {
    try {
      const savedSongs = localStorage.getItem(STORAGE_KEY);
      if (savedSongs) {
        return JSON.parse(savedSongs);
      }
    } catch (error) {
      console.error("Fahadisoana LocalStorage:", error);
    }
    return [];
  });

  const [selectedSong, setSelectedSong] = useState<Song | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(songs));
  }, [songs]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem(AUTH_KEY, JSON.stringify(user));
    setCurrentView(View.DASHBOARD);
  };

  const handleLogout = () => {
    localStorage.removeItem(AUTH_KEY);
    setCurrentUser(null);
    setSelectedSong(null);
    setCurrentView(View.DASHBOARD);
  };

  const handleAddSong = (newSong: Song) => {
    setSongs(prev => [newSong, ...prev]);
    setCurrentView(View.DASHBOARD);
  };

  const handleSelectSong = (song: Song) => {
    setSelectedSong(song);
    setCurrentView(View.SONG_DETAIL);
  };

  const handleUpdateSong = (updatedSong: Song) => {
    setSongs(prev => prev.map(s => s.id === updatedSong.id ? updatedSong : s));
    setSelectedSong(updatedSong);
  };

  const handleDeleteSong = (id: string) => {
    const confirmed = window.confirm("Tena hofoananao tokoa ve ity hira ity? Tsy azo averina intsony izany rehefa voafafa.");
    if (confirmed) {
      const updatedSongs = songs.filter(s => String(s.id) !== String(id));
      setSongs(updatedSongs);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedSongs));
      if (selectedSong && String(selectedSong.id) === String(id)) {
        setSelectedSong(null);
        setCurrentView(View.DASHBOARD);
      } else if (currentView === View.SONG_DETAIL) {
        setCurrentView(View.DASHBOARD);
      }
      alert("Voafafa soa aman-tsara ilay hira.");
    }
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  const isAdmin = currentUser.role === 'admin';

  const renderView = () => {
    switch (currentView) {
      case View.DASHBOARD:
        return (
          <Dashboard 
            songs={songs} 
            onSelectSong={handleSelectSong} 
            onDeleteSong={handleDeleteSong}
            onAdd={() => setCurrentView(View.SONG_FORM)} 
            isAdmin={isAdmin}
          />
        );
      case View.SONG_FORM:
        return <SongForm onSongAdded={handleAddSong} onCancel={() => setCurrentView(View.DASHBOARD)} />;
      case View.AI_IMPORT:
        return <AIAssistant user={currentUser} />;
      case View.SONG_DETAIL:
        return selectedSong ? (
          <SongDetail 
            song={selectedSong} 
            onBack={() => setCurrentView(View.DASHBOARD)} 
            onUpdate={handleUpdateSong}
            onDelete={handleDeleteSong}
            isAdmin={isAdmin}
          />
        ) : <Dashboard songs={songs} onSelectSong={handleSelectSong} onDeleteSong={handleDeleteSong} onAdd={() => setCurrentView(View.SONG_FORM)} isAdmin={isAdmin} />;
      case View.SETTINGS:
        return <Settings user={currentUser} onLogout={handleLogout} />;
      default:
        return <Dashboard songs={songs} onSelectSong={handleSelectSong} onDeleteSong={handleDeleteSong} onAdd={() => setCurrentView(View.SONG_FORM)} isAdmin={isAdmin} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 max-w-lg mx-auto border-x border-slate-200 shadow-2xl overflow-hidden relative">
      <header className="bg-white pt-6 pb-4 px-6 sticky top-0 z-30 flex flex-col items-center justify-center shadow-sm border-b-4 border-red-600">
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-3">
            <Logo className="w-24 h-24" />
            <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-black rounded-xl flex items-center justify-center text-xs text-white border-2 border-white shadow-lg rotate-12">
              <i className="fas fa-fire-alt text-red-500"></i>
            </div>
          </div>
          <div className="flex flex-col items-center">
            <h1 className="text-xl font-black tracking-tighter text-black leading-none uppercase">Fanilon'ny Famonjena</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="h-0.5 w-3 bg-red-600 rounded-full"></span>
              <p className="text-[8px] font-black text-red-600 tracking-[0.3em] uppercase">OMEGA FITIAVANA</p>
              <span className="h-0.5 w-3 bg-red-600 rounded-full"></span>
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 overflow-y-auto pb-24 bg-slate-50">
        {renderView()}
      </main>
      <Navigation 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        isAdmin={isAdmin} 
        onLogout={handleLogout}
      />
    </div>
  );
};

export default App;
