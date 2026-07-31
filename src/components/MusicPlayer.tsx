import React, { useState, useRef, useEffect } from 'react';
import { ScreenMode, SongInfo } from '../types';
import { ArrowLeft, Play, Pause, SkipBack, SkipForward, Heart, Star, Disc, Volume2, VolumeX } from 'lucide-react';
import confetti from 'canvas-confetti';

interface MusicPlayerProps {
  song: SongInfo;
  onSelectScreen: (screen: ScreenMode) => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ song, onSelectScreen }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [isStarred, setIsStarred] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      confetti({ particleCount: 30, spread: 50, origin: { y: 0.7 } });
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.play().catch(() => {
        // autoplay might be blocked by browser; leave state as-is
      });
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = isMuted;
  }, [isMuted]);

  return (
    <div className="min-h-screen relative p-4 sm:p-8 flex flex-col justify-between items-center overflow-x-hidden">
      {/* Top Bar */}
      <div className="w-full max-w-4xl flex items-center justify-between mb-4 sm:mb-8 z-20">
        <button
          onClick={() => onSelectScreen('menu')}
          className="bg-[#fffdf7] hover:bg-[#f0f7ff] text-[#2c5282] border-2 border-[#3b7ac8] px-4 py-2 rounded-xl font-itim text-lg shadow flex items-center gap-2 cursor-pointer transition-transform hover:-translate-x-1"
        >
          <ArrowLeft className="w-5 h-5 text-[#3b7ac8]" /> Back
        </button>

        <h1 className="font-caveat font-bold text-3xl sm:text-5xl text-[#1e3a8a]">
          Birthday Song 🎵
        </h1>

        <div className="w-20" /> {/* Spacer */}
      </div>

      {/* Main Music Player Card Frame - exact match to user Image 2 */}
      <div className="w-full max-w-3xl my-auto p-4 sm:p-8 z-10">
        <div className="bg-[#fffdf7] border-4 border-[#3b7ac8] rounded-3xl p-6 sm:p-10 shadow-2xl relative tape-top">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 relative">
            
            {/* Music Card with Vinyl Record behind it */}
            <div className="relative flex items-center justify-center w-full max-w-lg">
              
              {/* Vinyl Record sliding out from behind player */}
              <div
                className={`absolute right-2 sm:right-0 w-44 h-44 sm:w-64 sm:h-64 rounded-full bg-stone-900 border-4 border-stone-800 shadow-xl flex items-center justify-center transform transition-transform duration-700 ${
                  isPlaying ? 'translate-x-12 sm:translate-x-20 animate-spin-slow' : 'translate-x-6 sm:translate-x-10'
                }`}
              >
                {/* Vinyl Grooves */}
                <div className="w-36 h-36 sm:w-52 sm:h-52 rounded-full border border-stone-700/50 flex items-center justify-center">
                  <div className="w-28 h-28 sm:w-40 sm:h-40 rounded-full border border-stone-700/60 flex items-center justify-center">
                    {/* Center Vinyl Sticker Label */}
                    <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-[#bfdbfe] border-2 border-[#3b82f6] flex flex-col items-center justify-center text-[10px] sm:text-xs font-itim text-[#1e3a8a] p-1 text-center">
                      <Disc className="w-4 h-4 text-[#2563eb]" />
                      <span className="font-bold truncate w-full">Best Part</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Player Visual Box */}
              <div className="relative z-10 bg-[#e2eafc] border-3 border-[#3b7ac8] rounded-2xl p-4 sm:p-6 shadow-md w-full max-w-md">
                
                {/* Embedded Video Player or Thumbnail */}
                <div className="w-full h-48 sm:h-60 rounded-xl overflow-hidden border-2 border-[#82a9de] bg-black shadow-inner relative group">
                  {song.audioUrl ? (
                    <div className="w-full h-full relative flex items-center justify-center bg-black">
                      <audio
                        ref={audioRef}
                        src={song.audioUrl}
                        className="w-full h-full"
                        preload="auto"
                      />
                      <button
                        onClick={togglePlay}
                        className="absolute inset-0 bg-black/20 hover:bg-black/10 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <div className="w-16 h-16 rounded-full bg-[#ef4444] text-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                          {isPlaying ? <Pause className="w-8 h-8 fill-white" /> : <Play className="w-8 h-8 fill-white ml-1" />}
                        </div>
                      </button>
                    </div>
                  ) : song.youtubeId ? (
                    <iframe
                      className="w-full h-full"
                      src={`https://www.youtube.com/embed/${song.youtubeId}?autoplay=${isPlaying ? 1 : 0}&enablejsapi=1&mute=${isMuted ? 1 : 0}`}
                      title={song.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <div className="w-full h-full relative">
                      <img
                        src={song.coverUrl}
                        alt={song.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <button
                        onClick={togglePlay}
                        className="absolute inset-0 bg-black/30 hover:bg-black/20 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <div className="w-16 h-16 rounded-full bg-[#ef4444] text-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                          {isPlaying ? <Pause className="w-8 h-8 fill-white" /> : <Play className="w-8 h-8 fill-white ml-1" />}
                        </div>
                      </button>
                    </div>
                  )}
                </div>

                {/* Song Title Text in Handwritten Style - exact match image 2 */}
                <div className="text-center mt-4 mb-2">
                  <h3 className="font-caveat font-bold text-2xl sm:text-4xl text-[#1e3a8a]">
                    "{song.title}" – {song.artist}
                  </h3>
                </div>

                {/* Player Controls Pill Bar - exact match image 2 */}
                <div className="bg-[#bfdbfe]/60 border-2 border-[#3b7ac8] rounded-full px-4 py-2.5 flex items-center justify-between shadow-xs mt-3">
                  {/* Heart Button */}
                  <button
                    onClick={() => { setIsLiked(!isLiked); confetti({ particleCount: 20, spread: 40, origin: { y: 0.7 } }); }}
                    className={`w-10 h-10 rounded-full flex items-center justify-center border border-[#3b7ac8]/50 transition-transform active:scale-90 cursor-pointer ${
                      isLiked ? 'bg-pink-100 text-pink-500' : 'bg-white text-[#3b7ac8] hover:bg-white/80'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isLiked ? 'fill-pink-500 text-pink-500' : ''}`} />
                  </button>

                  {/* Play Controls */}
                  <div className="flex items-center gap-3">
                    <button className="text-[#1e3a8a] hover:text-[#2563eb] cursor-pointer transition-transform hover:scale-110">
                      <SkipBack className="w-6 h-6 fill-current" />
                    </button>

                    <button
                      onClick={togglePlay}
                      className="w-10 h-12 bg-[#2563eb] text-white rounded-lg flex items-center justify-center shadow hover:bg-[#1d4ed8] cursor-pointer transition-transform hover:scale-105 active:scale-95"
                    >
                      {isPlaying ? <Pause className="w-6 h-6 fill-white" /> : <Play className="w-6 h-6 fill-white ml-0.5" />}
                    </button>

                    <button className="text-[#1e3a8a] hover:text-[#2563eb] cursor-pointer transition-transform hover:scale-110">
                      <SkipForward className="w-6 h-6 fill-current" />
                    </button>
                  </div>

                  {/* Star / Sound Button */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setIsMuted(!isMuted)}
                      className="w-8 h-8 rounded-full bg-white border border-[#3b7ac8]/50 flex items-center justify-center text-[#1e3a8a] hover:bg-blue-50 cursor-pointer"
                      title={isMuted ? 'Unmute' : 'Mute'}
                    >
                      {isMuted ? <VolumeX className="w-4 h-4 text-red-500" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => setIsStarred(!isStarred)}
                      className={`w-10 h-10 rounded-full flex items-center justify-center border border-[#3b7ac8]/50 transition-transform active:scale-90 cursor-pointer ${
                        isStarred ? 'bg-amber-100 text-amber-500' : 'bg-white text-[#3b7ac8]'
                      }`}
                    >
                      <Star className={`w-5 h-5 ${isStarred ? 'fill-amber-400 text-amber-500' : ''}`} />
                    </button>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      </div>

      {/* Bottom Right Back Arrow Button */}
      <div className="fixed bottom-6 right-6 z-30">
        <button
          onClick={() => onSelectScreen('menu')}
          className="group bg-[#fffdf7] hover:bg-[#e0f2fe] border-3 border-[#3b7ac8] px-6 py-2.5 rounded-2xl shadow-xl flex items-center gap-2 cursor-pointer transition-transform hover:scale-105 active:scale-95"
        >
          <div className="w-7 h-7 rounded-full bg-[#3b7ac8] flex items-center justify-center text-white group-hover:-translate-x-1 transition-transform">
            <ArrowLeft className="w-5 h-5" />
          </div>
          <span className="font-itim text-xl text-[#1e3a8a] font-bold">Back</span>
        </button>
      </div>
    </div>
  );
};
