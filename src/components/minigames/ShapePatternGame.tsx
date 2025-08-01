import React, { useState, useEffect } from 'react';
import { Shapes, CheckCircle } from 'lucide-react';
import { Theme } from '../../types';
import { useAudio } from '../../hooks/useAudio';

interface ShapePatternGameProps {
  theme: Theme;
  onComplete: () => void;
  isCompleted: boolean;
}

interface Shape {
  id: string;
  type: 'circle' | 'square' | 'triangle' | 'star';
  color: string;
}

export const ShapePatternGame: React.FC<ShapePatternGameProps> = ({ 
  theme, 
  onComplete, 
  isCompleted 
}) => {
  const [pattern, setPattern] = useState<Shape[]>([]);
  const [options, setOptions] = useState<Shape[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const { speak, playSound } = useAudio();

  const shapes = ['circle', 'square', 'triangle', 'star'] as const;
  const colors = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

  useEffect(() => {
    generatePattern();
  }, []);

  const generatePattern = () => {
    // 生成一個簡單的圖形規律
    const baseShape = shapes[Math.floor(Math.random() * shapes.length)];
    const baseColor = colors[Math.floor(Math.random() * colors.length)];
    
    const newPattern: Shape[] = [
      { id: '1', type: baseShape, color: baseColor },
      { id: '2', type: shapes[(shapes.indexOf(baseShape) + 1) % shapes.length], color: baseColor },
      { id: '3', type: baseShape, color: baseColor },
      { id: '4', type: shapes[(shapes.indexOf(baseShape) + 1) % shapes.length], color: baseColor }
    ];

    const correctNext = { 
      id: '5', 
      type: baseShape, 
      color: baseColor 
    };

    // 生成選項
    const wrongOptions: Shape[] = [
      { id: 'w1', type: shapes[Math.floor(Math.random() * shapes.length)], color: colors[Math.floor(Math.random() * colors.length)] },
      { id: 'w2', type: shapes[Math.floor(Math.random() * shapes.length)], color: colors[Math.floor(Math.random() * colors.length)] },
      { id: 'w3', type: shapes[Math.floor(Math.random() * shapes.length)], color: colors[Math.floor(Math.random() * colors.length)] }
    ];

    const allOptions = [correctNext, ...wrongOptions].sort(() => Math.random() - 0.5);
    
    setPattern(newPattern);
    setOptions(allOptions);
  };

  const renderShape = (shape: Shape, size: number = 40) => {
    const commonProps = {
      width: size,
      height: size,
      fill: shape.color,
      stroke: '#333',
      strokeWidth: 2
    };

    switch (shape.type) {
      case 'circle':
        return <circle cx={size/2} cy={size/2} r={size/2 - 2} {...commonProps} />;
      case 'square':
        return <rect x={2} y={2} width={size-4} height={size-4} {...commonProps} />;
      case 'triangle':
        return <polygon points={`${size/2},2 2,${size-2} ${size-2},${size-2}`} {...commonProps} />;
      case 'star':
        const points = [];
        for (let i = 0; i < 5; i++) {
          const angle = (i * 144 - 90) * Math.PI / 180;
          const x = size/2 + (size/2 - 4) * Math.cos(angle);
          const y = size/2 + (size/2 - 4) * Math.sin(angle);
          points.push(`${x},${y}`);
        }
        return <polygon points={points.join(' ')} {...commonProps} />;
      default:
        return null;
    }
  };

  const handleOptionClick = (shape: Shape) => {
    if (isCompleted || showResult) return;
    
    setSelectedAnswer(shape.id);
    setShowResult(true);
    
    const correctAnswer = options.find(opt => opt.type === pattern[0].type && opt.color === pattern[0].color);
    
    if (shape.id === correctAnswer?.id) {
      playSound('correct');
      speak('太棒了！你找到了正確的規律！');
      setTimeout(() => {
        onComplete();
      }, 1500);
    } else {
      playSound('incorrect');
      speak('再仔細看看規律！');
      setTimeout(() => {
        setSelectedAnswer(null);
        setShowResult(false);
      }, 1500);
    }
  };

  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 mb-6">
        <Shapes size={24} />
        <h3 className="text-xl font-bold">圖形規律遊戲</h3>
      </div>
      
      <p className="text-gray-600 mb-6">觀察圖形的規律，選擇下一個應該出現的圖形</p>

      {/* 顯示規律 */}
      <div className="flex justify-center items-center gap-4 mb-8">
        {pattern.map((shape, index) => (
          <div key={shape.id} className="flex flex-col items-center">
            <svg width="60" height="60" className="border-2 border-gray-300 rounded-lg bg-white">
              {renderShape(shape, 56)}
            </svg>
            <span className="text-sm text-gray-500 mt-1">{index + 1}</span>
          </div>
        ))}
        
        <div className="text-3xl text-gray-400 mx-2">→</div>
        
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 border-2 border-dashed border-gray-400 rounded-lg bg-gray-100 flex items-center justify-center">
            <span className="text-2xl text-gray-400">?</span>
          </div>
          <span className="text-sm text-gray-500 mt-1">5</span>
        </div>
      </div>

      {/* 選項 */}
      <div className="grid grid-cols-4 gap-4 max-w-md mx-auto">
        {options.map((shape) => {
          const correctAnswer = options.find(opt => opt.type === pattern[0].type && opt.color === pattern[0].color);
          const isCorrect = shape.id === correctAnswer?.id;
          const isSelected = selectedAnswer === shape.id;
          
          return (
            <button
              key={shape.id}
              onClick={() => handleOptionClick(shape)}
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
              <svg width="50" height="50" className="mx-auto">
                {renderShape(shape, 46)}
              </svg>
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