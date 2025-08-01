import React, { useState, useEffect } from 'react';
import { Volume2, CheckCircle, Check } from 'lucide-react';
import { Theme, Question } from '../../types';
import { useAudio } from '../../hooks/useAudio';
import { QuestionBankManager } from '../../data/questions';

interface MathPracticeProps {
  theme: Theme;
  onComplete: (progress?: { correctAnswers: number; totalQuestions: number }) => void;
  level: number;
}

export const MathPractice: React.FC<MathPracticeProps> = ({ 
  theme, 
  onComplete, 
  level 
}) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [clickedCircles, setClickedCircles] = useState<boolean[]>([]);
  const { speak, playSound } = useAudio();

  useEffect(() => {
    const questionManager = QuestionBankManager.getInstance();
    const selectedQuestions = questionManager.getRandomQuestions('math', 4);
    setQuestions(selectedQuestions);
  }, []);

  const currentQ = questions[currentQuestion];

  // 解析數學題目獲取數字
  const parseNumbers = (question: string) => {
    const match = question.match(/(\d+)\s*\+\s*(\d+)/);
    if (match) {
      return [parseInt(match[1]), parseInt(match[2])];
    }
    return [2, 3]; // 默認值
  };

  useEffect(() => {
    if (currentQ) {
      const [a, b] = parseNumbers(currentQ.question);
      setClickedCircles(new Array(a + b).fill(false));
    }
  }, [currentQ, currentQuestion]);

  const handleQuestionAudio = () => {
    if (currentQ?.audioText) {
      speak(currentQ.audioText);
    }
  };

  const handleCircleClick = (index: number) => {
    if (!showResult) {
      const newClicked = [...clickedCircles];
      newClicked[index] = !newClicked[index];
      setClickedCircles(newClicked);
    }
  };

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    
    if (answerIndex === currentQ.correctAnswer) {
      setCorrectAnswers(correctAnswers + 1);
      playSound('correct');
      speak('答對了！數學真棒！');
    } else {
      playSound('incorrect');
      speak('再算算看喔！');
    }

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        onComplete({ correctAnswers, totalQuestions: questions.length });
      }
    }, 2000);
  };

  const handleAnswerHover = (answer: any) => {
    if (answer.audioText) {
      speak(answer.audioText);
    }
  };

  if (questions.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-white text-xl">載入中...</div>
      </div>
    );
  }

  const [a, b] = parseNumbers(currentQ.question);
  const colors = ['bg-yellow-400', 'bg-orange-400', 'bg-red-400', 'bg-purple-400', 'bg-blue-400'];

  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-4 mb-4">
          <h2 className="text-2xl font-bold text-white">數學加法</h2>
          <div className="text-white/60">第 {currentQuestion + 1} 題 / 共 {questions.length} 題</div>
        </div>
        
        <div className="flex items-center justify-center gap-4 mb-6">
          <button
            onClick={handleQuestionAudio}
            className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
          >
            <Volume2 className="text-white" size={24} />
          </button>
          <div className="text-center">
            <p className="text-4xl font-bold text-white">{currentQ.question}</p>
          </div>
        </div>
      </div>

      {/* 視覺化圓圈 */}
      <div className="flex justify-center mb-8">
        <div className="flex flex-wrap gap-2 max-w-md justify-center">
          {Array.from({ length: a + b }, (_, index) => (
            <button
              key={index}
              onClick={() => handleCircleClick(index)}
              className={`w-12 h-12 rounded-full border-2 border-white transition-all duration-200 flex items-center justify-center ${
                index < a ? colors[0] : colors[1]
              } ${clickedCircles[index] ? 'scale-110 shadow-lg' : 'hover:scale-105'}`}
            >
              {clickedCircles[index] && <Check className="text-white" size={20} />}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        {currentQ.answers.map((answer, index) => (
          <button
            key={answer.id}
            onClick={() => !showResult && handleAnswerSelect(index)}
            onMouseEnter={() => handleAnswerHover(answer)}
            disabled={showResult}
            className={`p-4 rounded-2xl border-2 transition-all duration-300 ${
              showResult
                ? index === currentQ.correctAnswer
                  ? 'bg-green-500 border-green-400 text-white'
                  : selectedAnswer === index
                  ? 'bg-red-500 border-red-400 text-white'
                  : 'bg-white/20 border-white/30 text-white/60'
                : 'bg-white/20 border-white/30 text-white hover:bg-white/30 hover:scale-105'
            }`}
          >
            <p className="font-bold text-2xl">{answer.text}</p>
            {showResult && index === currentQ.correctAnswer && (
              <CheckCircle className="mx-auto mt-2 text-white" size={24} />
            )}
          </button>
        ))}
      </div>

      <div className="text-center">
        <div className="flex justify-center gap-2 mb-4">
          {questions.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full ${
                index < currentQuestion ? 'bg-green-400' :
                index === currentQuestion ? 'bg-white' : 'bg-white/30'
              }`}
            />
          ))}
        </div>
        <p className="text-white/80">答對: {correctAnswers} / {questions.length}</p>
      </div>
    </div>
  );
};