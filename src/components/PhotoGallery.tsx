import React, { useState } from 'react';
import { ScreenMode, PolaroidPhoto } from '../types';
import { ArrowLeft, Plus, X, Heart, Sparkles, Smile, PartyPopper } from 'lucide-react';
import confetti from 'canvas-confetti';

interface PhotoGalleryProps {
  photos: PolaroidPhoto[];
  onSelectScreen: (screen: ScreenMode) => void;
  onAddPhoto?: (photo: PolaroidPhoto) => void;
}

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({ photos, onSelectScreen, onAddPhoto }) => {
  const [selectedPhoto, setSelectedPhoto] = useState<PolaroidPhoto | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [newCaption, setNewCaption] = useState('');

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPhotoUrl.trim() || !onAddPhoto) return;
    onAddPhoto({
      id: 'p_' + Date.now(),
      url: newPhotoUrl.trim(),
      caption: newCaption.trim() || 'Precious Birthday Memory ✨',
      rotation: Math.floor(Math.random() * 8) - 4,
      tape: 'top',
      partyHat: Math.random() > 0.5,
    });
    setNewPhotoUrl('');
    setNewCaption('');
    setShowAddModal(false);
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
  };

  return (
    <div className="min-h-screen relative p-4 sm:p-8 flex flex-col justify-between overflow-x-hidden">
      {/* Top Bar */}
      <div className="w-full max-w-5xl mx-auto flex items-center justify-between mb-6 z-20">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onSelectScreen('menu')}
            className="bg-[#fffdf7] hover:bg-[#f0f7ff] text-[#2c5282] border-2 border-[#3b7ac8] px-4 py-2 rounded-xl font-itim text-lg shadow flex items-center gap-2 cursor-pointer transition-transform hover:-translate-x-1"
          >
            <ArrowLeft className="w-5 h-5 text-[#3b7ac8]" /> Back
          </button>
          <h1 className="font-caveat font-bold text-3xl sm:text-5xl text-[#1e3a8a] drop-shadow-sm">
            Photo Gallery 📸
          </h1>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-[#3b82f6] hover:bg-[#2563eb] text-white px-4 py-2 rounded-xl font-itim text-base sm:text-lg shadow-md flex items-center gap-1.5 cursor-pointer transition-transform hover:scale-105"
        >
          <Plus className="w-5 h-5" /> Add Photo
        </button>
      </div>

      {/* Decorative Floating Stickers - matching exact user screenshot 4 */}
      <div className="w-full max-w-5xl mx-auto relative min-h-[500px] my-auto py-6">
        {/* Top Stickers */}
        <div className="absolute top-0 left-8 z-10 hidden sm:block">
          <span className="font-caveat font-bold text-3xl text-[#1d4ed8]">happy birthday!</span>
        </div>

        <div className="absolute top-12 right-12 z-10 hidden sm:block">
          <span className="font-caveat font-bold text-2xl text-[#1d4ed8] bg-[#fef08a] px-3 py-1 rounded border border-[#eab308]/40 transform rotate-6 inline-block shadow-xs">
            make a wish.. ♥
          </span>
        </div>

        {/* Scattered Polaroid Photos Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10 relative z-10 px-2 sm:px-4">
          {photos.map((photo) => {
            const rotStyle = { transform: `rotate(${photo.rotation || 0}deg)` };
            return (
              <div
                key={photo.id}
                onClick={() => setSelectedPhoto(photo)}
                style={rotStyle}
                className="group relative bg-[#fffdf7] p-4 pb-6 rounded-xl border-2 border-[#82a9de] shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer transform"
              >
                {/* Party Hat sticker on top corner */}
                {photo.partyHat && (
                  <div className="absolute -top-7 -right-3 z-30 text-4xl drop-shadow hover:scale-125 transition-transform">
                    🥳
                  </div>
                )}

                {/* Tape Graphic */}
                {photo.tape === 'top' && <div className="tape-top" />}
                {photo.tape === 'corners' && <div className="tape-corner-left" />}

                {/* Photo Image container */}
                <div className="w-full h-56 bg-[#e2e8f0] rounded-lg overflow-hidden border border-gray-200 shadow-inner mb-3 relative">
                  <img
                    src={photo.url}
                    alt={photo.caption || 'Memory'}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Subtle paper reflection line */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
                </div>

                {/* Photo Caption */}
                <p className="font-caveat text-center text-2xl text-[#1e3a8a] font-bold tracking-wide">
                  {photo.caption || 'Sweet memory ✨'}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Right Back Arrow Button - exact match to user screenshot 4 & 7 */}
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

      {/* Expanded Photo Preview Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="bg-[#fffdf7] border-4 border-[#3b7ac8] rounded-3xl p-6 max-w-md w-full shadow-2xl relative tape-top transform animate-in fade-in zoom-in duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 w-9 h-9 bg-[#f1f5f9] hover:bg-[#e2e8f0] rounded-full flex items-center justify-center text-[#1e3a8a] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="bg-white p-2 rounded-2xl border-2 border-[#93c5fd] shadow-inner mb-4 overflow-hidden">
              <img
                src={selectedPhoto.url}
                alt={selectedPhoto.caption}
                referrerPolicy="no-referrer"
                className="w-full h-80 object-cover rounded-xl"
              />
            </div>

            <div className="text-center mt-2">
              <p className="font-caveat text-3xl text-[#1e3a8a] font-bold mb-2">
                {selectedPhoto.caption}
              </p>
              <p className="font-shortstack text-sm text-gray-500">
                Happy Birthday Memories 💕
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Add Photo Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowAddModal(false)}
        >
          <div
            className="bg-[#fffdf7] border-4 border-[#3b7ac8] rounded-3xl p-6 max-w-md w-full shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b pb-3 mb-4">
              <h3 className="font-caveat font-bold text-3xl text-[#1e3a8a]">
                Add Polaroid Photo 📸
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div>
                <label className="block font-itim text-[#1e3a8a] mb-1">Image URL:</label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={newPhotoUrl}
                  onChange={(e) => setNewPhotoUrl(e.target.value)}
                  required
                  className="w-full p-2.5 border-2 border-[#93c5fd] rounded-xl bg-white focus:outline-none focus:border-[#3b82f6] font-itim"
                />
              </div>

              <div>
                <label className="block font-itim text-[#1e3a8a] mb-1">Caption / Note:</label>
                <input
                  type="text"
                  placeholder="e.g. Best day ever! 💕"
                  value={newCaption}
                  onChange={(e) => setNewCaption(e.target.value)}
                  className="w-full p-2.5 border-2 border-[#93c5fd] rounded-xl bg-white focus:outline-none focus:border-[#3b82f6] font-itim"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border-2 border-gray-300 text-gray-600 rounded-xl font-itim cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#3b82f6] hover:bg-[#2563eb] text-white rounded-xl font-itim shadow cursor-pointer"
                >
                  Add Photo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
