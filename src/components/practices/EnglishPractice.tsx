import React, { useState, useEffect } from 'react';
import { Volume2, CheckCircle } from 'lucide-react';
import { Theme, Question } from '../../types';
import { useAudio } from '../../hooks/useAudio';
import { QuestionBankManager } from '../../data/questions';

interface EnglishPracticeProps {
  theme: Theme;
  onComplete: (progress?: { correctAnswers: number; totalQuestions: number }) => void;
  level: number;
}

export const EnglishPractice: React.FC<EnglishPracticeProps> = ({ 
  theme, 
  onComplete, 
  level 
}) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const { speak, playSound } = useAudio();

  useEffect(() => {
    const questionManager = QuestionBankManager.getInstance();
    const selectedQuestions = questionManager.getRandomQuestions('english', 4);
    setQuestions(selectedQuestions);
  }, []);

  const currentQ = questions[currentQuestion];

  const handleQuestionAudio = () => {
    if (currentQ?.audioText) {
      // 播放中文翻譯 + 英文單詞，間隔0.5秒
      const correctAnswer = currentQ.answers[currentQ.correctAnswer];
      const chineseMeaning = correctAnswer.text;
      speak(`${chineseMeaning} ${currentQ.audioText}`);
    }
  };

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    
    if (answerIndex === currentQ.correctAnswer) {
      setCorrectAnswers(correctAnswers + 1);
      playSound('correct');
      speak('Great! 答對了！');
    } else {
      playSound('incorrect');
      speak('Try again! 再試試看！');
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

  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-4 mb-4">
          <h2 className="text-2xl font-bold text-white">英文學習</h2>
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
            <p className="text-3xl font-bold text-white">{currentQ.question}</p>
            <p className="text-white/80 mt-2">點選正確的中文意思</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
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
            {answer.image && (
              <img 
                src={answer.image} 
                alt={answer.text}
                className="w-full h-24 object-cover rounded-lg mb-2"
              />
            )}
            <p className="font-bold text-lg">{answer.text}</p>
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