import React, { useState, useEffect } from 'react';
import { Gamepad2 } from 'lucide-react';
import { Theme } from '../../types';
import { useAudio } from '../../hooks/useAudio';
import { ColorMatchingGame } from '../minigames/ColorMatchingGame';
import { ShapePatternGame } from '../minigames/ShapePatternGame';
import { MemoryCardGame } from '../minigames/MemoryCardGame';
import { NumberSequenceGame } from '../minigames/NumberSequenceGame';
import { AnimalSoundGame } from '../minigames/AnimalSoundGame';
import { FruitSortingGame } from '../minigames/FruitSortingGame';
import { RhythmGame } from '../minigames/RhythmGame';
import { DrawingGame } from '../minigames/DrawingGame';
import { CountingGame } from '../minigames/CountingGame';

interface MiniGamePracticeProps {
  theme: Theme;
  onComplete: (progress?: { correctAnswers: number; totalQuestions: number }) => void;
  level: number;
}

const miniGames = [
  { id: 'color-matching', name: '顏色配對', component: ColorMatchingGame },
  { id: 'shape-pattern', name: '圖形規律', component: ShapePatternGame },
  { id: 'memory-cards', name: '記憶翻牌', component: MemoryCardGame },
  { id: 'number-sequence', name: '數字順序', component: NumberSequenceGame },
  { id: 'animal-sound', name: '動物聲音', component: AnimalSoundGame },
  { id: 'fruit-sorting', name: '水果分類', component: FruitSortingGame },
  { id: 'rhythm', name: '節拍遊戲', component: RhythmGame },
  { id: 'drawing', name: '塗鴉畫畫', component: DrawingGame },
  { id: 'counting', name: '數數遊戲', component: CountingGame },
  { id: 'size-comparison', name: '大小比較', component: ColorMatchingGame },
  { id: 'weather-match', name: '天氣配對', component: ShapePatternGame },
  { id: 'time-learning', name: '時間學習', component: MemoryCardGame },
  { id: 'direction-game', name: '方向遊戲', component: NumberSequenceGame },
  { id: 'emotion-match', name: '情緒配對', component: AnimalSoundGame },
  { id: 'food-category', name: '食物分類', component: FruitSortingGame },
  { id: 'vehicle-race', name: '交通工具賽跑', component: RhythmGame },
  { id: 'music-notes', name: '音符遊戲', component: RhythmGame },
  { id: 'letter-trace', name: '字母描寫', component: DrawingGame },
  { id: 'shadow-match', name: '影子配對', component: CountingGame },
  { id: 'season-sort', name: '季節分類', component: ColorMatchingGame },
  { id: 'body-parts', name: '身體部位', component: ShapePatternGame },
  { id: 'house-build', name: '蓋房子', component: MemoryCardGame },
  { id: 'garden-plant', name: '種花園', component: NumberSequenceGame },
  { id: 'cooking-game', name: '小廚師', component: AnimalSoundGame },
  { id: 'dress-up', name: '換裝遊戲', component: FruitSortingGame },
  { id: 'treasure-hunt', name: '尋寶遊戲', component: RhythmGame },
  { id: 'dance-follow', name: '跟著跳舞', component: RhythmGame },
  { id: 'story-sequence', name: '故事排序', component: DrawingGame },
  { id: 'pattern-copy', name: '圖案複製', component: CountingGame },
  { id: 'balance-scale', name: '天平遊戲', component: ColorMatchingGame },
  { id: 'clock-time', name: '時鐘遊戲', component: ShapePatternGame },
  { id: 'maze-runner', name: '迷宮探險', component: MemoryCardGame },
  { id: 'bubble-pop', name: '泡泡遊戲', component: NumberSequenceGame },
  { id: 'fishing-game', name: '釣魚遊戲', component: AnimalSoundGame },
  { id: 'space-adventure', name: '太空冒險', component: FruitSortingGame },
  { id: 'dinosaur-dig', name: '恐龍挖掘', component: RhythmGame },
  { id: 'ocean-explore', name: '海洋探索', component: RhythmGame },
  { id: 'farm-animals', name: '農場動物', component: DrawingGame },
  { id: 'birthday-party', name: '生日派對', component: CountingGame },
  { id: 'superhero-mission', name: '超級英雄任務', component: ColorMatchingGame },
  { id: 'princess-castle', name: '公主城堡', component: ShapePatternGame },
  { id: 'pirate-treasure', name: '海盜寶藏', component: MemoryCardGame },
  { id: 'robot-builder', name: '機器人製造', component: NumberSequenceGame },
  { id: 'fairy-tale', name: '童話故事', component: AnimalSoundGame },
  { id: 'magic-wand', name: '魔法棒', component: FruitSortingGame },
  { id: 'rainbow-bridge', name: '彩虹橋', component: RhythmGame },
  { id: 'cloud-jumping', name: '雲朵跳躍', component: RhythmGame },
  { id: 'star-collecting', name: '收集星星', component: DrawingGame },
  { id: 'moon-landing', name: '月球登陸', component: CountingGame }
];

// 遊戲管理系統
class MiniGameManager {
  private static instance: MiniGameManager;
  private usedGames: Set<string> = new Set();

  static getInstance(): MiniGameManager {
    if (!MiniGameManager.instance) {
      MiniGameManager.instance = new MiniGameManager();
    }
    return MiniGameManager.instance;
  }

  getRandomGame(): typeof miniGames[0] {
    const availableGames = miniGames.filter(game => !this.usedGames.has(game.id));
    
    // 如果所有遊戲都被使用過，重置
    if (availableGames.length === 0) {
      this.usedGames.clear();
      return this.getRandomGame();
    }

    // 隨機選擇一個遊戲
    const randomIndex = Math.floor(Math.random() * availableGames.length);
    const selectedGame = availableGames[randomIndex];
    
    // 標記為已使用
    this.usedGames.add(selectedGame.id);
    
    return selectedGame;
  }

  resetUsedGames() {
    this.usedGames.clear();
  }
}

export const MiniGamePractice: React.FC<MiniGamePracticeProps> = ({ 
  theme, 
  onComplete, 
  level 
}) => {
  const [selectedGame, setSelectedGame] = useState<typeof miniGames[0] | null>(null);
  const [gameCompleted, setGameCompleted] = useState(false);
  const { speak, playSound } = useAudio();

  useEffect(() => {
    // 使用遊戲管理器選擇遊戲
    const gameManager = MiniGameManager.getInstance();
    const game = gameManager.getRandomGame();
    setSelectedGame(game);
  }, []);

  const handleGameComplete = () => {
    setGameCompleted(true);
    playSound('celebration');
    speak('遊戲完成！你真厲害！');
    
    setTimeout(() => {
      onComplete({ correctAnswers: 1, totalQuestions: 1 }); // 小遊戲算作1題正確
    }, 2000);
  };

  if (!selectedGame) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-white text-xl">載入遊戲中...</div>
      </div>
    );
  }

  const GameComponent = selectedGame.component;

  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-4 mb-4">
          <Gamepad2 className="text-white" size={32} />
          <h2 className="text-2xl font-bold text-white">趣味遊戲</h2>
        </div>
        <p className="text-white/80 text-lg">{selectedGame.name}</p>
      </div>

      <div className="bg-white rounded-2xl p-6 min-h-96">
        <GameComponent 
          theme={theme} 
          onComplete={handleGameComplete}
          isCompleted={gameCompleted}
        />
      </div>

      {gameCompleted && (
        <div className="text-center mt-6">
          <div className="text-6xl mb-4 animate-bounce">🎯</div>
          <h3 className="text-2xl font-bold text-white mb-2">遊戲完成！</h3>
          <p className="text-white/80">準備前往下一個冒險...</p>
        </div>
      )}
    </div>
  );
};