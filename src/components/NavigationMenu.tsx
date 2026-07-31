import React from 'react';
import { ScreenMode } from '../types';
import { Image, Music, Flower2, Cake, Sparkles, Heart } from 'lucide-react';
import { tulipBouquetImg, cakeImg } from '../data/defaultData';

interface NavigationMenuProps {
  onSelectScreen: (screen: ScreenMode) => void;
  recipientName: string;
}

export const NavigationMenu: React.FC<NavigationMenuProps> = ({ onSelectScreen, recipientName }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 relative">
      {/* Top Banner */}
      <div className="text-center mb-6 sm:mb-10 z-10">
        <div className="inline-block relative">
          <span className="bg-[#fef8e7] text-[#2b5288] font-caveat text-3xl sm:text-5xl px-6 py-2 rounded-lg border-2 border-[#82b1ff]/40 shadow-sm inline-flex items-center gap-2 transform -rotate-1">
            Happy Birthday, {recipientName}! 💙 <Sparkles className="w-6 h-6 text-[#4a90e2] animate-bounce" />
          </span>
        </div>
      </div>

      {/* Main 4 Grid Cards - exact match to user images */}
      <div className="grid grid-cols-2 gap-4 sm:gap-8 max-w-xl w-full mx-auto px-2 z-10">
        {/* Photos Card */}
        <button
          onClick={() => onSelectScreen('photos')}
          className="group bg-[#fffdf7] border-4 border-[#3b7ac8] rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center relative shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 active:scale-95 cursor-pointer tape-top"
        >
          <div className="w-20 h-20 sm:w-28 sm:h-28 bg-[#f5f9ff] border-2 border-[#82a9de] rounded-xl flex items-center justify-center mb-3 relative overflow-hidden group-hover:bg-[#eaf2ff] transition-colors">
            {/* Drawn photo style icon */}
            <div className="relative border-2 border-[#3b7ac8] bg-white p-2 rounded shadow-sm transform -rotate-3 group-hover:rotate-0 transition-transform">
              <div className="w-12 h-10 sm:w-16 sm:h-12 bg-[#e3f2fd] border border-[#82a9de] flex flex-col items-center justify-center relative">
                <div className="w-3 h-3 rounded-full bg-[#fbc02d] absolute top-1 right-1" />
                <div className="w-8 h-4 bg-[#81c784] rounded-t-full absolute bottom-0 left-1" />
                <Image className="w-6 h-6 text-[#3b7ac8] z-10" />
              </div>
            </div>
          </div>
          <span className="font-itim text-xl sm:text-2xl text-[#2c5282] group-hover:text-[#1a365d] transition-colors">
            Photos
          </span>
        </button>

        {/* Music Card */}
        <button
          onClick={() => onSelectScreen('music')}
          className="group bg-[#fffdf7] border-4 border-[#3b7ac8] rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center relative shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 active:scale-95 cursor-pointer tape-top"
        >
          <div className="w-20 h-20 sm:w-28 sm:h-28 bg-[#f5f9ff] border-2 border-[#82a9de] rounded-xl flex items-center justify-center mb-3 relative overflow-hidden group-hover:bg-[#eaf2ff] transition-colors">
            <div className="relative flex items-center justify-center">
              <Music className="w-10 h-10 sm:w-14 sm:h-14 text-[#3b7ac8] group-hover:rotate-12 transition-transform duration-300" />
              <Sparkles className="w-4 h-4 text-[#ffd54f] absolute -top-1 -right-1 animate-pulse" />
              <Sparkles className="w-3 h-3 text-[#ffd54f] absolute -bottom-1 -left-1" />
            </div>
          </div>
          <span className="font-itim text-xl sm:text-2xl text-[#2c5282] group-hover:text-[#1a365d] transition-colors">
            Music
          </span>
        </button>

        {/* Flowers Card */}
        <button
          onClick={() => onSelectScreen('flowers')}
          className="group bg-[#fffdf7] border-4 border-[#3b7ac8] rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center relative shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 active:scale-95 cursor-pointer tape-top"
        >
          <div className="w-20 h-20 sm:w-28 sm:h-28 bg-[#f5f9ff] border-2 border-[#82a9de] rounded-xl flex items-center justify-center mb-3 relative overflow-hidden group-hover:bg-[#eaf2ff] transition-colors">
            <img
              src={tulipBouquetImg}
              alt="Flowers"
              referrerPolicy="no-referrer"
              className="w-16 h-16 sm:w-22 sm:h-22 object-contain group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          <span className="font-itim text-xl sm:text-2xl text-[#2c5282] group-hover:text-[#1a365d] transition-colors">
            Flowers
          </span>
        </button>

        {/* Cake Card */}
        <button
          onClick={() => onSelectScreen('cake')}
          className="group bg-[#fffdf7] border-4 border-[#3b7ac8] rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center relative shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 active:scale-95 cursor-pointer tape-top"
        >
          <div className="w-20 h-20 sm:w-28 sm:h-28 bg-[#f5f9ff] border-2 border-[#82a9de] rounded-xl flex items-center justify-center mb-3 relative overflow-hidden group-hover:bg-[#eaf2ff] transition-colors">
            <img
              src={cakeImg}
              alt="Cake"
              referrerPolicy="no-referrer"
              className="w-16 h-16 sm:w-22 sm:h-22 object-contain group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          <span className="font-itim text-xl sm:text-2xl text-[#2c5282] group-hover:text-[#1a365d] transition-colors">
            Cake
          </span>
        </button>
      </div>

      {/* Instruction text at bottom - matching image */}
      <div className="mt-8 text-center z-10">
        <p className="font-caveat text-3xl sm:text-4xl text-[#1e40af] tracking-wide font-bold drop-shadow-sm">
          Click one to proceed!
        </p>
      </div>

      {/* Button to view Main Scrapbook Hero */}
      <div className="mt-6 z-10">
        <button
          onClick={() => onSelectScreen('hero_scrapbook')}
          className="bg-[#2b5288] hover:bg-[#1a365d] text-white font-itim text-lg px-6 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer border-2 border-white/80 transform hover:scale-105"
        >
          <Heart className="w-5 h-5 fill-pink-300 text-pink-300 animate-pulse" />
          View Birthday Poster Scrapbook
        </button>
      </div>
    </div>
  );
};
