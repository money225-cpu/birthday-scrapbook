import React, { useState } from 'react';
import { ScrapbookData } from '../types';
import { X, Save, Heart, Sparkles } from 'lucide-react';

interface PersonalizeModalProps {
  data: ScrapbookData;
  isOpen: boolean;
  onClose: () => void;
  onSave: (newData: ScrapbookData) => void;
}

export const PersonalizeModal: React.FC<PersonalizeModalProps> = ({ data, isOpen, onClose, onSave }) => {
  const [recipientName, setRecipientName] = useState(data.recipientName);
  const [birthdayWish, setBirthdayWish] = useState(data.birthdayWish);
  const [letterTitle, setLetterTitle] = useState(data.letterTitle);
  const [letterBody, setLetterBody] = useState(data.letterBody);
  const [mainPhotoUrl, setMainPhotoUrl] = useState(data.mainPhotoUrl);
  const [songTitle, setSongTitle] = useState(data.song.title);
  const [songArtist, setSongArtist] = useState(data.song.artist);
  const [songYoutubeId, setSongYoutubeId] = useState(data.song.youtubeId || '');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...data,
      recipientName: recipientName.trim() || 'my baby!',
      birthdayWish: birthdayWish.trim() || 'may your day be as special as you are!',
      letterTitle: letterTitle.trim() || 'Happy birthday!',
      letterBody: letterBody.trim(),
      mainPhotoUrl: mainPhotoUrl.trim() || data.mainPhotoUrl,
      song: {
        ...data.song,
        title: songTitle.trim() || 'Best Part',
        artist: songArtist.trim() || 'Daniel Caesar',
        youtubeId: songYoutubeId.trim() || 'v8o1p4_m_Lg',
      },
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-[#fffdf7] border-4 border-[#3b7ac8] rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b-2 border-dashed border-[#93c5fd] pb-3 mb-4">
          <h2 className="font-caveat font-bold text-3xl text-[#1e3a8a] flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-[#f59e0b]" /> Personalize Scrapbook
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 font-itim">
          <div>
            <label className="block text-sm text-[#1e3a8a] font-bold mb-1">
              Recipient Name / Title:
            </label>
            <input
              type="text"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              placeholder="e.g. my baby!"
              className="w-full p-2.5 border-2 border-[#93c5fd] rounded-xl bg-white focus:outline-none focus:border-[#3b82f6]"
            />
          </div>

          <div>
            <label className="block text-sm text-[#1e3a8a] font-bold mb-1">
              Short Wish Quote:
            </label>
            <input
              type="text"
              value={birthdayWish}
              onChange={(e) => setBirthdayWish(e.target.value)}
              placeholder="e.g. may your day be as special as you are!"
              className="w-full p-2.5 border-2 border-[#93c5fd] rounded-xl bg-white focus:outline-none focus:border-[#3b82f6]"
            />
          </div>

          <div>
            <label className="block text-sm text-[#1e3a8a] font-bold mb-1">
              Main Photo Image URL:
            </label>
            <input
              type="url"
              value={mainPhotoUrl}
              onChange={(e) => setMainPhotoUrl(e.target.value)}
              placeholder="https://..."
              className="w-full p-2.5 border-2 border-[#93c5fd] rounded-xl bg-white focus:outline-none focus:border-[#3b82f6]"
            />
          </div>

          <div>
            <label className="block text-sm text-[#1e3a8a] font-bold mb-1">
              Birthday Letter Title:
            </label>
            <input
              type="text"
              value={letterTitle}
              onChange={(e) => setLetterTitle(e.target.value)}
              className="w-full p-2.5 border-2 border-[#93c5fd] rounded-xl bg-white focus:outline-none focus:border-[#3b82f6]"
            />
          </div>

          <div>
            <label className="block text-sm text-[#1e3a8a] font-bold mb-1">
              Birthday Letter Message:
            </label>
            <textarea
              rows={4}
              value={letterBody}
              onChange={(e) => setLetterBody(e.target.value)}
              className="w-full p-2.5 border-2 border-[#93c5fd] rounded-xl bg-white focus:outline-none focus:border-[#3b82f6]"
            />
          </div>

          <div className="pt-2 border-t border-dashed border-[#93c5fd]">
            <label className="block text-sm text-[#1e3a8a] font-bold mb-1">
              Music Track Title & YouTube Video ID:
            </label>
            <div className="grid grid-cols-2 gap-2 mb-2">
              <input
                type="text"
                placeholder="Song Title"
                value={songTitle}
                onChange={(e) => setSongTitle(e.target.value)}
                className="p-2 border-2 border-[#93c5fd] rounded-xl bg-white text-sm"
              />
              <input
                type="text"
                placeholder="Artist Name"
                value={songArtist}
                onChange={(e) => setSongArtist(e.target.value)}
                className="p-2 border-2 border-[#93c5fd] rounded-xl bg-white text-sm"
              />
            </div>
            <input
              type="text"
              placeholder="YouTube Video ID (e.g. v8o1p4_m_Lg)"
              value={songYoutubeId}
              onChange={(e) => setSongYoutubeId(e.target.value)}
              className="w-full p-2 border-2 border-[#93c5fd] rounded-xl bg-white text-sm"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border-2 border-gray-300 text-gray-600 rounded-xl cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-[#3b82f6] hover:bg-[#2563eb] text-white rounded-xl shadow flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" /> Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
