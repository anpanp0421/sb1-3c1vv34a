import React, { useState, useEffect } from 'react';
import { ArrowRight, Home, Volume2, Target } from 'lucide-react';
import { Theme, Question, InteractiveElement } from '../types';
import { useAudio } from '../hooks/useAudio';
import { PhoneticPractice } from './practices/PhoneticPractice';
import { EnglishPractice } from './practices/EnglishPractice';
import { MathPractice } from './practices/MathPractice';
import { MiniGamePractice } from './practices/MiniGamePractice';
import { StoryEnding } from './StoryEnding';

interface GameLevelProps {
  theme: Theme;
  onBackToHome: () => void;
}

export const GameLevel: React.FC<GameLevelProps> = ({ theme, onBackToHome }) => {
  const [currentLevel, setCurrentLevel] = useState(1);
  const [showCelebration, setShowCelebration] = useState(false);
  const [gameProgress, setGameProgress] = useState({ correctAnswers: 0, totalQuestions: 0 });
  const [showStoryEnding, setShowStoryEnding] = useState(false);
  const [interactiveElements, setInteractiveElements] = useState<InteractiveElement[]>([]);
  const [score, setScore] = useState(0);
  const { speak, playSound } = useAudio();

  const levels = [
    { id: 1, name: '注音練習', component: PhoneticPractice },
    { id: 2, name: '英文學習', component: EnglishPractice },
    { id: 3, name: '數學加法', component: MathPractice },
    { id: 4, name: '趣味遊戲', component: MiniGamePractice }
  ];

  useEffect(() => {
    // 生成互動元素
    generateInteractiveElements();
    const interval = setInterval(generateInteractiveElements, 5000);
    return () => clearInterval(interval);
  }, [theme]);

  const generateInteractiveElements = () => {
    const elements: InteractiveElement[] = [];
    const elementTypes = getThemeElements(theme.id);
    
    for (let i = 0; i < 3; i++) {
      const element = elementTypes[Math.floor(Math.random() * elementTypes.length)];
      elements.push({
        id: `element-${Date.now()}-${i}`,
        type: 'flying',
        x: Math.random() * 80 + 10,
        y: Math.random() * 60 + 20,
        image: element.image,
        points: element.points,
        active: true
      });
    }
    
    setInteractiveElements(elements);
    
    // 5秒後自動消失
    setTimeout(() => {
      setInteractiveElements([]);
    }, 4000);
  };

  const getThemeElements = (themeId: string) => {
    const elementMap: Record<string, Array<{image: string, points: number}>> = {
      'dragon-trainer': [
        { image: '🥚', points: 10 }, // 龍蛋
        { image: '🔥', points: 15 }, // 火焰
        { image: '⚔️', points: 20 }  // 劍
      ],
      'pokemon-trainer': [
        { image: '⚡', points: 10 }, // 電擊
        { image: '🎾', points: 15 }, // 寶貝球
        { image: '⭐', points: 20 }  // 星星
      ],
      'robocar-poli': [
        { image: '🔥', points: 10 }, // 火災
        { image: '🚨', points: 15 }, // 警報
        { image: '🏠', points: 20 }  // 房屋
      ],
      'nausicaa': [
        { image: '🦋', points: 10 }, // 蝴蝶
        { image: '🌿', points: 15 }, // 植物
        { image: '💨', points: 20 }  // 風
      ],
      'castle-in-sky': [
        { image: '💎', points: 10 }, // 飛行石
        { image: '🤖', points: 15 }, // 機器人
        { image: '☁️', points: 20 }  // 雲朵
      ],
      'totoro': [
        { image: '🌰', points: 10 }, // 橡實
        { image: '🍃', points: 15 }, // 葉子
        { image: '🌙', points: 20 }  // 月亮
      ]
    };
    
    return elementMap[themeId] || elementMap['dragon-trainer'];
  };

  const handleElementClick = (elementId: string) => {
    const element = interactiveElements.find(e => e.id === elementId);
    if (element) {
      setScore(score + element.points);
      setInteractiveElements(prev => prev.filter(e => e.id !== elementId));
      playSound('correct');
      speak(`得到 ${element.points} 分！`);
    }
  };
  const CurrentPractice = levels[currentLevel - 1].component;

  const handleLevelComplete = (levelProgress?: { correctAnswers: number; totalQuestions: number }) => {
    if (levelProgress) {
      setGameProgress(prev => ({
        correctAnswers: prev.correctAnswers + levelProgress.correctAnswers,
        totalQuestions: prev.totalQuestions + levelProgress.totalQuestions
      }));
    }
    
    setShowCelebration(true);
    playSound('celebration');
    
    setTimeout(() => {
      setShowCelebration(false);
      if (currentLevel < 4) {
        setCurrentLevel(currentLevel + 1);
      } else {
        // 遊戲完成，顯示故事結局
        setShowStoryEnding(true);
        setTimeout(() => {
          setShowStoryEnding(false);
          setTimeout(onBackToHome, 1000);
        }, 8000);
      }
    }, 2000);
  };

  const handleStoryAudio = () => {
    speak(theme.story);
  };

  if (showStoryEnding) {
    const accuracy = gameProgress.totalQuestions > 0 ? 
      (gameProgress.correctAnswers / gameProgress.totalQuestions) * 100 : 0;
    
    return (
      <StoryEnding 
        theme={theme}
        accuracy={accuracy}
        score={score}
        onComplete={onBackToHome}
      />
    );
  }
  return (
    <div 
      className="min-h-screen relative"
      style={{ 
        background: `linear-gradient(135deg, ${theme.colors.background}, ${theme.colors.secondary})` 
      }}
    >
      {/* 互動元素 */}
      {interactiveElements.map((element) => (
        <button
          key={element.id}
          onClick={() => handleElementClick(element.id)}
          className="absolute text-2xl animate-bounce hover:scale-110 transition-transform z-10 pointer-events-auto"
          style={{
            left: `${element.x}%`,
            top: `${element.y}%`,
            animationDuration: '2s'
          }}
        >
          {element.image}
        </button>
      ))}

      {/* Header */}
      <div className="flex justify-between items-center p-4 bg-white/10 backdrop-blur-sm relative z-20">
        <div className="flex items-center gap-3">
          <div className="text-4xl">{theme.characterImage}</div>
          <div>
            <h1 className="text-2xl font-bold text-white">{theme.name}</h1>
            <p className="text-white/80">關卡 {currentLevel}: {levels[currentLevel - 1].name}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-sm text-white rounded-full">
            <Target size={16} />
            <span>{score}</span>
          </div>
          <button
            onClick={onBackToHome}
            className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full hover:bg-white/30 transition-colors"
          >
            <Home size={20} />
            回到首頁
          </button>
        </div>
      </div>

      {/* Practice Component */}
      <div className="px-6 pb-6 pt-6 relative z-20 pointer-events-auto">
        <CurrentPractice 
          theme={theme} 
          onComplete={handleLevelComplete}
          level={currentLevel}
        />
      </div>

      {/* Level Navigation */}
      <div className="flex justify-center p-6 relative z-20">
        <div className="flex gap-2">
          {levels.map((level, index) => (
            <div
              key={level.id}
              className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${
                index + 1 === currentLevel
                  ? 'bg-white text-gray-800 shadow-lg'
                  : index + 1 < currentLevel
                  ? 'bg-green-500 text-white'
                  : 'bg-white/20 text-white/60'
              }`}
            >
              {index + 1}
            </div>
          ))}
        </div>
      </div>

      {/* Celebration Animation */}
      {showCelebration && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl p-12 text-center animate-bounce">
            <div className="text-8xl mb-4">🎉</div>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              {currentLevel < 4 ? '太棒了！' : '遊戲完成！'}
            </h2>
            <p className="text-xl text-gray-600">
              {currentLevel < 4 ? '你完成了這個關卡！' : '恭喜你完成所有挑戰！'}
            </p>
            {currentLevel >= 4 && (
              <p className="text-sm text-gray-500 mt-2">3秒後自動回到主頁...</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};