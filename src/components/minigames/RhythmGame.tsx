import React, { useState, useEffect } from 'react';
import { Music, CheckCircle } from 'lucide-react';
import { Theme } from '../../types';
import { useAudio } from '../../hooks/useAudio';

interface RhythmGameProps {
  theme: Theme;
  onComplete: () => void;
  isCompleted: boolean;
}

export const RhythmGame: React.FC<RhythmGameProps> = ({ 
  theme, 
  onComplete, 
  isCompleted 
}) => {
  const [pattern, setPattern] = useState<number[]>([]);
  const [userPattern, setUserPattern] = useState<number[]>([]);
  const [showingPattern, setShowingPattern] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const { speak, playSound } = useAudio();

  useEffect(() => {
    generatePattern();
  }, []);

  const generatePattern = () => {
    // 生成簡單的4步節拍模式
    const newPattern = Array.from({ length: 4 }, () => Math.floor(Math.random() * 4));
    setPattern(newPattern);
  };

  const startGame = () => {
    setGameStarted(true);
    setShowingPattern(true);
    speak('記住這個節拍模式！');
    
    // 播放模式
    pattern.forEach((beat, index) => {
      setTimeout(() => {
        playBeat(beat);
        if (index === pattern.length - 1) {
          setTimeout(() => {
            setShowingPattern(false);
            speak('現在輪到你了！');
          }, 500);
        }
      }, index * 800);
    });
  };

  const playBeat = (beatIndex: number) => {
    // 使用不同頻率的音效
    const frequencies = [262, 330, 392, 523]; // C, E, G, C5
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(frequencies[beatIndex], audioContext.currentTime);
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
  };

  const handleBeatClick = (beatIndex: number) => {
    if (isCompleted || showingPattern || !gameStarted) return;
    
    playBeat(beatIndex);
    const newUserPattern = [...userPattern, beatIndex];
    setUserPattern(newUserPattern);
    
    // 檢查當前步驟是否正確
    if (newUserPattern[currentStep] === pattern[currentStep]) {
      if (newUserPattern.length === pattern.length) {
        // 完成！
        playSound('celebration');
        speak('太棒了！你記住了整個節拍！');
        setTimeout(() => {
          onComplete();
        }, 1500);
      } else {
        setCurrentStep(currentStep + 1);
        playSound('correct');
      }
    } else {
      // 錯誤，重新開始
      playSound('incorrect');
      speak('再試一次！');
      setUserPattern([]);
      setCurrentStep(0);
    }
  };

  const colors = ['bg-red-400', 'bg-blue-400', 'bg-green-400', 'bg-yellow-400'];
  const colorNames = ['紅色', '藍色', '綠色', '黃色'];

  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 mb-6">
        <Music size={24} />
        <h3 className="text-xl font-bold">節拍遊戲</h3>
      </div>
      
      <p className="text-gray-600 mb-6">記住節拍模式，然後重複它</p>

      {!gameStarted ? (
        <button
          onClick={startGame}
          className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors mb-6"
        >
          開始遊戲
        </button>
      ) : (
        <div className="mb-6">
          <p className="text-lg font-bold mb-2">
            {showingPattern ? '記住這個模式...' : '現在輪到你了！'}
          </p>
          <p className="text-sm text-gray-600">
            進度: {userPattern.length} / {pattern.length}
          </p>
        </div>
      )}

      {/* 節拍按鈕 */}
      <div className="grid grid-cols-2 gap-4 max-w-xs mx-auto mb-6">
        {colors.map((color, index) => (
          <button
            key={index}
            onClick={() => handleBeatClick(index)}
            disabled={showingPattern || !gameStarted}
            className={`w-20 h-20 rounded-full ${color} border-4 border-gray-300 transition-all duration-200 hover:scale-105 disabled:opacity-50`}
          >
            <span className="text-white font-bold">{index + 1}</span>
          </button>
        ))}
      </div>

      {/* 顯示模式 */}
      {gameStarted && (
        <div className="flex justify-center gap-2">
          {pattern.map((beat, index) => (
            <div
              key={index}
              className={`w-8 h-8 rounded-full ${colors[beat]} border-2 ${
                index < userPattern.length
                  ? userPattern[index] === beat
                    ? 'border-green-500'
                    : 'border-red-500'
                  : 'border-gray-300'
              }`}
            >
              {index < userPattern.length && (
                <CheckCircle 
                  className={userPattern[index] === beat ? 'text-green-600' : 'text-red-600'} 
                  size={16} 
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};