import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Zap, Github, Twitter } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-blue/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-pink/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[20%] right-[10%] w-[20%] h-[20%] bg-neon-purple/5 blur-[80px] rounded-full" />
      </div>

      {/* Header */}
      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-6xl flex justify-between items-center mb-12 z-10"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-neon-blue/20 border border-neon-blue/40 flex items-center justify-center neon-border-blue">
            <Zap className="w-6 h-6 text-neon-blue fill-neon-blue" />
          </div>
          <h1 className="text-2xl font-display tracking-tighter">
            NEON<span className="text-neon-blue">RHYTHM</span>
          </h1>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          {['Arcade', 'Playlist', 'Leaderboard', 'Settings'].map((item) => (
            <a 
              key={item} 
              href="#" 
              className="text-[10px] uppercase tracking-[0.3em] text-white/40 hover:text-neon-blue transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button className="px-5 py-2 rounded-full glass text-[10px] uppercase tracking-widest hover:bg-white/10 transition-all">
            Connect Wallet
          </button>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start z-10">
        {/* Left Sidebar - Stats & Info */}
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-3 flex flex-col gap-6"
        >
          <div className="glass rounded-3xl p-6 border-white/5">
            <h3 className="text-xs font-mono text-white/30 uppercase tracking-[0.2em] mb-4">Player Profile</h3>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple p-[1px]">
                <div className="w-full h-full rounded-full bg-[#050505] flex items-center justify-center overflow-hidden">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Neon" alt="Avatar" className="w-10 h-10" />
                </div>
              </div>
              <div>
                <p className="font-display text-sm">CYBER_PUNK_01</p>
                <p className="text-[10px] text-neon-blue font-mono">LEVEL 42</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-[10px] font-mono">
                <span className="text-white/40">RANK</span>
                <span className="text-white/80">#1,204</span>
              </div>
              <div className="flex justify-between text-[10px] font-mono">
                <span className="text-white/40">ACHIEVEMENTS</span>
                <span className="text-white/80">14/50</span>
              </div>
            </div>
          </div>

          <div className="glass rounded-3xl p-6 border-white/5">
            <h3 className="text-xs font-mono text-white/30 uppercase tracking-[0.2em] mb-4">System Status</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                <span className="text-[10px] font-mono text-white/60">NEURAL LINK ACTIVE</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-neon-blue" />
                <span className="text-[10px] font-mono text-white/60">AUDIO SYNC STABLE</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Center - Game */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-6 flex justify-center"
        >
          <SnakeGame />
        </motion.div>

        {/* Right Sidebar - Music Player */}
        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-3 flex flex-col gap-6"
        >
          <MusicPlayer />
          
          <div className="glass rounded-3xl p-6 border-white/5">
            <h3 className="text-xs font-mono text-white/30 uppercase tracking-[0.2em] mb-4">Upcoming Tracks</h3>
            <div className="space-y-4">
              {[
                { title: 'Glitch City', time: '3:12' },
                { title: 'Void Runner', time: '4:05' },
                { title: 'Data Stream', time: '2:58' }
              ].map((track, i) => (
                <div key={i} className="flex justify-between items-center group cursor-pointer">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono text-white/20">0{i+4}</span>
                    <span className="text-xs text-white/60 group-hover:text-white transition-colors">{track.title}</span>
                  </div>
                  <span className="text-[10px] font-mono text-white/20">{track.time}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <motion.footer 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-6xl mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 z-10"
      >
        <p className="text-[10px] text-white/20 font-mono tracking-widest uppercase">
          &copy; 2024 NEON RHYTHM ARCADE • ALL RIGHTS RESERVED
        </p>
        
        <div className="flex items-center gap-6">
          <a href="#" className="text-white/20 hover:text-neon-blue transition-colors">
            <Github className="w-5 h-5" />
          </a>
          <a href="#" className="text-white/20 hover:text-neon-pink transition-colors">
            <Twitter className="w-5 h-5" />
          </a>
        </div>
      </motion.footer>

      {/* Scanline Effect */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
    </div>
  );
}
