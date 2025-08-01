import React, { useState, useEffect } from 'react';
import { Hash, CheckCircle } from 'lucide-react';
import { Theme } from '../../types';
import { useAudio } from '../../hooks/useAudio';

interface CountingGameProps {
  theme: Theme;
  onComplete: () => void;
  isCompleted: boolean;
}

export const CountingGame: React.FC<CountingGameProps> = ({ 
  theme, 
  onComplete, 
  isCompleted 
}) => {
  const [items, setItems] = useState<string[]>([]);
  const [options, setOptions] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const { speak, playSound } = useAudio();

  const itemEmojis = ['🍎', '🐶', '⭐', '🌸', '🚗', '🎈'];

  useEffect(() => {
    generateCountingQuestion();
  }, []);

  const generateCountingQuestion = () => {
    // 隨機選擇物品和數量 (1-10)
    const itemEmoji = itemEmojis[Math.floor(Math.random() * itemEmojis.length)];
    const correctCount = Math.floor(Math.random() * 8) + 3; // 3-10
    const newItems = Array(correctCount).fill(itemEmoji);
    
    // 生成選項
    const wrongOptions = [
      correctCount - 1,
      correctCount + 1,
      correctCount + 2
    ].filter(n => n > 0 && n !== correctCount);
    
    const allOptions = [correctCount, ...wrongOptions.slice(0, 3)].sort(() => Math.random() - 0.5);
    
    setItems(newItems);
    setOptions(allOptions);
    
    speak(`數數看有幾個物品`);
  };

  const handleOptionClick = (number: number) => {
    if (isCompleted || showResult) return;
    
    setSelectedAnswer(number);
    setShowResult(true);
    
    const correctAnswer = items.length;
    
    if (number === correctAnswer) {
      playSound('correct');
      speak(`答對了！總共有${correctAnswer}個`);
      setTimeout(() => {
        onComplete();
      }, 1500);
    } else {
      playSound('incorrect');
      speak('再數數看！');
      setTimeout(() => {
        setSelectedAnswer(null);
        setShowResult(false);
      }, 1500);
    }
  };

  const correctAnswer = items.length;

  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 mb-6">
        <Hash size={24} />
        <h3 className="text-xl font-bold">數數遊戲</h3>
      </div>
      
      <p className="text-gray-600 mb-6">數數看有幾個物品</p>

      {/* 顯示物品 */}
      <div className="flex flex-wrap justify-center gap-2 mb-8 max-w-md mx-auto">
        {items.map((item, index) => (
          <div
            key={index}
            className="text-4xl animate-bounce"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {item}
          </div>
        ))}
      </div>

      {/* 數字選項 */}
      <div className="grid grid-cols-4 gap-4 max-w-md mx-auto">
        {options.map((number) => {
          const isCorrect = number === correctAnswer;
          const isSelected = selectedAnswer === number;
          
          return (
            <button
              key={number}
              onClick={() => handleOptionClick(number)}
              disabled={showResult}
              className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                showResult
                  ? isCorrect
                    ? 'border-green-500 bg-green-100'
                    : isSelected
                    ? 'border-red-500 bg-red-100'
                    : 'border-gray-300 bg-gray-100'
                  : 'border-gray-300 hover:border-blue-500 hover:scale-105'
              }`}
            >
              <span className="text-2xl font-bold">{number}</span>
              {showResult && isCorrect && (
                <CheckCircle className="text-green-600 mx-auto mt-2" size={20} />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};