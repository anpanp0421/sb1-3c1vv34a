import React, { useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { allThemes, originalThemes, ghibliThemes } from '../data/themes';
import { Theme } from '../types';

interface HomePageProps {
  onSelectTheme: (theme: Theme) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onSelectTheme }) => {
  const [isGhibliMode, setIsGhibliMode] = useState(false);
  const currentThemes = isGhibliMode ? ghibliThemes : originalThemes;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex flex-col items-center justify-center p-4">
      <div className="text-center mb-8">
        <h1 className="text-6xl font-bold text-white mb-4 drop-shadow-lg">
          🌟 小朋友學習樂園 🌟
        </h1>
        <p className="text-xl text-white/90 mb-6 drop-shadow">
          {isGhibliMode ? '選擇你最喜歡的吉卜力冒險！' : '選擇你最喜歡的冒險主題！'}
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 w-full max-w-4xl mb-8">
        {currentThemes.map((theme) => (
          <div
            key={theme.id}
            className="bg-white rounded-3xl p-6 shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 cursor-pointer group"
            onClick={() => onSelectTheme(theme)}
          >
            <div 
              className="h-40 rounded-2xl mb-4 flex items-center justify-center text-6xl shadow-inner"
              style={{ backgroundColor: theme.colors.background }}
            >
              {theme.characterImage}
            </div>
            
            <h3 className="text-2xl font-bold text-center mb-2" style={{ color: theme.colors.primary }}>
              {theme.name}
            </h3>
            
            <p className="text-gray-600 text-center mb-4 text-sm leading-relaxed">
              主角：{theme.protagonist}
            </p>
            
            <div className="bg-gray-50 rounded-lg p-3 mb-4 text-xs text-gray-700 leading-relaxed max-h-20 overflow-y-auto">
              {theme.story}
            </div>
            
            <div className="flex items-center justify-center">
              <button
                className="flex items-center gap-2 px-6 py-3 rounded-full text-white font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                style={{ backgroundColor: theme.colors.accent }}
              >
                <Play size={20} />
                開始冒險
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={() => setIsGhibliMode(!isGhibliMode)}
        className="flex items-center gap-2 px-8 py-4 bg-white/20 backdrop-blur-sm text-white rounded-full font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 border-2 border-white/30"
      >
        <RotateCcw size={24} />
        切換主題
      </button>

      <div className="mt-8 text-center text-white/80 text-sm">
        <p>適合 5-7 歲學齡前兒童 • 注音學習 • 英文單字 • 數學練習 • 互動遊戲</p>
      </div>
    </div>
  );
};