import React, { useState, useEffect } from 'react';
import { Brain, CheckCircle } from 'lucide-react';
import { Theme } from '../../types';
import { useAudio } from '../../hooks/useAudio';

interface MemoryCardGameProps {
  theme: Theme;
  onComplete: () => void;
  isCompleted: boolean;
}

interface Card {
  id: string;
  symbol: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export const MemoryCardGame: React.FC<MemoryCardGameProps> = ({ 
  theme, 
  onComplete, 
  isCompleted 
}) => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<string[]>([]);
  const [matches, setMatches] = useState(0);
  const { speak, playSound } = useAudio();

  const symbols = ['🐶', '🐱', '🐸', '🐧', '🦋', '🌸'];

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    // 創建配對卡片
    const gameCards: Card[] = [];
    for (let i = 0; i < 6; i++) {
      gameCards.push(
        { id: `${i}-1`, symbol: symbols[i], isFlipped: false, isMatched: false },
        { id: `${i}-2`, symbol: symbols[i], isFlipped: false, isMatched: false }
      );
    }
    
    // 隨機排序
    const shuffled = gameCards.sort(() => Math.random() - 0.5);
    setCards(shuffled);
  };

  const handleCardClick = (cardId: string) => {
    if (isCompleted || flippedCards.length >= 2) return;
    
    const card = cards.find(c => c.id === cardId);
    if (!card || card.isFlipped || card.isMatched) return;

    const newFlippedCards = [...flippedCards, cardId];
    setFlippedCards(newFlippedCards);
    
    // 翻轉卡片
    setCards(cards.map(c => 
      c.id === cardId ? { ...c, isFlipped: true } : c
    ));

    speak('翻牌');

    if (newFlippedCards.length === 2) {
      const [firstId, secondId] = newFlippedCards;
      const firstCard = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);

      if (firstCard && secondCard && firstCard.symbol === secondCard.symbol) {
        // 配對成功
        setTimeout(() => {
          setCards(cards.map(c => 
            (c.id === firstId || c.id === secondId) 
              ? { ...c, isMatched: true }
              : c
          ));
          setMatches(matches + 1);
          setFlippedCards([]);
          playSound('correct');
          speak('配對成功！');
          
          if (matches + 1 === 6) {
            setTimeout(() => {
              onComplete();
            }, 1000);
          }
        }, 1000);
      } else {
        // 配對失敗
        setTimeout(() => {
          setCards(cards.map(c => 
            (c.id === firstId || c.id === secondId) 
              ? { ...c, isFlipped: false }
              : c
          ));
          setFlippedCards([]);
          playSound('incorrect');
          speak('再試試看！');
        }, 1000);
      }
    }
  };

  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 mb-6">
        <Brain size={24} />
        <h3 className="text-xl font-bold">記憶翻牌遊戲</h3>
      </div>
      
      <p className="text-gray-600 mb-6">翻開卡片找到相同的圖案配對</p>

      <div className="grid grid-cols-4 gap-3 max-w-md mx-auto mb-6">
        {cards.map((card) => (
          <button
            key={card.id}
            onClick={() => handleCardClick(card.id)}
            disabled={card.isMatched}
            className={`w-16 h-16 rounded-lg border-2 transition-all duration-300 flex items-center justify-center text-2xl ${
              card.isFlipped || card.isMatched
                ? card.isMatched
                  ? 'bg-green-100 border-green-500'
                  : 'bg-blue-100 border-blue-500'
                : 'bg-gray-200 border-gray-300 hover:bg-gray-300'
            }`}
          >
            {(card.isFlipped || card.isMatched) ? (
              <>
                {card.symbol}
                {card.isMatched && (
                  <CheckCircle className="absolute text-green-600" size={16} />
                )}
              </>
            ) : (
              '?'
            )}
          </button>
        ))}
      </div>

      <div className="text-center">
        <p className="text-gray-600">配對成功: {matches} / 6</p>
      </div>
    </div>
  );
};