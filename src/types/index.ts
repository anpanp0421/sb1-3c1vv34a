export interface Theme {
  id: string;
  name: string;
  protagonist: string;
  story: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
  };
}

export interface Question {
  id: string;
  type: 'phonetic' | 'english' | 'math' | 'game';
  question: string;
  phoneticText?: string;
  audioText?: string;
  answers: Answer[];
  correctAnswer: number;
  difficulty: number;
}

export interface Answer {
  id: string;
  text: string;
  image?: string;
  audioText?: string;
}

export interface GameProgress {
  currentTheme: string;
  currentLevel: number;
  completedQuestions: Set<string>;
  usedGames: Set<string>;
  correctAnswers: number;
  totalQuestions: number;
}

export interface MiniGame {
  id: string;
  name: string;
  description: string;
  component: React.ComponentType<any>;
}

export interface StoryEnding {
  type: 'perfect' | 'normal';
  title: string;
  description: string;
  animation: string;
}

export interface InteractiveElement {
  id: string;
  type: 'flying' | 'clickable';
  x: number;
  y: number;
  image: string;
  points: number;
  active: boolean;
}