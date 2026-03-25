import { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Terminal } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "SECTOR_01_SCAN.WAV",
    artist: "SYS_ADMIN",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: 2,
    title: "DATA_CORRUPTION.EXE",
    artist: "UNKNOWN_ENTITY",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: 3,
    title: "VOID_RESONANCE.BIN",
    artist: "AI_CORE_9",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleTrackEnd = () => {
    nextTrack();
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="bg-[#050505] border-4 border-[#00ffff] w-full max-w-sm flex flex-col items-center p-6 relative tear shadow-[8px_8px_0px_#ff00ff]">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
        loop={false}
      />
      
      <div className="absolute top-0 left-0 bg-[#00ffff] text-[#050505] px-2 py-1 text-xs font-bold">
        AUDIO_DECODER_V1.4
      </div>

      {/* Album Art Placeholder */}
      <div className="w-full h-32 border-2 border-[#ff00ff] mb-6 flex items-center justify-center bg-[#050505] relative overflow-hidden mt-4">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjMDUwNTA1Ij48L3JlY3Q+CjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiMwMGZmZmYiPjwvcmVjdD4KPC9zdmc+')] opacity-30"></div>
        <Terminal size={48} className={`text-[#ff00ff] ${isPlaying ? 'animate-pulse' : ''}`} />
      </div>

      {/* Track Info */}
      <div className="text-left w-full mb-6 border-l-4 border-[#ff00ff] pl-4">
        <h2 className="text-2xl font-bold text-[#00ffff] tracking-widest mb-1 truncate uppercase">{currentTrack.title}</h2>
        <p className="text-[#ff00ff] text-sm font-mono uppercase tracking-widest truncate">SRC: {currentTrack.artist}</p>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-4 border-2 border-[#00ffff] mb-6 relative bg-[#050505]">
        <div 
          className="h-full bg-[#ff00ff] transition-all duration-75 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between w-full px-4 border-2 border-dashed border-[#ff00ff] p-4 bg-[#050505]">
        <button onClick={toggleMute} className="text-[#00ffff] hover:text-[#ff00ff] hover:scale-110 transition-all">
          {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
        </button>
        
        <div className="flex items-center gap-6">
          <button onClick={prevTrack} className="text-[#00ffff] hover:text-[#ff00ff] hover:scale-125 transition-all">
            <SkipBack size={28} />
          </button>
          
          <button 
            onClick={togglePlay} 
            className="w-16 h-16 flex items-center justify-center border-4 border-[#00ffff] bg-[#050505] text-[#ff00ff] hover:bg-[#00ffff] hover:text-[#050505] transition-all"
          >
            {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
          </button>
          
          <button onClick={nextTrack} className="text-[#00ffff] hover:text-[#ff00ff] hover:scale-125 transition-all">
            <SkipForward size={28} />
          </button>
        </div>

        <div className="w-6"></div> {/* Spacer for balance */}
      </div>
    </div>
  );
}
