import React, { useState, useEffect } from 'react';
import { Apple, CheckCircle } from 'lucide-react';
import { Theme } from '../../types';
import { useAudio } from '../../hooks/useAudio';

interface FruitSortingGameProps {
  theme: Theme;
  onComplete: () => void;
  isCompleted: boolean;
}

interface Fruit {
  id: string;
  name: string;
  color: 'red' | 'yellow' | 'green';
  image: string;
}

export const FruitSortingGame: React.FC<FruitSortingGameProps> = ({ 
  theme, 
  onComplete, 
  isCompleted 
}) => {
  const [fruits] = useState<Fruit[]>([
    { id: '1', name: '蘋果', color: 'red', image: 'https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg' },
    { id: '2', name: '香蕉', color: 'yellow', image: 'https://images.pexels.com/photos/2872755/pexels-photo-2872755.jpeg' },
    { id: '3', name: '青蘋果', color: 'green', image: 'https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg' },
    { id: '4', name: '檸檬', color: 'yellow', image: 'https://images.pexels.com/photos/1414110/pexels-photo-1414110.jpeg' },
    { id: '5', name: '草莓', color: 'red', image: 'https://images.pexels.com/photos/89778/strawberries-frisch-ripe-sweet-89778.jpeg' },
    { id: '6', name: '奇異果', color: 'green', image: 'https://images.pexels.com/photos/1414110/pexels-photo-1414110.jpeg' }
  ]);

  const [targetColor, setTargetColor] = useState<'red' | 'yellow' | 'green'>('red');
  const [sortedFruits, setSortedFruits] = useState<string[]>([]);
  const [correctCount, setCorrectCount] = useState(0);
  const { speak, playSound } = useAudio();

  useEffect(() => {
    const colors: ('red' | 'yellow' | 'green')[] = ['red', 'yellow', 'green'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setTargetColor(randomColor);
    
    const colorNames = { red: '紅色', yellow: '黃色', green: '綠色' };
    speak(`請把所有${colorNames[randomColor]}的水果放到籃子裡`);
  }, []);

  const handleFruitClick = (fruit: Fruit) => {
    if (isCompleted || sortedFruits.includes(fruit.id)) return;
    
    setSortedFruits([...sortedFruits, fruit.id]);
    
    if (fruit.color === targetColor) {
      setCorrectCount(correctCount + 1);
      playSound('correct');
      speak(`答對了！${fruit.name}是${getColorName(targetColor)}的`);
      
      // 檢查是否完成
      const targetFruits = fruits.filter(f => f.color === targetColor);
      if (correctCount + 1 === targetFruits.length) {
        setTimeout(() => {
          onComplete();
        }, 1000);
      }
    } else {
      playSound('incorrect');
      speak(`${fruit.name}不是${getColorName(targetColor)}的喔！`);
    }
  };

  const getColorName = (color: string) => {
    const colorNames = { red: '紅色', yellow: '黃色', green: '綠色' };
    return colorNames[color as keyof typeof colorNames];
  };

  const getBasketColor = () => {
    const colors = { red: 'bg-red-200', yellow: 'bg-yellow-200', green: 'bg-green-200' };
    return colors[targetColor];
  };

  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 mb-6">
        <Apple size={24} />
        <h3 className="text-xl font-bold">水果分類遊戲</h3>
      </div>
      
      <p className="text-gray-600 mb-6">
        請把所有<span className="font-bold text-lg">{getColorName(targetColor)}</span>的水果放到籃子裡
      </p>

      {/* 籃子 */}
      <div className={`w-32 h-32 mx-auto mb-6 rounded-full border-4 border-gray-400 ${getBasketColor()} flex items-center justify-center`}>
        <span className="text-4xl">🧺</span>
        <div className="absolute mt-16 text-sm font-bold">
          {correctCount} / {fruits.filter(f => f.color === targetColor).length}
        </div>
      </div>

      {/* 水果選項 */}
      <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
        {fruits.map((fruit) => {
          const isCorrect = fruit.color === targetColor;
          const isSorted = sortedFruits.includes(fruit.id);
          
          return (
            <button
              key={fruit.id}
              onClick={() => handleFruitClick(fruit)}
              disabled={isSorted}
              className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                isSorted
                  ? isCorrect
                    ? 'border-green-500 bg-green-100 opacity-50'
                    : 'border-red-500 bg-red-100 opacity-50'
                  : 'border-gray-300 hover:border-blue-500 hover:scale-105'
              }`}
            >
              <img 
                src={fruit.image} 
                alt={fruit.name}
                className="w-full h-16 object-cover rounded-lg mb-2"
              />
              <p className="font-bold text-sm">{fruit.name}</p>
              {isSorted && isCorrect && (
                <CheckCircle className="text-green-600 mx-auto mt-1" size={16} />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};