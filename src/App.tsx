/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import MusicPlayer from './components/MusicPlayer';
import SnakeGame from './components/SnakeGame';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#00ffff] font-mono selection:bg-[#ff00ff] selection:text-white flex flex-col relative overflow-hidden">
      <div className="bg-noise"></div>
      <div className="scanline"></div>

      {/* Header */}
      <header className="w-full p-6 flex justify-between items-center z-10 border-b-4 border-[#ff00ff]">
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter glitch" data-text="SYS.OP.SNAKE">
          SYS.OP.SNAKE
        </h1>
        <div className="text-right">
          <div className="text-[#ff00ff] text-xl animate-pulse">STATUS: ONLINE</div>
          <div className="text-xs tracking-widest">UPLINK ESTABLISHED</div>
        </div>
      </header>

      {/* Floating Cryptic Text */}
      <div className="absolute top-[20%] left-[-5%] w-[110%] whitespace-nowrap z-0 pointer-events-none text-6xl font-bold text-[#00ffff] opacity-10 tear" style={{ transform: 'rotate(-5deg)' }}>
        // OVERRIDE PROTOCOL INITIATED // MEMORY CORRUPTION DETECTED //
      </div>
      <div className="absolute top-[75%] left-[-5%] w-[110%] whitespace-nowrap z-0 pointer-events-none text-6xl font-bold text-[#ff00ff] opacity-10 tear" style={{ transform: 'rotate(5deg)' }}>
        // OVERRIDE PROTOCOL INITIATED // MEMORY CORRUPTION DETECTED //
      </div>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-8 flex flex-col lg:flex-row items-start justify-center gap-8 lg:gap-16 z-10 mt-8">
        
        {/* Left/Top: Music Player */}
        <div className="w-full lg:w-auto flex justify-center lg:justify-end order-2 lg:order-1">
          <MusicPlayer />
        </div>

        {/* Right/Center: Snake Game */}
        <div className="w-full lg:w-auto flex justify-center lg:justify-start order-1 lg:order-2">
          <SnakeGame />
        </div>

      </main>

      {/* Footer */}
      <footer className="w-full p-4 text-center text-[#00ffff] border-t-4 border-[#00ffff] font-mono text-sm z-10 bg-[#050505]">
        TERMINAL_ID: 8X-99 // END OF LINE.
      </footer>
    </div>
  );
}
