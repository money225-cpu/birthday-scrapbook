import React, { useState } from 'react';
import { ScreenMode, FlowerMessage } from '../types';
import { ArrowLeft, Sparkles, X, Heart, Flower2, Gift } from 'lucide-react';
import { tulipBouquetImg } from '../data/defaultData';
import confetti from 'canvas-confetti';

interface FlowerMessagesProps {
  messages: FlowerMessage[];
  onSelectScreen: (screen: ScreenMode) => void;
}

export const FlowerMessages: React.FC<FlowerMessagesProps> = ({ messages, onSelectScreen }) => {
  const [selectedMsg, setSelectedMsg] = useState<FlowerMessage | null>(null);

  const handleOpenMessage = (msg: FlowerMessage) => {
    setSelectedMsg(msg);
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#60a5fa', '#93c5fd', '#bfdbfe', '#fbcfe8', '#fef08a']
    });
  };

  return (
    <div className="min-h-screen relative p-4 sm:p-8 flex flex-col justify-between items-center overflow-x-hidden">
      {/* Header */}
      <div className="w-full max-w-5xl mx-auto flex items-center justify-between mb-4 sm:mb-6 z-20">
        <button
          onClick={() => onSelectScreen('menu')}
          className="bg-[#fffdf7] hover:bg-[#f0f7ff] text-[#2c5282] border-2 border-[#3b7ac8] px-4 py-2 rounded-xl font-itim text-lg shadow flex items-center gap-2 cursor-pointer transition-transform hover:-translate-x-1"
        >
          <ArrowLeft className="w-5 h-5 text-[#3b7ac8]" /> Back
        </button>

        <h1 className="font-caveat font-bold text-3xl sm:text-5xl text-[#1e3a8a] drop-shadow-sm text-center">
          Birthday Flower Messages 💐
        </h1>

        <div className="w-16" />
      </div>

      {/* Main Container - exact match to user Images 5 & 8 */}
      <div className="w-full max-w-4xl my-auto z-10">
        <div className="bg-[#fffdf7] border-4 border-[#3b7ac8] rounded-3xl p-6 sm:p-10 shadow-2xl relative tape-top">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Left Side: 6 Blue Flower Message Buttons (exact match images 5 & 8) */}
            <div className="md:col-span-7 flex flex-col gap-3.5">
              {messages.map((msg, index) => (
                <button
                  key={msg.id || index}
                  onClick={() => handleOpenMessage(msg)}
                  className="group bg-[#e2eafc] hover:bg-[#d0e1fd] border-3 border-[#3b7ac8] rounded-xl p-2.5 sm:p-3 flex items-center gap-3 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 active:scale-98 cursor-pointer text-left"
                >
                  {/* Tulip Icon Box */}
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg border-2 border-[#82a9de] flex items-center justify-center shrink-0 group-hover:rotate-12 transition-transform">
                    <Flower2 className="w-6 h-6 text-[#2563eb]" />
                  </div>

                  {/* Message Title text */}
                  <span className="font-itim text-lg sm:text-2xl text-[#1e3a8a] font-medium flex-1 group-hover:text-[#1d4ed8]">
                    {msg.title}
                  </span>

                  <Heart className="w-5 h-5 text-[#3b82f6]/40 group-hover:text-[#2563eb] group-hover:scale-125 transition-all" />
                </button>
              ))}
            </div>

            {/* Right Side: Watercolor Tulip Bouquet Illustration (exact match image 8) */}
            <div className="md:col-span-5 flex flex-col items-center justify-center relative">
              <div className="relative group">
                <img
                  src={tulipBouquetImg}
                  alt="Tulip Bouquet"
                  referrerPolicy="no-referrer"
                  className="w-56 h-72 sm:w-72 sm:h-96 object-contain filter drop-shadow-xl hover:scale-105 transition-transform duration-300"
                />
                
                {/* Handwritten Tag */}
                <div className="absolute bottom-2 right-2 bg-[#fefce8] border-2 border-[#3b82f6] px-4 py-1.5 rounded-lg shadow-md transform rotate-3">
                  <p className="font-caveat font-bold text-2xl text-[#1e3a8a]">
                    Flowers for you! 🌷
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Message Modal / Popup Note Card */}
      {selectedMsg && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedMsg(null)}
        >
          <div
            className="bg-[#fffdf7] border-4 border-[#3b7ac8] rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative tape-top transform animate-in fade-in zoom-in duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedMsg(null)}
              className="absolute top-4 right-4 w-9 h-9 bg-[#f1f5f9] hover:bg-[#e2e2e2] rounded-full flex items-center justify-center text-[#1e3a8a] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4 border-b-2 border-dashed border-[#93c5fd] pb-3">
              <div className="w-12 h-12 bg-[#eff6ff] rounded-xl border-2 border-[#3b82f6] flex items-center justify-center">
                <Flower2 className="w-7 h-7 text-[#2563eb]" />
              </div>
              <h3 className="font-caveat font-bold text-3xl text-[#1e3a8a]">
                "{selectedMsg.title}"
              </h3>
            </div>

            <div className="bg-[#fefce8] border-2 border-[#fef08a] p-5 rounded-2xl shadow-inner my-4">
              <p className="font-itim text-xl text-[#1e293b] leading-relaxed">
                {selectedMsg.fullNote}
              </p>
            </div>

            <div className="flex justify-end items-center gap-2 mt-4">
              <span className="font-caveat text-2xl text-[#2563eb] font-bold">
                With all my love 💕
              </span>
            </div>
          </div>
        </div>
      )}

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
