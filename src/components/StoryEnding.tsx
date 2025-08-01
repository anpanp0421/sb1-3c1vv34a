import React, { useState, useEffect } from 'react';
import { Star, Trophy, Heart } from 'lucide-react';
import { Theme } from '../types';
import { useAudio } from '../hooks/useAudio';

interface StoryEndingProps {
  theme: Theme;
  accuracy: number;
  score: number;
  onComplete: () => void;
}

export const StoryEnding: React.FC<StoryEndingProps> = ({ 
  theme, 
  accuracy, 
  score, 
  onComplete 
}) => {
  const [showAnimation, setShowAnimation] = useState(true);
  const [currentScene, setCurrentScene] = useState(0);
  const { speak, playSound } = useAudio();

  const isPerfectEnding = accuracy >= 80;
  const ending = isPerfectEnding ? theme.perfectEnding : theme.normalEnding;

  const animationScenes = [
    `${theme.characterImage}`,
    `${theme.characterImage}✨`,
    `${ending.animation}`,
    `${ending.animation}🎊`
  ];

  useEffect(() => {
    if (isPerfectEnding) {
      playSound('celebration');
      speak(`恭喜！${ending.title}`);
    } else {
      playSound('correct');
      speak(ending.title);
    }

    // 動畫場景切換
    const sceneInterval = setInterval(() => {
      setCurrentScene(prev => (prev + 1) % animationScenes.length);
    }, 1000);

    // 播放結局描述
    setTimeout(() => {
      speak(ending.description);
    }, 2000);

    return () => clearInterval(sceneInterval);
  }, []);

  return (
    <div 
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ 
        background: `linear-gradient(135deg, ${theme.colors.background}, ${theme.colors.secondary})` 
      }}
    >
      {/* 背景動畫效果 */}
      <div className="absolute inset-0">
        {Array.from({ length: 20 }, (_, i) => (
          <div
            key={i}
            className="absolute animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              fontSize: '2rem'
            }}
          >
            {isPerfectEnding ? '✨' : '⭐'}
          </div>
        ))}
      </div>

      <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-12 max-w-2xl mx-4 text-center relative z-10">
        {/* 動畫場景 */}
        <div className="text-8xl mb-6 animate-bounce">
          {animationScenes[currentScene]}
        </div>

        {/* 結局標題 */}
        <div className="flex items-center justify-center gap-2 mb-4">
          {isPerfectEnding ? (
            <Trophy className="text-yellow-500" size={32} />
          ) : (
            <Heart className="text-pink-500" size={32} />
          )}
          <h1 className="text-4xl font-bold" style={{ color: theme.colors.primary }}>
            {ending.title}
          </h1>
        </div>

        {/* 成績顯示 */}
        <div className="flex justify-center gap-6 mb-6">
          <div className="text-center">
            <div className="text-2xl font-bold" style={{ color: theme.colors.accent }}>
              {accuracy.toFixed(1)}%
            </div>
            <div className="text-sm text-gray-600">正確率</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold" style={{ color: theme.colors.accent }}>
              {score}
            </div>
            <div className="text-sm text-gray-600">互動得分</div>
          </div>
        </div>

        {/* 星級評價 */}
        <div className="flex justify-center gap-1 mb-6">
          {Array.from({ length: 5 }, (_, i) => (
            <Star
              key={i}
              className={`${
                i < (isPerfectEnding ? 5 : Math.max(3, Math.floor(accuracy / 20)))
                  ? 'text-yellow-400 fill-current'
                  : 'text-gray-300'
              }`}
              size={24}
            />
          ))}
        </div>

        {/* 結局描述 */}
        <p className="text-lg text-gray-700 leading-relaxed mb-8">
          {ending.description}
        </p>

        {/* 特殊獎勵訊息 */}
        {isPerfectEnding && (
          <div className="bg-yellow-100 border-2 border-yellow-300 rounded-lg p-4 mb-6">
            <div className="text-yellow-800 font-bold text-lg">🏆 完美結局獎勵！</div>
            <div className="text-yellow-700">你獲得了特殊的完美結局徽章！</div>
          </div>
        )}

        {/* 返回按鈕 */}
        <button
          onClick={onComplete}
          className="px-8 py-4 rounded-full text-white font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          style={{ backgroundColor: theme.colors.accent }}
        >
          回到主頁
        </button>

        {/* 倒數計時 */}
        <p className="text-sm text-gray-500 mt-4">
          8秒後自動返回主頁...
        </p>
      </div>
    </div>
  );
};