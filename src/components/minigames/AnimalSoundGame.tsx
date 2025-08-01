import React, { useState, useEffect } from 'react';
import { Volume2, CheckCircle } from 'lucide-react';
import { Theme } from '../../types';
import { useAudio } from '../../hooks/useAudio';

interface AnimalSoundGameProps {
  theme: Theme;
  onComplete: () => void;
  isCompleted: boolean;
}

interface Animal {
  id: string;
  name: string;
  sound: string;
  image: string;
}

export const AnimalSoundGame: React.FC<AnimalSoundGameProps> = ({ 
  theme, 
  onComplete, 
  isCompleted 
}) => {
  const [animals] = useState<Animal[]>([
    { id: '1', name: '狗', sound: '汪汪', image: 'https://images.pexels.com/photos/356378/pexels-photo-356378.jpeg' },
    { id: '2', name: '貓', sound: '喵喵', image: 'https://images.pexels.com/photos/104827/cat-pet-animal-domestic-104827.jpeg' },
    { id: '3', name: '牛', sound: '哞哞', image: 'https://images.pexels.com/photos/422218/pexels-photo-422218.jpeg' },
    { id: '4', name: '羊', sound: '咩咩', image: 'https://images.pexels.com/photos/248280/pexels-photo-248280.jpeg' }
  ]);

  const [currentAnimal, setCurrentAnimal] = useState<Animal | null>(null);
  const [options, setOptions] = useState<Animal[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const { speak, playSound } = useAudio();

  useEffect(() => {
    generateQuestion();
  }, []);

  const generateQuestion = () => {
    const randomAnimal = animals[Math.floor(Math.random() * animals.length)];
    const wrongOptions = animals.filter(a => a.id !== randomAnimal.id).slice(0, 3);
    const allOptions = [randomAnimal, ...wrongOptions].sort(() => Math.random() - 0.5);
    
    setCurrentAnimal(randomAnimal);
    setOptions(allOptions);
  };

  const handleSoundPlay = () => {
    if (currentAnimal) {
      speak(`${currentAnimal.name}的叫聲是${currentAnimal.sound}`);
    }
  };

  const handleOptionClick = (animal: Animal) => {
    if (isCompleted || showResult) return;
    
    setSelectedAnswer(animal.id);
    setShowResult(true);
    
    if (animal.id === currentAnimal?.id) {
      playSound('correct');
      speak(`答對了！${animal.name}的叫聲是${animal.sound}`);
      setTimeout(() => {
        onComplete();
      }, 1500);
    } else {
      playSound('incorrect');
      speak('再聽聽看！');
      setTimeout(() => {
        setSelectedAnswer(null);
        setShowResult(false);
      }, 1500);
    }
  };

  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 mb-6">
        <Volume2 size={24} />
        <h3 className="text-xl font-bold">動物聲音遊戲</h3>
      </div>
      
      <p className="text-gray-600 mb-6">聽聽看是哪個動物的叫聲</p>

      {/* 播放聲音按鈕 */}
      <div className="mb-8">
        <button
          onClick={handleSoundPlay}
          className="p-6 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors"
        >
          <Volume2 size={32} />
        </button>
        <p className="mt-2 text-lg font-bold">
          {currentAnimal?.sound}
        </p>
      </div>

      {/* 動物選項 */}
      <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
        {options.map((animal) => {
          const isCorrect = animal.id === currentAnimal?.id;
          const isSelected = selectedAnswer === animal.id;
          
          return (
            <button
              key={animal.id}
              onClick={() => handleOptionClick(animal)}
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
              <img 
                src={animal.image} 
                alt={animal.name}
                className="w-full h-24 object-cover rounded-lg mb-2"
              />
              <p className="font-bold text-lg">{animal.name}</p>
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