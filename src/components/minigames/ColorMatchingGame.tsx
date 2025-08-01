import React, { useState, useEffect } from 'react';
import { Palette, CheckCircle } from 'lucide-react';
import { Theme } from '../../types';
import { useAudio } from '../../hooks/useAudio';

interface ColorMatchingGameProps {
  theme: Theme;
  onComplete: () => void;
  isCompleted: boolean;
}

interface ColorPair {
  id: string;
  name: string;
  color: string;
  audioText: string;
}

export const ColorMatchingGame: React.FC<ColorMatchingGameProps> = ({ 
  theme, 
  onComplete, 
  isCompleted 
}) => {
  const [colorPairs] = useState<ColorPair[]>([
    { id: '1', name: '紅色', color: '#ef4444', audioText: '紅色' },
    { id: '2', name: '藍色', color: '#3b82f6', audioText: '藍色' },
    { id: '3', name: '綠色', color: '#10b981', audioText: '綠色' },
    { id: '4', name: '黃色', color: '#f59e0b', audioText: '黃色' },
    { id: '5', name: '紫色', color: '#8b5cf6', audioText: '紫色' },
    { id: '6', name: '橙色', color: '#f97316', audioText: '橙色' }
  ]);

  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedNames, setSelectedNames] = useState<string[]>([]);
  const [matches, setMatches] = useState<string[]>([]);
  const [shuffledNames, setShuffledNames] = useState<ColorPair[]>([]);
  const { speak, playSound } = useAudio();

  useEffect(() => {
    // 隨機排序顏色名稱
    const shuffled = [...colorPairs].sort(() => Math.random() - 0.5);
    setShuffledNames(shuffled);
  }, []);

  const handleColorClick = (colorId: string) => {
    if (isCompleted || matches.includes(colorId)) return;
    
    const color = colorPairs.find(c => c.id === colorId);
    if (color) {
      speak(color.audioText);
      setSelectedColors([colorId]);
      
      // 檢查是否有選中的名稱
      if (selectedNames.length > 0) {
        checkMatch(colorId, selectedNames[0]);
      }
    }
  };

  const handleNameClick = (colorId: string) => {
    if (isCompleted || matches.includes(colorId)) return;
    
    const color = colorPairs.find(c => c.id === colorId);
    if (color) {
      speak(color.audioText);
      setSelectedNames([colorId]);
      
      // 檢查是否有選中的顏色
      if (selectedColors.length > 0) {
        checkMatch(selectedColors[0], colorId);
      }
    }
  };

  const checkMatch = (colorId: string, nameId: string) => {
    if (colorId === nameId) {
      setMatches([...matches, colorId]);
      setSelectedColors([]);
      setSelectedNames([]);
      playSound('correct');
      speak('配對成功！');
      
      if (matches.length + 1 === colorPairs.length) {
        setTimeout(() => {
          onComplete();
        }, 1000);
      }
    } else {
      playSound('incorrect');
      speak('再試試看！');
      setTimeout(() => {
        setSelectedColors([]);
        setSelectedNames([]);
      }, 1000);
    }
  };

  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 mb-6">
        <Palette size={24} />
        <h3 className="text-xl font-bold">顏色配對遊戲</h3>
      </div>
      
      <p className="text-gray-600 mb-6">點選顏色和對應的名稱進行配對</p>

      <div className="grid grid-cols-2 gap-8">
        {/* 顏色區域 */}
        <div>
          <h4 className="text-lg font-bold mb-4">顏色</h4>
          <div className="grid grid-cols-2 gap-3">
            {colorPairs.map((color) => (
              <button
                key={`color-${color.id}`}
                onClick={() => handleColorClick(color.id)}
                disabled={matches.includes(color.id)}
                className={`w-16 h-16 rounded-full border-4 transition-all duration-200 ${
                  matches.includes(color.id)
                    ? 'border-green-500 opacity-50'
                    : selectedColors.includes(color.id)
                    ? 'border-blue-500 scale-110'
                    : 'border-gray-300 hover:scale-105'
                }`}
                style={{ backgroundColor: color.color }}
              >
                {matches.includes(color.id) && (
                  <CheckCircle className="text-white mx-auto" size={20} />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* 名稱區域 */}
        <div>
          <h4 className="text-lg font-bold mb-4">名稱</h4>
          <div className="grid grid-cols-2 gap-3">
            {shuffledNames.map((color) => (
              <button
                key={`name-${color.id}`}
                onClick={() => handleNameClick(color.id)}
                disabled={matches.includes(color.id)}
                className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                  matches.includes(color.id)
                    ? 'border-green-500 bg-green-100 opacity-50'
                    : selectedNames.includes(color.id)
                    ? 'border-blue-500 bg-blue-100 scale-105'
                    : 'border-gray-300 hover:bg-gray-100 hover:scale-105'
                }`}
              >
                <span className="font-bold">{color.name}</span>
                {matches.includes(color.id) && (
                  <CheckCircle className="text-green-600 mx-auto mt-1" size={16} />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6">
        <p className="text-gray-600">配對成功: {matches.length} / {colorPairs.length}</p>
      </div>
    </div>
  );
};