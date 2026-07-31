import React, { useState, useEffect } from 'react';
import { ScreenMode, ScrapbookData, PolaroidPhoto } from './types';
import { defaultScrapbookData, ginghamBg } from './data/defaultData';
import { NavigationMenu } from './components/NavigationMenu';
import { HeroScrapbook } from './components/HeroScrapbook';
import { PhotoGallery } from './components/PhotoGallery';
import { MusicPlayer } from './components/MusicPlayer';
import { FlowerMessages } from './components/FlowerMessages';
import { CakeView } from './components/CakeView';
import { PersonalizeModal } from './components/PersonalizeModal';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenMode>('menu');
  const [data, setData] = useState<ScrapbookData>(() => {
    const saved = localStorage.getItem('birthday_scrapbook_data');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved data', e);
      }
    }
    return defaultScrapbookData;
  });
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('birthday_scrapbook_data', JSON.stringify(data));
  }, [data]);

  const handleAddPhoto = (newPhoto: PolaroidPhoto) => {
    setData((prev) => ({
      ...prev,
      photos: [newPhoto, ...prev.photos],
    }));
  };

  const handleSaveData = (newData: ScrapbookData) => {
    setData(newData);
  };

  return (
    <div
      className="min-h-screen w-full relative select-none font-itim"
      style={{
        backgroundImage: `url(${ginghamBg})`,
        backgroundRepeat: 'repeat',
        backgroundSize: '240px 240px',
      }}
    >
      {/* Background Soft Overlay */}
      <div className="min-h-screen w-full bg-white/20 backdrop-blur-[1px]">
        
        {/* Render Active Screen */}
        {currentScreen === 'menu' && (
          <NavigationMenu
            onSelectScreen={setCurrentScreen}
            recipientName={data.recipientName}
          />
        )}

        {currentScreen === 'hero_scrapbook' && (
          <HeroScrapbook
            data={data}
            onSelectScreen={setCurrentScreen}
            onOpenEditModal={() => setIsEditModalOpen(true)}
          />
        )}

        {currentScreen === 'photos' && (
          <PhotoGallery
            photos={data.photos}
            onSelectScreen={setCurrentScreen}
            onAddPhoto={handleAddPhoto}
          />
        )}

        {currentScreen === 'music' && (
          <MusicPlayer
            song={data.song}
            onSelectScreen={setCurrentScreen}
          />
        )}

        {currentScreen === 'flowers' && (
          <FlowerMessages
            messages={data.flowerMessages}
            onSelectScreen={setCurrentScreen}
          />
        )}

        {currentScreen === 'cake' && (
          <CakeView
            onSelectScreen={setCurrentScreen}
            birthdayWish={data.birthdayWish}
          />
        )}

      </div>

      {/* Personalize Customization Modal */}
      <PersonalizeModal
        data={data}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleSaveData}
      />
    </div>
  );
}
