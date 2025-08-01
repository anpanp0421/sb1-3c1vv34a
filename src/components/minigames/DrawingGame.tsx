import React, { useState, useRef, useEffect } from 'react';
import { Paintbrush, RotateCcw, CheckCircle } from 'lucide-react';
import { Theme } from '../../types';
import { useAudio } from '../../hooks/useAudio';

interface DrawingGameProps {
  theme: Theme;
  onComplete: () => void;
  isCompleted: boolean;
}

export const DrawingGame: React.FC<DrawingGameProps> = ({ 
  theme, 
  onComplete, 
  isCompleted 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentColor, setCurrentColor] = useState('#ff0000');
  const [hasDrawn, setHasDrawn] = useState(false);
  const { speak, playSound } = useAudio();

  const colors = [
    { name: '紅色', value: '#ff0000' },
    { name: '藍色', value: '#0000ff' },
    { name: '綠色', value: '#00ff00' },
    { name: '黃色', value: '#ffff00' },
    { name: '紫色', value: '#800080' },
    { name: '橙色', value: '#ffa500' }
  ];

  useEffect(() => {
    speak('在畫布上畫出你喜歡的圖案！');
  }, []);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    setHasDrawn(true);
    draw(e);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.strokeStyle = currentColor;
    
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.beginPath();
      }
    }
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        setHasDrawn(false);
      }
    }
  };

  const finishDrawing = () => {
    if (hasDrawn) {
      playSound('celebration');
      speak('你的畫真漂亮！');
      setTimeout(() => {
        onComplete();
      }, 1500);
    } else {
      speak('先畫點什麼吧！');
    }
  };

  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 mb-6">
        <Paintbrush size={24} />
        <h3 className="text-xl font-bold">塗鴉畫畫</h3>
      </div>
      
      <p className="text-gray-600 mb-4">選擇顏色，在畫布上畫出你喜歡的圖案</p>

      {/* 顏色選擇 */}
      <div className="flex justify-center gap-2 mb-4">
        {colors.map((color) => (
          <button
            key={color.value}
            onClick={() => {
              setCurrentColor(color.value);
              speak(color.name);
            }}
            className={`w-8 h-8 rounded-full border-2 ${
              currentColor === color.value ? 'border-black scale-110' : 'border-gray-300'
            }`}
            style={{ backgroundColor: color.value }}
          />
        ))}
      </div>

      {/* 畫布 */}
      <div className="mb-4">
        <canvas
          ref={canvasRef}
          width={300}
          height={200}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          className="border-2 border-gray-300 rounded-lg cursor-crosshair bg-white"
        />
      </div>

      {/* 控制按鈕 */}
      <div className="flex justify-center gap-4">
        <button
          onClick={clearCanvas}
          className="flex items-center gap-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
        >
          <RotateCcw size={16} />
          清除
        </button>
        
        <button
          onClick={finishDrawing}
          disabled={!hasDrawn}
          className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50"
        >
          <CheckCircle size={16} />
          完成
        </button>
      </div>
    </div>
  );
};