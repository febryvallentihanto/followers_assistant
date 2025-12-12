import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import FileUpload from './components/FileUpload';
import Results from './components/Results';
import { FollowersResponse, FollowingResponse, InstagramUser } from './types';
import { parseUserData, sortUsersByDateDesc } from './utils';

function App() {
  // --- Theme State ---
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('ia_theme');
      if (savedTheme) return savedTheme === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // --- Data States (Initialize from localStorage) ---
  const [followers, setFollowers] = useState<InstagramUser[]>(() => {
    try {
      const saved = localStorage.getItem('ia_followers');
      return saved ? JSON.parse(saved) : [];
    } catch (e) { return []; }
  });

  const [notFollowingBack, setNotFollowingBack] = useState<InstagramUser[]>(() => {
    try {
      const saved = localStorage.getItem('ia_notFollowing');
      return saved ? JSON.parse(saved) : [];
    } catch (e) { return []; }
  });

  const [hasData, setHasData] = useState<boolean>(() => {
    return localStorage.getItem('ia_hasData') === 'true';
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // --- Initialize Theme Effect ---
  useEffect(() => {
    // Theme logic
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('ia_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('ia_theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  // --- Logic ---
  const handleProcess = useCallback(async (followersFile: File, followingFile: File) => {
    setIsLoading(true);
    setError(null);

    const readFile = (file: File): Promise<any> => {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const json = JSON.parse(e.target?.result as string);
            resolve(json);
          } catch (err) {
            reject(new Error(`Gagal membaca file "${file.name}". Pastikan file berformat JSON yang valid.`));
          }
        };
        reader.onerror = () => reject(new Error(`Error reading ${file.name}`));
        reader.readAsText(file);
      });
    };

    try {
      // Add artificial delay for UX (loading animation visibility)
      await new Promise(r => setTimeout(r, 800));

      const [followersDataRaw, followingDataRaw] = await Promise.all([
        readFile(followersFile),
        readFile(followingFile),
      ]);

      // --- VALIDASI FOLLOWERS ---
      // Cek apakah user salah upload file Following di tempat Followers
      // File Following biasanya object { relationships_following: [...] }
      if (!Array.isArray(followersDataRaw) && 'relationships_following' in followersDataRaw) {
        throw new Error("File tertukar! Anda mengunggah file 'following.json' di kolom Followers.");
      }

      // Cek struktur array followers
      if (!Array.isArray(followersDataRaw)) {
        throw new Error("Format file Followers salah. File harus berupa Array JSON (biasanya bernama followers_1.json).");
      }

      // Cek isi item pertama untuk memastikan ini data Instagram
      if (followersDataRaw.length > 0 && !followersDataRaw[0].string_list_data && !followersDataRaw[0].title) {
         throw new Error("Isi file Followers tidak dikenali. Pastikan Anda mengunggah file ekspor data Instagram yang benar.");
      }
      
      const parsedFollowers = parseUserData(followersDataRaw as FollowersResponse);
      
      // --- VALIDASI FOLLOWING ---
      const followingObj = followingDataRaw as FollowingResponse;

      // Cek apakah user salah upload file Followers di tempat Following
      if (Array.isArray(followingObj)) {
         throw new Error("File tertukar! Anda mengunggah file 'followers' di kolom Following.");
      }

      // Cek kunci relationships_following
      if (!followingObj.relationships_following || !Array.isArray(followingObj.relationships_following)) {
        throw new Error("Format file Following salah. File harus memiliki kunci 'relationships_following' (biasanya bernama following.json).");
      }

      const parsedFollowing = parseUserData(followingObj.relationships_following);

      // Core Logic: Filter Not Following Back
      const followerUsernames = new Set(parsedFollowers.map(u => u.username.toLowerCase()));

      const notFollowingBackList = parsedFollowing.filter(
        user => !followerUsernames.has(user.username.toLowerCase())
      );

      // Sort both lists
      const sortedFollowers = sortUsersByDateDesc(parsedFollowers);
      const sortedNotFollowingBack = sortUsersByDateDesc(notFollowingBackList);

      setFollowers(sortedFollowers);
      setNotFollowingBack(sortedNotFollowingBack);
      setHasData(true);

      // Save to LocalStorage
      try {
        localStorage.setItem('ia_followers', JSON.stringify(sortedFollowers));
        localStorage.setItem('ia_notFollowing', JSON.stringify(sortedNotFollowingBack));
        localStorage.setItem('ia_hasData', 'true');
      } catch (storageErr) {
        console.warn("Storage quota exceeded, data will not persist on refresh.", storageErr);
      }

    } catch (err: any) {
      console.error(err);
      setError(err.message || "Terjadi kesalahan saat memproses data.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleReset = () => {
    setFollowers([]);
    setNotFollowingBack([]);
    setHasData(false);
    setError(null);
    
    // Clear LocalStorage
    localStorage.removeItem('ia_followers');
    localStorage.removeItem('ia_notFollowing');
    localStorage.removeItem('ia_hasData');
  };

  return (
    <div className="min-h-screen w-full flex flex-col overflow-x-hidden bg-slate-50 dark:bg-slate-900 font-sans text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <Header 
        onReset={handleReset} 
        hasData={hasData} 
        isDark={isDark} 
        toggleTheme={toggleTheme} 
      />
      
      <main className="container mx-auto w-full max-w-full overflow-x-hidden flex-grow transition-colors duration-200">
        {!hasData ? (
          <FileUpload 
            onProcess={handleProcess} 
            isLoading={isLoading} 
            error={error} 
          />
        ) : (
          <Results 
            followers={followers} 
            notFollowingBack={notFollowingBack} 
          />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;