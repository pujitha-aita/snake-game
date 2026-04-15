import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music2, Disc } from 'lucide-react';

const SONGS = [
  {
    id: 1,
    title: "Neon Dreams",
    artist: "SynthWave AI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "var(--color-neon-blue)"
  },
  {
    id: 2,
    title: "Cyber Pulse",
    artist: "Digital Echo",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "var(--color-neon-pink)"
  },
  {
    id: 3,
    title: "Midnight Grid",
    artist: "Retro Future",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "var(--color-neon-purple)"
  }
];

export default function MusicPlayer() {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentSong = SONGS[currentSongIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skipForward = () => {
    setCurrentSongIndex((prev) => (prev + 1) % SONGS.length);
    setIsPlaying(true);
  };

  const skipBack = () => {
    setCurrentSongIndex((prev) => (prev - 1 + SONGS.length) % SONGS.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = currentSong.url;
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      }
    }
  }, [currentSongIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      const p = (audio.currentTime / audio.duration) * 100;
      setProgress(p || 0);
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', skipForward);
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', skipForward);
    };
  }, []);

  return (
    <div className="w-full max-w-md glass rounded-3xl p-6 flex flex-col gap-6 relative overflow-hidden">
      <audio ref={audioRef} />
      
      {/* Background Glow */}
      <motion.div 
        animate={{ 
          opacity: [0.1, 0.2, 0.1],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute inset-0 pointer-events-none"
        style={{ 
          background: `radial-gradient(circle at center, ${currentSong.color}22 0%, transparent 70%)` 
        }}
      />

      <div className="flex items-center gap-6 z-10">
        <div className="relative">
          <motion.div
            animate={isPlaying ? { rotate: 360 } : {}}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="w-24 h-24 rounded-full bg-black/40 border-2 border-white/10 flex items-center justify-center relative overflow-hidden group"
          >
            <Disc className="w-16 h-16 text-white/20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-6 h-6 rounded-full bg-black border border-white/20" />
            </div>
          </motion.div>
          <div 
            className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center glass border-white/20"
            style={{ color: currentSong.color }}
          >
            <Music2 className="w-4 h-4" />
          </div>
        </div>

        <div className="flex flex-col flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSong.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h3 className="text-xl font-display tracking-tight truncate">{currentSong.title}</h3>
              <p className="text-sm text-white/40 font-mono uppercase tracking-widest">{currentSong.artist}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="flex flex-col gap-2 z-10">
        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
          <motion.div 
            className="h-full transition-all duration-300"
            style={{ 
              width: `${progress}%`,
              backgroundColor: currentSong.color,
              boxShadow: `0 0 10px ${currentSong.color}`
            }}
          />
        </div>
        <div className="flex justify-between text-[10px] font-mono text-white/20 uppercase tracking-tighter">
          <span>0:00</span>
          <span>3:45</span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-8 z-10">
        <button onClick={skipBack} className="text-white/60 hover:text-white transition-colors">
          <SkipBack className="w-6 h-6" />
        </button>
        
        <button 
          onClick={togglePlay}
          className="w-16 h-16 rounded-full flex items-center justify-center transition-all active:scale-95"
          style={{ 
            backgroundColor: `${currentSong.color}22`,
            border: `1px solid ${currentSong.color}44`,
            boxShadow: `0 0 20px ${currentSong.color}22`
          }}
        >
          {isPlaying ? (
            <Pause className="w-8 h-8 fill-current" style={{ color: currentSong.color }} />
          ) : (
            <Play className="w-8 h-8 fill-current ml-1" style={{ color: currentSong.color }} />
          )}
        </button>

        <button onClick={skipForward} className="text-white/60 hover:text-white transition-colors">
          <SkipForward className="w-6 h-6" />
        </button>
      </div>

      <div className="flex items-center gap-3 justify-center text-white/20 z-10">
        <Volume2 className="w-4 h-4" />
        <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden">
          <div className="w-2/3 h-full bg-white/40" />
        </div>
      </div>
    </div>
  );
}
