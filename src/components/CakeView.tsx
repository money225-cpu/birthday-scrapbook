import React, { useState } from 'react';
import { ScreenMode } from '../types';
import { ArrowLeft, RotateCcw, Sparkles, Flame, Wind, PartyPopper } from 'lucide-react';
import { cakeImg } from '../data/defaultData';
import confetti from 'canvas-confetti';

interface CakeViewProps {
  onSelectScreen: (screen: ScreenMode) => void;
  birthdayWish?: string;
}

export const CakeView: React.FC<CakeViewProps> = ({ onSelectScreen, birthdayWish }) => {
  // 5 candles on top of the cake
  const [candles, setCandles] = useState<boolean[]>([true, true, true, true, true]);
  const [showWishModal, setShowWishModal] = useState(false);

  const candleCountLit = candles.filter(Boolean).length;

  const extinguishCandle = (index: number) => {
    if (!candles[index]) return; // already blown out
    const updated = [...candles];
    updated[index] = false;
    setCandles(updated);

    // If that was the last candle
    if (updated.filter(Boolean).length === 0) {
      setTimeout(() => {
        triggerBigConfetti();
        setShowWishModal(true);
      }, 400);
    }
  };

  const blowAllCandles = () => {
    setCandles([false, false, false, false, false]);
    setTimeout(() => {
      triggerBigConfetti();
      setShowWishModal(true);
    }, 400);
  };

  const relightCandles = () => {
    setCandles([true, true, true, true, true]);
    setShowWishModal(false);
  };

  const triggerBigConfetti = () => {
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#3b82f6', '#60a5fa', '#93c5fd', '#fef08a', '#f472b6', '#ffffff']
    });
  };

  return (
    <div className="min-h-screen relative p-4 sm:p-8 flex flex-col justify-between items-center overflow-x-hidden">
      {/* Header Bar */}
      <div className="w-full max-w-4xl mx-auto flex items-center justify-between mb-2 sm:mb-4 z-20">
        <button
          onClick={() => onSelectScreen('menu')}
          className="bg-[#fffdf7] hover:bg-[#f0f7ff] text-[#2c5282] border-2 border-[#3b7ac8] px-4 py-2 rounded-xl font-itim text-lg shadow flex items-center gap-2 cursor-pointer transition-transform hover:-translate-x-1"
        >
          <ArrowLeft className="w-5 h-5 text-[#3b7ac8]" /> Back
        </button>

        <div className="text-center">
          <h1 className="font-caveat font-bold text-3xl sm:text-5xl text-[#1e3a8a] leading-tight">
            Birthday Cake & Wishes
          </h1>
          <p className="font-itim text-lg sm:text-2xl text-[#2563eb]">
            ເປົ່າທຽນເລີຍຢອງ! 🕯️✨
          </p>
        </div>

        <div className="w-16" />
      </div>

      {/* Main Cake Display Section - exact match to user Image 9 */}
      <div className="w-full max-w-3xl my-auto z-10 flex flex-col items-center justify-center">
        
        {/* Wish Speech Bubble sticker top-left of cake */}
        <div className="mb-4 relative max-w-sm w-full text-center">
          <div className="bg-[#fffdf7] border-2 border-[#3b7ac8] p-3 rounded-2xl shadow-md relative transform -rotate-2 inline-block">
            <p className="font-caveat font-bold text-xl sm:text-2xl text-[#1e3a8a]">
              "{birthdayWish || 'Wishing you lots of joy & laughter! ✨'}"
            </p>
          </div>
        </div>

        {/* Central Cake Container */}
        <div className="relative flex flex-col items-center justify-center">
          
          {/* Candle Flame Overlay Controls */}
          <div className="flex justify-center items-end space-x-6 sm:space-x-10 mb-[-20px] sm:mb-[-30px] z-20">
            {candles.map((isLit, idx) => (
              <div
                key={idx}
                onClick={() => extinguishCandle(idx)}
                className="flex flex-col items-center cursor-pointer group"
                title={isLit ? "Click or tap to blow out candle!" : "Candle blown out"}
              >
                {/* Flame / Smoke */}
                <div className="h-10 sm:h-12 flex items-end justify-center">
                  {isLit ? (
                    <div className="animate-flame text-amber-500 hover:scale-125 transition-transform">
                      {/* Flame graphic */}
                      <div className="w-4 h-6 sm:w-5 sm:h-7 rounded-full bg-gradient-to-t from-amber-500 via-yellow-400 to-white shadow-md" />
                    </div>
                  ) : (
                    <div className="animate-smoke text-gray-400 flex flex-col items-center">
                      <div className="w-2 h-2 rounded-full bg-gray-300 mb-1" />
                      <div className="w-3 h-3 rounded-full bg-gray-200" />
                    </div>
                  )}
                </div>

                {/* Candle Stick */}
                <div className="w-3 sm:w-4 h-12 sm:h-16 bg-gradient-to-r from-blue-300 via-blue-100 to-blue-300 border border-[#3b82f6]/60 rounded-t-sm shadow-xs relative">
                  {/* Candle Stripes */}
                  <div className="w-full h-2 bg-[#2563eb]/40 my-2" />
                  <div className="w-full h-2 bg-[#2563eb]/40 my-2" />
                </div>
              </div>
            ))}
          </div>

          {/* Cake Illustration */}
          <div className="relative mt-2">
            <img
              src={cakeImg}
              alt="Birthday Cake"
              referrerPolicy="no-referrer"
              className="w-72 h-72 sm:w-96 sm:h-96 object-contain filter drop-shadow-2xl"
            />
          </div>

          {/* Blow All Button Helper */}
          {candleCountLit > 0 && (
            <button
              onClick={blowAllCandles}
              className="mt-4 bg-[#eff6ff] hover:bg-[#dbeafe] text-[#1e3a8a] border-2 border-[#3b82f6] px-5 py-2 rounded-full font-itim text-base sm:text-lg shadow flex items-center gap-2 cursor-pointer transition-transform hover:scale-105"
            >
              <Wind className="w-5 h-5 text-[#2563eb]" /> Blow Out All Candles 💨
            </button>
          )}

        </div>

      </div>

      {/* Relight Button Bottom Left - exact match Image 9 */}
      <div className="fixed bottom-6 left-6 z-30">
        <button
          onClick={relightCandles}
          className="bg-[#fffdf7] hover:bg-[#f0fdf4] border-3 border-[#3b7ac8] px-5 py-2.5 rounded-2xl shadow-xl flex items-center gap-2 cursor-pointer transition-transform hover:scale-105 active:scale-95"
        >
          <div className="w-7 h-7 rounded-full bg-[#f59e0b] flex items-center justify-center text-white">
            <RotateCcw className="w-4 h-4" />
          </div>
          <span className="font-itim text-xl text-[#1e3a8a] font-bold">Relight</span>
        </button>
      </div>

      {/* Back Arrow Button Bottom Right - exact match Image 9 */}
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

      {/* Wish Celebration Modal */}
      {showWishModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#fffdf7] border-4 border-[#3b7ac8] rounded-3xl p-8 max-w-md w-full text-center shadow-2xl relative tape-top animate-in zoom-in-95 duration-200">
            <div className="w-20 h-20 mx-auto bg-[#fef08a] rounded-full border-2 border-[#eab308] flex items-center justify-center mb-4 shadow">
              <PartyPopper className="w-10 h-10 text-[#d97706]" />
            </div>

            <h3 className="font-caveat font-bold text-4xl text-[#1e3a8a] mb-2">
              ເຕີບໃຫຍ່ອີກບາດກ້າວແລ້ວ! 🎉
            </h3>

            <p className="font-itim text-xl text-[#1e293b] my-4 leading-relaxed">
              ເຖິງເຮົາຊິຝາກເຄັກຜ່ານຂົນສົ່ງບໍ່ໄດ້555 ກໍຂໍສ້າງເຄັກຫນ່ວຍນີ້ໃຫ້ຢອງແທນເນີ ບາດເປົ່າແລ້ວ່າລືມອະທິຖານນຳເດີ້ ສຸດທ້າຍນີ້ກະຂໍໃຫ້ສົມຫວັງນະ ຢອງຄົນສວຍ! ✨💙
            </p>

            <button
              onClick={() => setShowWishModal(false)}
              className="mt-4 px-8 py-3 bg-[#3b82f6] hover:bg-[#2563eb] text-white rounded-2xl font-itim text-lg shadow-lg cursor-pointer transition-transform hover:scale-105"
            >
              Yay! Thank you! 💕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
