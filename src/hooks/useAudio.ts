import { useCallback, useRef } from 'react';

export const useAudio = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const speak = useCallback((text: string, delay: number = 0) => {
    setTimeout(() => {
      if ('speechSynthesis' in window) {
        // 停止當前播放
        speechSynthesis.cancel();
        
        // 處理中英文混合語音，間隔0.5秒
        const parts = text.split(' ');
        let currentDelay = 0;
        
        parts.forEach((part, index) => {
          setTimeout(() => {
            const utterance = new SpeechSynthesisUtterance(part);
            
            // 判斷是中文還是英文
            const isChinese = /[\u4e00-\u9fff]/.test(part);
            utterance.lang = isChinese ? 'zh-TW' : 'en-US';
            utterance.rate = isChinese ? 0.8 : 0.9;
            utterance.pitch = isChinese ? 1.2 : 1.0;
            
            speechSynthesis.speak(utterance);
          }, currentDelay);
          
          // 如果不是最後一個部分，增加0.5秒間隔
          if (index < parts.length - 1) {
            currentDelay += 500;
          }
        });
      }
    }, delay);
  }, []);

  const playSound = useCallback((soundType: 'correct' | 'incorrect' | 'celebration') => {
    // 使用 Web Audio API 生成簡單音效
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    if (soundType === 'correct') {
      // 正確答案音效
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.setValueAtTime(523, audioContext.currentTime); // C5
      oscillator.frequency.setValueAtTime(659, audioContext.currentTime + 0.1); // E5
      oscillator.frequency.setValueAtTime(784, audioContext.currentTime + 0.2); // G5
      
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.3);
    } else if (soundType === 'incorrect') {
      // 錯誤答案音效
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
      oscillator.frequency.setValueAtTime(150, audioContext.currentTime + 0.2);
      
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.4);
    } else if (soundType === 'celebration') {
      // 慶祝音效
      for (let i = 0; i < 5; i++) {
        setTimeout(() => {
          const oscillator = audioContext.createOscillator();
          const gainNode = audioContext.createGain();
          
          oscillator.connect(gainNode);
          gainNode.connect(audioContext.destination);
          
          oscillator.frequency.setValueAtTime(523 + Math.random() * 400, audioContext.currentTime);
          
          gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
          
          oscillator.start(audioContext.currentTime);
          oscillator.stop(audioContext.currentTime + 0.2);
        }, i * 100);
      }
    }
  }, []);

  return { speak, playSound };
};