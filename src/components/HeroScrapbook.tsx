import React, { useState } from 'react';
import { ScreenMode, ScrapbookData } from '../types';
import { Heart, Sparkles, ArrowLeft, Gift, Cake, Smile, Edit3 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface HeroScrapbookProps {
  data: ScrapbookData;
  onSelectScreen: (screen: ScreenMode) => void;
  onOpenEditModal: () => void;
}

export const HeroScrapbook: React.FC<HeroScrapbookProps> = ({ data, onSelectScreen, onOpenEditModal }) => {
  const [giftOpened, setGiftOpened] = useState(false);

  const triggerConfetti = () => {
    confetti({
      particleCount: 70,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#3b82f6', '#93c5fd', '#fef08a', '#f472b6', '#ffffff']
    });
  };

  return (
    <div className="min-h-screen relative p-4 sm:p-8 flex flex-col items-center justify-between overflow-x-hidden">
      {/* Top Header Controls */}
      <div className="w-full max-w-4xl flex items-center justify-between mb-4 z-20">
        <button
          onClick={() => onSelectScreen('menu')}
          className="bg-[#fffdf7] hover:bg-[#f0f7ff] text-[#2c5282] border-2 border-[#3b7ac8] px-4 py-2 rounded-xl font-itim text-lg shadow flex items-center gap-2 transition-transform hover:-translate-x-1 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5 text-[#3b7ac8]" /> Back to Menu
        </button>

        <button
          onClick={onOpenEditModal}
          className="bg-[#fef3c7] hover:bg-[#fde68a] text-[#854d0e] border-2 border-[#d97706]/40 px-3 py-1.5 rounded-xl font-itim text-sm sm:text-base shadow flex items-center gap-1.5 cursor-pointer transition-transform hover:scale-105"
        >
          <Edit3 className="w-4 h-4 text-[#d97706]" /> Personalize
        </button>
      </div>

      {/* Main Scrapbook Poster Board */}
      <div className="w-full max-w-4xl relative my-auto py-6 sm:py-10">
        {/* Floating Sticker: Balloons top-left */}
        <div className="absolute top-0 left-2 sm:left-8 z-10 transform -rotate-6 transition-transform hover:scale-110 cursor-pointer" onClick={triggerConfetti}>
          <div className="relative">
            {/* Blue Balloons cluster */}
            <div className="flex items-end -space-x-3">
              <div className="w-10 h-12 sm:w-14 sm:h-16 bg-[#3b82f6] rounded-full flex items-center justify-center text-white border-2 border-[#1d4ed8] shadow-sm">
                <Smile className="w-6 h-6 text-white" />
              </div>
              <div className="w-8 h-10 sm:w-12 sm:h-14 bg-[#93c5fd] rounded-full border-2 border-[#3b82f6] flex items-center justify-center">
                <Heart className="w-4 h-4 text-white fill-white" />
              </div>
              <div className="w-7 h-9 sm:w-10 sm:h-12 bg-white rounded-full border-2 border-[#93c5fd] flex items-center justify-center">
                <span className="text-[#3b82f6] text-xs font-bold">✨</span>
              </div>
            </div>
            {/* Balloon string */}
            <div className="w-0.5 h-10 bg-[#3b7ac8]/60 mx-auto transform rotate-6" />
          </div>
        </div>

        {/* Sticker: "make a wish.." tape banner top left */}
        <div className="absolute top-24 left-4 sm:left-12 z-10">
          <span className="bg-[#fef08a] text-[#854d0e] font-caveat text-xl sm:text-2xl px-3 py-1 rounded border border-[#eab308]/50 shadow-sm transform -rotate-3 inline-block">
            make a wish.. ♥
          </span>
        </div>

        {/* Floating Sticker: Party noise maker / gift box left */}
        <div
          onClick={() => { setGiftOpened(!giftOpened); triggerConfetti(); }}
          className="absolute left-2 sm:left-10 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer hover:scale-110 transition-all"
        >
          <div className="bg-[#eff6ff] border-3 border-[#3b82f6] p-3 rounded-2xl shadow-md flex flex-col items-center relative">
            <Gift className="w-8 h-8 sm:w-12 sm:h-12 text-[#2563eb]" />
            <span className="font-caveat text-xs sm:text-sm text-[#1d4ed8] mt-1 font-bold">
              {giftOpened ? 'Surprise! 🎉' : 'Tap to open! 🎁'}
            </span>
          </div>
        </div>

        {/* Floating Sticker: Cake Slice bottom-left */}
        <div
          onClick={() => onSelectScreen('cake')}
          className="absolute bottom-24 left-2 sm:left-8 z-10 cursor-pointer hover:scale-110 transition-transform"
        >
          <div className="bg-[#fffdf7] border-2 border-[#3b82f6] p-2.5 rounded-xl shadow-md flex items-center gap-2">
            <Cake className="w-8 h-8 text-[#3b82f6]" />
            <div className="text-left">
              <p className="font-caveat text-base text-[#1e40af] font-bold leading-tight">Eat Cake!</p>
              <p className="font-shortstack text-[10px] text-gray-500">Click to blow candles</p>
            </div>
          </div>
        </div>

        {/* Centerpiece Photo Frame with Tape & Party Hat */}
        <div className="flex flex-col items-center justify-center my-6 z-10">
          <div className="relative group max-w-sm sm:max-w-md w-full">
            {/* Safety Pin graphic on top corner */}
            <div className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 z-30 text-[#2563eb] transform -rotate-45 font-bold text-3xl drop-shadow">
              🧷
            </div>

            {/* Party Hat on photo top */}
            <div className="absolute -top-10 sm:-top-14 left-1/2 transform -translateX-1/2 z-30 text-4xl sm:text-6xl drop-shadow-md animate-bounce">
              🥳
            </div>

            {/* Polaroid Frame */}
            <div className="bg-[#1e427b] p-3 sm:p-5 rounded-2xl border-4 border-[#3b82f6] shadow-2xl relative transform -rotate-1 group-hover:rotate-0 transition-transform duration-300">
              {/* Corner tapes */}
              <div className="tape-corner-right" />

              {/* Photo Image */}
              <div className="bg-white p-2 sm:p-3 rounded-xl border border-[#93c5fd] shadow-inner overflow-hidden">
                <img
                  src={data.mainPhotoUrl}
                  alt={data.recipientName}
                  referrerPolicy="no-referrer"
                  className="w-full h-64 sm:h-80 object-cover rounded-lg filter grayscale contrast-105 hover:grayscale-0 transition-all duration-500"
                />
              </div>

              {/* Bunting Banner Flag underneath */}
              <div className="flex justify-center items-center gap-1.5 mt-3 pt-1">
                {['h','a','p','p','y',' ','b','i','r','t','h','d','a','y','!'].map((char, i) => (
                  <span
                    key={i}
                    className={`inline-block font-caveat font-bold text-lg sm:text-2xl ${
                      char === ' ' ? 'w-2' : 'px-1.5 py-0.5 bg-[#fef08a] text-[#1e3a8a] border border-[#2563eb]/30 rounded shadow-xs transform ' + (i % 2 === 0 ? '-rotate-3' : 'rotate-3')
                    }`}
                  >
                    {char}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Torn Paper Quote Note below main photo */}
          <div className="mt-6 sm:mt-8 relative max-w-md w-full text-center">
            <div className="bg-[#fefce8] border-2 border-dashed border-[#ca8a04] px-6 py-3 rounded-lg shadow-md transform rotate-1">
              <p className="font-caveat text-2xl sm:text-3xl text-[#1e3a8a] font-semibold">
                "{data.birthdayWish}"
              </p>
            </div>
          </div>
        </div>

        {/* Sticker: Balloons & Banner top right */}
        <div className="absolute top-8 right-2 sm:right-8 z-10 text-right">
          <div className="bg-[#fefce8] text-[#1e3a8a] font-caveat text-2xl sm:text-3xl px-4 py-2 rounded-xl border-2 border-[#3b82f6]/40 shadow transform rotate-3 inline-block">
            happy birthday! <br />
            <span className="text-[#2563eb] font-bold">{data.recipientName}</span>
          </div>
        </div>

        {/* Letter Box Container at the bottom */}
        <div className="mt-8 max-w-2xl mx-auto w-full z-10">
          <div className="bg-[#fffdf7] border-4 border-[#3b7ac8] rounded-2xl p-5 sm:p-8 shadow-xl relative tape-top">
            <div className="flex items-center justify-between border-b-2 border-dashed border-[#93c5fd] pb-3 mb-4">
              <h2 className="font-caveat font-bold text-2xl sm:text-3xl text-[#1e3a8a] flex items-center gap-2">
                <Heart className="w-6 h-6 text-[#2563eb] fill-[#2563eb]" /> {data.letterTitle}
              </h2>
              <Sparkles className="w-5 h-5 text-[#f59e0b]" />
            </div>

            <p className="font-itim text-lg sm:text-xl text-[#1e293b] leading-relaxed whitespace-pre-line">
              {data.letterBody}
            </p>

            <div className="mt-6 text-right font-caveat text-2xl text-[#2563eb] font-bold">
              With lots of love, forever 💕
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="w-full max-w-4xl flex items-center justify-center gap-3 sm:gap-6 mt-8 mb-4 z-20 flex-wrap">
        <button
          onClick={() => onSelectScreen('photos')}
          className="bg-[#3b82f6] hover:bg-[#2563eb] text-white px-5 py-2.5 rounded-full font-itim text-base sm:text-lg shadow-md transition-transform hover:scale-105 cursor-pointer"
        >
          📷 Photo Gallery
        </button>
        <button
          onClick={() => onSelectScreen('music')}
          className="bg-[#3b82f6] hover:bg-[#2563eb] text-white px-5 py-2.5 rounded-full font-itim text-base sm:text-lg shadow-md transition-transform hover:scale-105 cursor-pointer"
        >
          🎵 Birthday Music
        </button>
        <button
          onClick={() => onSelectScreen('flowers')}
          className="bg-[#3b82f6] hover:bg-[#2563eb] text-white px-5 py-2.5 rounded-full font-itim text-base sm:text-lg shadow-md transition-transform hover:scale-105 cursor-pointer"
        >
          💐 Flower Messages
        </button>
        <button
          onClick={() => onSelectScreen('cake')}
          className="bg-[#3b82f6] hover:bg-[#2563eb] text-white px-5 py-2.5 rounded-full font-itim text-base sm:text-lg shadow-md transition-transform hover:scale-105 cursor-pointer"
        >
          🎂 Birthday Cake
        </button>
      </div>
    </div>
  );
};
