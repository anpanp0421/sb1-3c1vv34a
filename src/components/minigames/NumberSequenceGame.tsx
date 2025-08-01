import React, { useState, useEffect } from 'react';
import { Hash, CheckCircle } from 'lucide-react';
import { Theme } from '../../types';
import { useAudio } from '../../hooks/useAudio';

interface NumberSequenceGameProps {
  theme: Theme;
  onComplete: () => void;
  isCompleted: boolean;
}

export const NumberSequenceGame: React.FC<NumberSequenceGameProps> = ({ 
  theme, 
  onComplete, 
  isCompleted 
}) => {
  const [sequence, setSequence] = useState<number[]>([]);
  const [options, setOptions] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const { speak, playSound } = useAudio();

  useEffect(() => {
    generateSequence();
  }, []);

  const generateSequence = () => {
    // 生成簡單的數字序列 (1, 2, 3, ?, 5)
    const start = Math.floor(Math.random() * 5) + 1;
    const newSequence = [start, start + 1, start + 2, start + 4]; // 缺少 start + 3
    const correctAnswer = start + 3;
    
    // 生成選項
    const wrongOptions = [
      correctAnswer - 1,
      correctAnswer + 1,
      correctAnswer + 2
    ].filter(n => n > 0 && n !== correctAnswer);
    
    const allOptions = [correctAnswer, ...wrongOptions.slice(0, 3)].sort(() => Math.random() - 0.5);
    
    setSequence(newSequence);
    setOptions(allOptions);
  };

  const handleOptionClick = (number: number) => {
    if (isCompleted || showResult) return;
    
    setSelectedAnswer(number);
    setShowResult(true);
    
    const correctAnswer = sequence[2] + 1; // start + 3
    
    if (number === correctAnswer) {
      playSound('correct');
      speak('太棒了！你找到了正確的數字！');
      setTimeout(() => {
        onComplete();
      }, 1500);
    } else {
      playSound('incorrect');
      speak('再想想看！');
      setTimeout(() => {
        setSelectedAnswer(null);
        setShowResult(false);
      }, 1500);
    }
  };

  const correctAnswer = sequence.length > 0 ? sequence[2] + 1 : 0;

  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 mb-6">
        <Hash size={24} />
        <h3 className="text-xl font-bold">數字順序遊戲</h3>
      </div>
      
      <p className="text-gray-600 mb-6">找出缺少的數字</p>

      {/* 顯示序列 */}
      <div className="flex justify-center items-center gap-4 mb-8">
        {sequence.map((num, index) => (
          <React.Fragment key={index}>
            <div className="w-16 h-16 border-2 border-gray-300 rounded-lg bg-blue-100 flex items-center justify-center">
              <span className="text-2xl font-bold text-blue-800">{num}</span>
            </div>
            {index === 2 && (
              <>
                <div className="w-16 h-16 border-2 border-dashed border-gray-400 rounded-lg bg-gray-100 flex items-center justify-center">
                  <span className="text-2xl text-gray-400">?</span>
                </div>
                <div className="w-16 h-16 border-2 border-gray-300 rounded-lg bg-blue-100 flex items-center justify-center">
                  <span className="text-2xl font-bold text-blue-800">{sequence[3]}</span>
                </div>
              </>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* 選項 */}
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