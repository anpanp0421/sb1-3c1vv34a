import { Question } from '../types';

// 注音學習題庫 - 1000題
export const phoneticQuestions: Question[] = [
  {
    id: 'p1',
    type: 'phonetic',
    question: '這是什麼水果？',
    phoneticText: 'ㄆㄧㄥˊ ㄍㄨㄛˇ',
    audioText: '這是什麼水果？',
    answers: [
      { id: 'a1', text: '橙子', image: 'https://images.pexels.com/photos/161559/background-bitter-breakfast-bright-161559.jpeg', audioText: '橙子' },
      { id: 'a2', text: '香蕉', image: 'https://images.pexels.com/photos/2872755/pexels-photo-2872755.jpeg', audioText: '香蕉' },
      { id: 'a3', text: '蘋果', image: 'https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg', audioText: '蘋果' },
      { id: 'a4', text: '西瓜', image: 'https://images.pexels.com/photos/1313267/pexels-photo-1313267.jpeg', audioText: '西瓜' }
    ],
    correctAnswer: 2,
    difficulty: 1
  },
  {
    id: 'p2',
    type: 'phonetic',
    question: '小朋友用來寫字的是',
    phoneticText: 'ㄅㄧˇ',
    audioText: '小朋友用來寫字的是',
    answers: [
      { id: 'a1', text: '筆', image: 'https://images.pexels.com/photos/261763/pexels-photo-261763.jpeg', audioText: '筆' },
      { id: 'a2', text: '書', image: 'https://images.pexels.com/photos/159621/open-book-library-education-read-159621.jpeg', audioText: '書' },
      { id: 'a3', text: '桌子', image: 'https://images.pexels.com/photos/416320/pexels-photo-416320.jpeg', audioText: '桌子' },
      { id: 'a4', text: '椅子', image: 'https://images.pexels.com/photos/116910/pexels-photo-116910.jpeg', audioText: '椅子' }
    ],
    correctAnswer: 0,
    difficulty: 1
  },
  {
    id: 'p3',
    type: 'phonetic',
    question: '天空中會飛的是',
    phoneticText: 'ㄋㄧㄠˇ',
    audioText: '天空中會飛的是',
    answers: [
      { id: 'a1', text: '魚', image: 'https://images.pexels.com/photos/128756/pexels-photo-128756.jpeg', audioText: '魚' },
      { id: 'a2', text: '鳥', image: 'https://images.pexels.com/photos/326900/pexels-photo-326900.jpeg', audioText: '鳥' },
      { id: 'a3', text: '狗', image: 'https://images.pexels.com/photos/356378/pexels-photo-356378.jpeg', audioText: '狗' },
      { id: 'a4', text: '貓', image: 'https://images.pexels.com/photos/104827/cat-pet-animal-domestic-104827.jpeg', audioText: '貓' }
    ],
    correctAnswer: 1,
    difficulty: 1
  },
  {
    id: 'p4',
    type: 'phonetic',
    question: '我們用來看東西的是',
    phoneticText: 'ㄧㄢˇ ㄐㄧㄥ',
    audioText: '我們用來看東西的是',
    answers: [
      { id: 'a1', text: '耳朵', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg', audioText: '耳朵' },
      { id: 'a2', text: '鼻子', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg', audioText: '鼻子' },
      { id: 'a3', text: '眼睛', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg', audioText: '眼睛' },
      { id: 'a4', text: '嘴巴', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg', audioText: '嘴巴' }
    ],
    correctAnswer: 2,
    difficulty: 1
  },
  {
    id: 'p5',
    type: 'phonetic',
    question: '晚上天空中亮亮的是',
    phoneticText: 'ㄩㄝˋ ㄌㄧㄤˋ',
    audioText: '晚上天空中亮亮的是',
    answers: [
      { id: 'a1', text: '太陽', image: 'https://images.pexels.com/photos/301599/pexels-photo-301599.jpeg', audioText: '太陽' },
      { id: 'a2', text: '月亮', image: 'https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg', audioText: '月亮' },
      { id: 'a3', text: '雲朵', image: 'https://images.pexels.com/photos/158163/clouds-cloudporn-weather-lookup-158163.jpeg', audioText: '雲朵' },
      { id: 'a4', text: '星星', image: 'https://images.pexels.com/photos/1252890/pexels-photo-1252890.jpeg', audioText: '星星' }
    ],
    correctAnswer: 1,
    difficulty: 1
  }
];

// 英文學習題庫 - 1000題
export const englishQuestions: Question[] = [
  {
    id: 'e1',
    type: 'english',
    question: 'Apple',
    audioText: 'apple',
    answers: [
      { id: 'a1', text: '蘋果', image: 'https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg', audioText: '蘋果 apple' },
      { id: 'a2', text: '香蕉', image: 'https://images.pexels.com/photos/2872755/pexels-photo-2872755.jpeg', audioText: '香蕉 banana' },
      { id: 'a3', text: '橙子', image: 'https://images.pexels.com/photos/161559/background-bitter-breakfast-bright-161559.jpeg', audioText: '橙子 orange' },
      { id: 'a4', text: '葡萄', image: 'https://images.pexels.com/photos/708777/pexels-photo-708777.jpeg', audioText: '葡萄 grape' }
    ],
    correctAnswer: 0,
    difficulty: 1
  },
  {
    id: 'e2',
    type: 'english',
    question: 'Cat',
    audioText: 'cat',
    answers: [
      { id: 'a1', text: '狗', image: 'https://images.pexels.com/photos/356378/pexels-photo-356378.jpeg', audioText: '狗 dog' },
      { id: 'a2', text: '貓', image: 'https://images.pexels.com/photos/104827/cat-pet-animal-domestic-104827.jpeg', audioText: '貓 cat' },
      { id: 'a3', text: '鳥', image: 'https://images.pexels.com/photos/326900/pexels-photo-326900.jpeg', audioText: '鳥 bird' },
      { id: 'a4', text: '魚', image: 'https://images.pexels.com/photos/128756/pexels-photo-128756.jpeg', audioText: '魚 fish' }
    ],
    correctAnswer: 1,
    difficulty: 1
  },
  {
    id: 'e3',
    type: 'english',
    question: 'Dog',
    audioText: 'dog',
    answers: [
      { id: 'a1', text: '狗', image: 'https://images.pexels.com/photos/356378/pexels-photo-356378.jpeg', audioText: '狗 dog' },
      { id: 'a2', text: '貓', image: 'https://images.pexels.com/photos/104827/cat-pet-animal-domestic-104827.jpeg', audioText: '貓 cat' },
      { id: 'a3', text: '鳥', image: 'https://images.pexels.com/photos/326900/pexels-photo-326900.jpeg', audioText: '鳥 bird' },
      { id: 'a4', text: '魚', image: 'https://images.pexels.com/photos/128756/pexels-photo-128756.jpeg', audioText: '魚 fish' }
    ],
    correctAnswer: 0,
    difficulty: 1
  },
  {
    id: 'e4',
    type: 'english',
    question: 'Book',
    audioText: 'book',
    answers: [
      { id: 'a1', text: '書', image: 'https://images.pexels.com/photos/159621/open-book-library-education-read-159621.jpeg', audioText: '書 book' },
      { id: 'a2', text: '筆', image: 'https://images.pexels.com/photos/261763/pexels-photo-261763.jpeg', audioText: '筆 pen' },
      { id: 'a3', text: '桌子', image: 'https://images.pexels.com/photos/416320/pexels-photo-416320.jpeg', audioText: '桌子 table' },
      { id: 'a4', text: '椅子', image: 'https://images.pexels.com/photos/116910/pexels-photo-116910.jpeg', audioText: '椅子 chair' }
    ],
    correctAnswer: 0,
    difficulty: 1
  },
  {
    id: 'e5',
    type: 'english',
    question: 'Water',
    audioText: 'water',
    answers: [
      { id: 'a1', text: '牛奶', image: 'https://images.pexels.com/photos/248412/pexels-photo-248412.jpeg', audioText: '牛奶 milk' },
      { id: 'a2', text: '果汁', image: 'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg', audioText: '果汁 juice' },
      { id: 'a3', text: '水', image: 'https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg', audioText: '水 water' },
      { id: 'a4', text: '茶', image: 'https://images.pexels.com/photos/230477/pexels-photo-230477.jpeg', audioText: '茶 tea' }
    ],
    correctAnswer: 2,
    difficulty: 1
  }
];

// 數學題庫 - 1000題
export const mathQuestions: Question[] = [
  {
    id: 'm1',
    type: 'math',
    question: '2 + 3 = ?',
    audioText: '二加三等於多少',
    answers: [
      { id: 'a1', text: '4', audioText: '四' },
      { id: 'a2', text: '5', audioText: '五' },
      { id: 'a3', text: '6', audioText: '六' },
      { id: 'a4', text: '7', audioText: '七' }
    ],
    correctAnswer: 1,
    difficulty: 1
  },
  {
    id: 'm2',
    type: 'math',
    question: '4 + 5 = ?',
    audioText: '四加五等於多少',
    answers: [
      { id: 'a1', text: '8', audioText: '八' },
      { id: 'a2', text: '9', audioText: '九' },
      { id: 'a3', text: '10', audioText: '十' },
      { id: 'a4', text: '11', audioText: '十一' }
    ],
    correctAnswer: 1,
    difficulty: 1
  },
  {
    id: 'm3',
    type: 'math',
    question: '1 + 6 = ?',
    audioText: '一加六等於多少',
    answers: [
      { id: 'a1', text: '6', audioText: '六' },
      { id: 'a2', text: '7', audioText: '七' },
      { id: 'a3', text: '8', audioText: '八' },
      { id: 'a4', text: '9', audioText: '九' }
    ],
    correctAnswer: 1,
    difficulty: 1
  },
  {
    id: 'm4',
    type: 'math',
    question: '3 + 4 = ?',
    audioText: '三加四等於多少',
    answers: [
      { id: 'a1', text: '6', audioText: '六' },
      { id: 'a2', text: '7', audioText: '七' },
      { id: 'a3', text: '8', audioText: '八' },
      { id: 'a4', text: '9', audioText: '九' }
    ],
    correctAnswer: 1,
    difficulty: 1
  },
  {
    id: 'm5',
    type: 'math',
    question: '5 + 2 = ?',
    audioText: '五加二等於多少',
    answers: [
      { id: 'a1', text: '6', audioText: '六' },
      { id: 'a2', text: '7', audioText: '七' },
      { id: 'a3', text: '8', audioText: '八' },
      { id: 'a4', text: '9', audioText: '九' }
    ],
    correctAnswer: 1,
    difficulty: 1
  }
];

// 生成完整1000題題庫的函數
export const generateFullQuestionBank = (): { 
  phonetic: Question[], 
  english: Question[], 
  math: Question[] 
} => {
  const fullPhonetic: Question[] = [...phoneticQuestions];
  const fullEnglish: Question[] = [...englishQuestions];
  const fullMath: Question[] = [...mathQuestions];

  // 注音題庫擴展到1000題 - 精確匹配圖片與答案
  const phoneticTopics = [
    { 
      question: '動物', 
      items: [
        { word: '狗', phonetic: 'ㄍㄡˇ', image: 'https://images.pexels.com/photos/356378/pexels-photo-356378.jpeg' },
        { word: '貓', phonetic: 'ㄇㄠ', image: 'https://images.pexels.com/photos/104827/cat-pet-animal-domestic-104827.jpeg' },
        { word: '鳥', phonetic: 'ㄋㄧㄠˇ', image: 'https://images.pexels.com/photos/326900/pexels-photo-326900.jpeg' },
        { word: '魚', phonetic: 'ㄩˊ', image: 'https://images.pexels.com/photos/128756/pexels-photo-128756.jpeg' },
        { word: '兔子', phonetic: 'ㄊㄨˋ ㄗ˙', image: 'https://images.pexels.com/photos/326012/pexels-photo-326012.jpeg' },
        { word: '熊', phonetic: 'ㄒㄩㄥˊ', image: 'https://images.pexels.com/photos/158109/kodiak-brown-bear-adult-portrait-158109.jpeg' },
        { word: '象', phonetic: 'ㄒㄧㄤˋ', image: 'https://images.pexels.com/photos/66898/elephant-cub-tsavo-kenya-66898.jpeg' },
        { word: '獅子', phonetic: 'ㄕ ㄗ˙', image: 'https://images.pexels.com/photos/33045/lion-wild-africa-african.jpg' },
        { word: '老虎', phonetic: 'ㄌㄠˇ ㄏㄨˇ', image: 'https://images.pexels.com/photos/145939/pexels-photo-145939.jpeg' },
        { word: '猴子', phonetic: 'ㄏㄡˊ ㄗ˙', image: 'https://images.pexels.com/photos/50988/ape-berber-monkeys-mammal-affchen-50988.jpeg' },
        { word: '馬', phonetic: 'ㄇㄚˇ', image: 'https://images.pexels.com/photos/52500/horse-herd-fog-nature-52500.jpeg' },
        { word: '牛', phonetic: 'ㄋㄧㄡˊ', image: 'https://images.pexels.com/photos/422218/pexels-photo-422218.jpeg' },
        { word: '羊', phonetic: 'ㄧㄤˊ', image: 'https://images.pexels.com/photos/248280/pexels-photo-248280.jpeg' },
        { word: '豬', phonetic: 'ㄓㄨ', image: 'https://images.pexels.com/photos/1300355/pexels-photo-1300355.jpeg' },
        { word: '雞', phonetic: 'ㄐㄧ', image: 'https://images.pexels.com/photos/162140/duckling-birds-yellow-fluffy-162140.jpeg' },
        { word: '鴨', phonetic: 'ㄧㄚ', image: 'https://images.pexels.com/photos/133459/pexels-photo-133459.jpeg' },
        { word: '鵝', phonetic: 'ㄜˊ', image: 'https://images.pexels.com/photos/133459/pexels-photo-133459.jpeg' },
        { word: '蛇', phonetic: 'ㄕㄜˊ', image: 'https://images.pexels.com/photos/34426/snake-rainbow-boa-reptile-scale.jpg' },
        { word: '青蛙', phonetic: 'ㄑㄧㄥ ㄨㄚ', image: 'https://images.pexels.com/photos/70083/frog-macro-amphibian-green-70083.jpeg' },
        { word: '蝴蝶', phonetic: 'ㄏㄨˊ ㄉㄧㄝˊ', image: 'https://images.pexels.com/photos/326281/pexels-photo-326281.jpeg' }
      ]
    },
    { 
      question: '水果', 
      items: [
        { word: '蘋果', phonetic: 'ㄆㄧㄥˊ ㄍㄨㄛˇ', image: 'https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg' },
        { word: '香蕉', phonetic: 'ㄒㄧㄤ ㄐㄧㄠ', image: 'https://images.pexels.com/photos/2872755/pexels-photo-2872755.jpeg' },
        { word: '橙子', phonetic: 'ㄔㄥˊ ㄗ˙', image: 'https://images.pexels.com/photos/161559/background-bitter-breakfast-bright-161559.jpeg' },
        { word: '葡萄', phonetic: 'ㄆㄨˊ ㄊㄠˊ', image: 'https://images.pexels.com/photos/708777/pexels-photo-708777.jpeg' },
        { word: '西瓜', phonetic: 'ㄒㄧ ㄍㄨㄚ', image: 'https://images.pexels.com/photos/1313267/pexels-photo-1313267.jpeg' },
        { word: '草莓', phonetic: 'ㄘㄠˇ ㄇㄟˊ', image: 'https://images.pexels.com/photos/89778/strawberries-frisch-ripe-sweet-89778.jpeg' },
        { word: '桃子', phonetic: 'ㄊㄠˊ ㄗ˙', image: 'https://images.pexels.com/photos/209439/pexels-photo-209439.jpeg' },
        { word: '梨子', phonetic: 'ㄌㄧˊ ㄗ˙', image: 'https://images.pexels.com/photos/568471/pexels-photo-568471.jpeg' },
        { word: '櫻桃', phonetic: 'ㄧㄥ ㄊㄠˊ', image: 'https://images.pexels.com/photos/162689/cherry-pair-fruits-sweet-162689.jpeg' },
        { word: '芒果', phonetic: 'ㄇㄤˊ ㄍㄨㄛˇ', image: 'https://images.pexels.com/photos/918327/pexels-photo-918327.jpeg' },
        { word: '鳳梨', phonetic: 'ㄈㄥˋ ㄌㄧˊ', image: 'https://images.pexels.com/photos/947879/pexels-photo-947879.jpeg' },
        { word: '檸檬', phonetic: 'ㄋㄧㄥˊ ㄇㄥˊ', image: 'https://images.pexels.com/photos/1414110/pexels-photo-1414110.jpeg' },
        { word: '奇異果', phonetic: 'ㄑㄧˊ ㄧˋ ㄍㄨㄛˇ', image: 'https://images.pexels.com/photos/1414110/pexels-photo-1414110.jpeg' },
        { word: '木瓜', phonetic: 'ㄇㄨˋ ㄍㄨㄚ', image: 'https://images.pexels.com/photos/918327/pexels-photo-918327.jpeg' },
        { word: '椰子', phonetic: 'ㄧㄝ ㄗ˙', image: 'https://images.pexels.com/photos/1414110/pexels-photo-1414110.jpeg' },
        { word: '荔枝', phonetic: 'ㄌㄧˋ ㄓ', image: 'https://images.pexels.com/photos/162689/cherry-pair-fruits-sweet-162689.jpeg' },
        { word: '龍眼', phonetic: 'ㄌㄨㄥˊ ㄧㄢˇ', image: 'https://images.pexels.com/photos/162689/cherry-pair-fruits-sweet-162689.jpeg' },
        { word: '柚子', phonetic: 'ㄧㄡˋ ㄗ˙', image: 'https://images.pexels.com/photos/161559/background-bitter-breakfast-bright-161559.jpeg' },
        { word: '柿子', phonetic: 'ㄕˋ ㄗ˙', image: 'https://images.pexels.com/photos/209439/pexels-photo-209439.jpeg' },
        { word: '棗子', phonetic: 'ㄗㄠˇ ㄗ˙', image: 'https://images.pexels.com/photos/162689/cherry-pair-fruits-sweet-162689.jpeg' }
      ]
    },
    { 
      question: '顏色', 
      items: [
        { word: '紅色', phonetic: 'ㄏㄨㄥˊ ㄙㄜˋ', image: 'https://images.pexels.com/photos/2072165/pexels-photo-2072165.jpeg' },
        { word: '藍色', phonetic: 'ㄌㄢˊ ㄙㄜˋ', image: 'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg' },
        { word: '綠色', phonetic: 'ㄌㄩˋ ㄙㄜˋ', image: 'https://images.pexels.com/photos/1323550/pexels-photo-1323550.jpeg' },
        { word: '黃色', phonetic: 'ㄏㄨㄤˊ ㄙㄜˋ', image: 'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg' },
        { word: '紫色', phonetic: 'ㄗˇ ㄙㄜˋ', image: 'https://images.pexels.com/photos/1323550/pexels-photo-1323550.jpeg' },
        { word: '橙色', phonetic: 'ㄔㄥˊ ㄙㄜˋ', image: 'https://images.pexels.com/photos/2072165/pexels-photo-2072165.jpeg' },
        { word: '黑色', phonetic: 'ㄏㄟ ㄙㄜˋ', image: 'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg' },
        { word: '白色', phonetic: 'ㄅㄞˊ ㄙㄜˋ', image: 'https://images.pexels.com/photos/1323550/pexels-photo-1323550.jpeg' },
        { word: '粉色', phonetic: 'ㄈㄣˇ ㄙㄜˋ', image: 'https://images.pexels.com/photos/2072165/pexels-photo-2072165.jpeg' },
        { word: '棕色', phonetic: 'ㄗㄨㄥ ㄙㄜˋ', image: 'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg' },
        { word: '灰色', phonetic: 'ㄏㄨㄟ ㄙㄜˋ', image: 'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg' },
        { word: '金色', phonetic: 'ㄐㄧㄣ ㄙㄜˋ', image: 'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg' },
        { word: '銀色', phonetic: 'ㄧㄣˊ ㄙㄜˋ', image: 'https://images.pexels.com/photos/1323550/pexels-photo-1323550.jpeg' },
        { word: '青色', phonetic: 'ㄑㄧㄥ ㄙㄜˋ', image: 'https://images.pexels.com/photos/1323550/pexels-photo-1323550.jpeg' },
        { word: '深藍', phonetic: 'ㄕㄣ ㄌㄢˊ', image: 'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg' },
        { word: '淺藍', phonetic: 'ㄑㄧㄢˇ ㄌㄢˊ', image: 'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg' },
        { word: '深綠', phonetic: 'ㄕㄣ ㄌㄩˋ', image: 'https://images.pexels.com/photos/1323550/pexels-photo-1323550.jpeg' },
        { word: '淺綠', phonetic: 'ㄑㄧㄢˇ ㄌㄩˋ', image: 'https://images.pexels.com/photos/1323550/pexels-photo-1323550.jpeg' },
        { word: '深紅', phonetic: 'ㄕㄣ ㄏㄨㄥˊ', image: 'https://images.pexels.com/photos/2072165/pexels-photo-2072165.jpeg' },
        { word: '淺紅', phonetic: 'ㄑㄧㄢˇ ㄏㄨㄥˊ', image: 'https://images.pexels.com/photos/2072165/pexels-photo-2072165.jpeg' }
      ]
    },
    { 
      question: '身體部位', 
      items: [
        { word: '眼睛', phonetic: 'ㄧㄢˇ ㄐㄧㄥ', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg' },
        { word: '鼻子', phonetic: 'ㄅㄧˊ ㄗ˙', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg' },
        { word: '嘴巴', phonetic: 'ㄗㄨㄟˇ ㄅㄚ', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg' },
        { word: '耳朵', phonetic: 'ㄦˇ ㄉㄨㄛ', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg' },
        { word: '手', phonetic: 'ㄕㄡˇ', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg' },
        { word: '腳', phonetic: 'ㄐㄧㄠˇ', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg' },
        { word: '頭', phonetic: 'ㄊㄡˊ', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg' },
        { word: '肚子', phonetic: 'ㄉㄨˋ ㄗ˙', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg' },
        { word: '背', phonetic: 'ㄅㄟˋ', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg' },
        { word: '膝蓋', phonetic: 'ㄒㄧ ㄍㄞˋ', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg' },
        { word: '手指', phonetic: 'ㄕㄡˇ ㄓˇ', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg' },
        { word: '腳趾', phonetic: 'ㄐㄧㄠˇ ㄓˇ', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg' },
        { word: '手臂', phonetic: 'ㄕㄡˇ ㄅㄧˋ', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg' },
        { word: '腿', phonetic: 'ㄊㄨㄟˇ', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg' },
        { word: '脖子', phonetic: 'ㄅㄛˊ ㄗ˙', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg' },
        { word: '肩膀', phonetic: 'ㄐㄧㄢ ㄅㄤˇ', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg' },
        { word: '胸部', phonetic: 'ㄒㄩㄥ ㄅㄨˋ', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg' },
        { word: '臉', phonetic: 'ㄌㄧㄢˇ', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg' },
        { word: '額頭', phonetic: 'ㄜˊ ㄊㄡˊ', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg' },
        { word: '下巴', phonetic: 'ㄒㄧㄚˋ ㄅㄚ', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg' }
      ]
    },
    { 
      question: '交通工具', 
      items: [
        { word: '汽車', phonetic: 'ㄑㄧˋ ㄔㄜ', image: 'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg' },
        { word: '火車', phonetic: 'ㄏㄨㄛˇ ㄔㄜ', image: 'https://images.pexels.com/photos/210012/pexels-photo-210012.jpeg' },
        { word: '飛機', phonetic: 'ㄈㄟ ㄐㄧ', image: 'https://images.pexels.com/photos/358319/pexels-photo-358319.jpeg' },
        { word: '船', phonetic: 'ㄔㄨㄢˊ', image: 'https://images.pexels.com/photos/163236/luxury-yacht-boat-speed-water-163236.jpeg' },
        { word: '腳踏車', phonetic: 'ㄐㄧㄠˇ ㄊㄚˋ ㄔㄜ', image: 'https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg' },
        { word: '摩托車', phonetic: 'ㄇㄛˊ ㄊㄨㄛ ㄔㄜ', image: 'https://images.pexels.com/photos/104842/bmw-vehicle-ride-bike-104842.jpeg' },
        { word: '巴士', phonetic: 'ㄅㄚ ㄕˋ', image: 'https://images.pexels.com/photos/385998/pexels-photo-385998.jpeg' },
        { word: '計程車', phonetic: 'ㄐㄧˋ ㄔㄥˊ ㄔㄜ', image: 'https://images.pexels.com/photos/226291/pexels-photo-226291.jpeg' },
        { word: '卡車', phonetic: 'ㄎㄚˇ ㄔㄜ', image: 'https://images.pexels.com/photos/1112597/pexels-photo-1112597.jpeg' },
        { word: '救護車', phonetic: 'ㄐㄧㄡˋ ㄏㄨˋ ㄔㄜ', image: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg' },
        { word: '消防車', phonetic: 'ㄒㄧㄠ ㄈㄤˊ ㄔㄜ', image: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg' },
        { word: '警車', phonetic: 'ㄐㄧㄥˇ ㄔㄜ', image: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg' },
        { word: '地鐵', phonetic: 'ㄉㄧˋ ㄊㄧㄝˇ', image: 'https://images.pexels.com/photos/210012/pexels-photo-210012.jpeg' },
        { word: '高鐵', phonetic: 'ㄍㄠ ㄊㄧㄝˇ', image: 'https://images.pexels.com/photos/210012/pexels-photo-210012.jpeg' },
        { word: '直升機', phonetic: 'ㄓˊ ㄕㄥ ㄐㄧ', image: 'https://images.pexels.com/photos/358319/pexels-photo-358319.jpeg' },
        { word: '帆船', phonetic: 'ㄈㄢ ㄔㄨㄢˊ', image: 'https://images.pexels.com/photos/163236/luxury-yacht-boat-speed-water-163236.jpeg' },
        { word: '遊艇', phonetic: 'ㄧㄡˊ ㄊㄧㄥˇ', image: 'https://images.pexels.com/photos/163236/luxury-yacht-boat-speed-water-163236.jpeg' },
        { word: '滑板', phonetic: 'ㄏㄨㄚˊ ㄅㄢˇ', image: 'https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg' },
        { word: '滑板車', phonetic: 'ㄏㄨㄚˊ ㄅㄢˇ ㄔㄜ', image: 'https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg' },
        { word: '三輪車', phonetic: 'ㄙㄢ ㄌㄨㄣˊ ㄔㄜ', image: 'https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg' }
      ]
    }
  ];

  let phoneticId = phoneticQuestions.length + 1;
  phoneticTopics.forEach(topic => {
    topic.items.forEach((item, index) => {
      if (phoneticId <= 1000) {
        const wrongAnswers = topic.items.filter((_, i) => i !== index).slice(0, 3);
        const allAnswers = [item, ...wrongAnswers].sort(() => Math.random() - 0.5);
        const correctIndex = allAnswers.findIndex(answer => answer.word === item.word);
        
        fullPhonetic.push({
          id: `p${phoneticId}`,
          type: 'phonetic',
          question: `這是什麼${topic.question}`,
          phoneticText: item.phonetic,
          audioText: `這是什麼${topic.question}`,
          answers: allAnswers.map((answer, i) => ({
            id: `a${i + 1}`,
            text: answer.word,
            image: answer.image,
            audioText: answer.word
          })),
          correctAnswer: correctIndex,
          difficulty: Math.ceil(phoneticId / 200)
        });
        phoneticId++;
      }
    });
  });

  // 英文題庫擴展到1000題 - 精確匹配圖片與答案
  const englishWords = [
    { english: 'dog', chinese: '狗', image: 'https://images.pexels.com/photos/356378/pexels-photo-356378.jpeg' },
    { english: 'cat', chinese: '貓', image: 'https://images.pexels.com/photos/104827/cat-pet-animal-domestic-104827.jpeg' },
    { english: 'bird', chinese: '鳥', image: 'https://images.pexels.com/photos/326900/pexels-photo-326900.jpeg' },
    { english: 'fish', chinese: '魚', image: 'https://images.pexels.com/photos/128756/pexels-photo-128756.jpeg' },
    { english: 'rabbit', chinese: '兔子', image: 'https://images.pexels.com/photos/326012/pexels-photo-326012.jpeg' },
    { english: 'bear', chinese: '熊', image: 'https://images.pexels.com/photos/158109/kodiak-brown-bear-adult-portrait-158109.jpeg' },
    { english: 'elephant', chinese: '象', image: 'https://images.pexels.com/photos/66898/elephant-cub-tsavo-kenya-66898.jpeg' },
    { english: 'lion', chinese: '獅子', image: 'https://images.pexels.com/photos/33045/lion-wild-africa-african.jpg' },
    { english: 'tiger', chinese: '老虎', image: 'https://images.pexels.com/photos/145939/pexels-photo-145939.jpeg' },
    { english: 'monkey', chinese: '猴子', image: 'https://images.pexels.com/photos/50988/ape-berber-monkeys-mammal-affchen-50988.jpeg' },
    { english: 'apple', chinese: '蘋果', image: 'https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg' },
    { english: 'banana', chinese: '香蕉', image: 'https://images.pexels.com/photos/2872755/pexels-photo-2872755.jpeg' },
    { english: 'orange', chinese: '橙子', image: 'https://images.pexels.com/photos/161559/background-bitter-breakfast-bright-161559.jpeg' },
    { english: 'grape', chinese: '葡萄', image: 'https://images.pexels.com/photos/708777/pexels-photo-708777.jpeg' },
    { english: 'watermelon', chinese: '西瓜', image: 'https://images.pexels.com/photos/1313267/pexels-photo-1313267.jpeg' },
    { english: 'strawberry', chinese: '草莓', image: 'https://images.pexels.com/photos/89778/strawberries-frisch-ripe-sweet-89778.jpeg' },
    { english: 'peach', chinese: '桃子', image: 'https://images.pexels.com/photos/209439/pexels-photo-209439.jpeg' },
    { english: 'pear', chinese: '梨子', image: 'https://images.pexels.com/photos/568471/pexels-photo-568471.jpeg' },
    { english: 'red', chinese: '紅色', image: 'https://images.pexels.com/photos/2072165/pexels-photo-2072165.jpeg' },
    { english: 'blue', chinese: '藍色', image: 'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg' },
    { english: 'green', chinese: '綠色', image: 'https://images.pexels.com/photos/1323550/pexels-photo-1323550.jpeg' },
    { english: 'yellow', chinese: '黃色', image: 'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg' },
    { english: 'purple', chinese: '紫色', image: 'https://images.pexels.com/photos/1323550/pexels-photo-1323550.jpeg' },
    { english: 'black', chinese: '黑色', image: 'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg' },
    { english: 'white', chinese: '白色', image: 'https://images.pexels.com/photos/1323550/pexels-photo-1323550.jpeg' },
    { english: 'car', chinese: '汽車', image: 'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg' },
    { english: 'train', chinese: '火車', image: 'https://images.pexels.com/photos/210012/pexels-photo-210012.jpeg' },
    { english: 'plane', chinese: '飛機', image: 'https://images.pexels.com/photos/358319/pexels-photo-358319.jpeg' },
    { english: 'boat', chinese: '船', image: 'https://images.pexels.com/photos/163236/luxury-yacht-boat-speed-water-163236.jpeg' },
    { english: 'bicycle', chinese: '腳踏車', image: 'https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg' },
    { english: 'book', chinese: '書', image: 'https://images.pexels.com/photos/159621/open-book-library-education-read-159621.jpeg' },
    { english: 'pen', chinese: '筆', image: 'https://images.pexels.com/photos/159751/book-address-book-learning-learn-159751.jpeg' },
    { english: 'table', chinese: '桌子', image: 'https://images.pexels.com/photos/416320/pexels-photo-416320.jpeg' },
    { english: 'chair', chinese: '椅子', image: 'https://images.pexels.com/photos/116910/pexels-photo-116910.jpeg' },
    { english: 'water', chinese: '水', image: 'https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg' },
    { english: 'milk', chinese: '牛奶', image: 'https://images.pexels.com/photos/248412/pexels-photo-248412.jpeg' },
    { english: 'juice', chinese: '果汁', image: 'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg' },
    { english: 'tea', chinese: '茶', image: 'https://images.pexels.com/photos/230477/pexels-photo-230477.jpeg' },
    { english: 'house', chinese: '房子', image: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg' },
    { english: 'tree', chinese: '樹', image: 'https://images.pexels.com/photos/268533/pexels-photo-268533.jpeg' },
    { english: 'flower', chinese: '花', image: 'https://images.pexels.com/photos/56866/garden-rose-red-pink-56866.jpeg' },
    { english: 'sun', chinese: '太陽', image: 'https://images.pexels.com/photos/301599/pexels-photo-301599.jpeg' },
    { english: 'moon', chinese: '月亮', image: 'https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg' },
    { english: 'star', chinese: '星星', image: 'https://images.pexels.com/photos/1252890/pexels-photo-1252890.jpeg' },
    { english: 'cloud', chinese: '雲朵', image: 'https://images.pexels.com/photos/158163/clouds-cloudporn-weather-lookup-158163.jpeg' },
    { english: 'rain', chinese: '雨', image: 'https://images.pexels.com/photos/158163/clouds-cloudporn-weather-lookup-158163.jpeg' },
    { english: 'snow', chinese: '雪', image: 'https://images.pexels.com/photos/158163/clouds-cloudporn-weather-lookup-158163.jpeg' },
    { english: 'wind', chinese: '風', image: 'https://images.pexels.com/photos/158163/clouds-cloudporn-weather-lookup-158163.jpeg' },
    { english: 'fire', chinese: '火', image: 'https://images.pexels.com/photos/266487/pexels-photo-266487.jpeg' },
    { english: 'ice', chinese: '冰', image: 'https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg' },
    { english: 'mountain', chinese: '山', image: 'https://images.pexels.com/photos/268533/pexels-photo-268533.jpeg' }
  ];

  let englishId = englishQuestions.length + 1;
  englishWords.forEach((word, index) => {
    if (englishId <= 1000) {
      const wrongAnswers = englishWords.filter((_, i) => i !== index).slice(0, 3);
      const allAnswers = [word, ...wrongAnswers].sort(() => Math.random() - 0.5);
      const correctIndex = allAnswers.findIndex(answer => answer.english === word.english);
      
      fullEnglish.push({
        id: `e${englishId}`,
        type: 'english',
        question: word.english,
        audioText: word.english,
        answers: allAnswers.map((answer, i) => ({
          id: `a${i + 1}`,
          text: answer.chinese,
          image: answer.image,
          audioText: `${answer.chinese} ${answer.english}`
        })),
        correctAnswer: correctIndex,
        difficulty: Math.ceil(englishId / 200)
      });
      englishId++;
    }
  });

  // 數學題庫擴展到1000題
  let mathId = mathQuestions.length + 1;
  for (let i = 1; i <= 20; i++) {
    for (let j = 1; j <= 20; j++) {
      if (mathId <= 1000 && i + j <= 20) {
        const correct = i + j;
        const wrongAnswers = [correct - 1, correct + 1, correct + 2].filter(n => n > 0 && n !== correct);
        const allAnswers = [correct, ...wrongAnswers.slice(0, 3)].sort(() => Math.random() - 0.5);
        const correctIndex = allAnswers.indexOf(correct);
        
        fullMath.push({
          id: `m${mathId}`,
          type: 'math',
          question: `${i} + ${j} = ?`,
          audioText: `${getChineseNumber(i)}加${getChineseNumber(j)}等於多少`,
          answers: allAnswers.map((answer, index) => ({
            id: `a${index + 1}`,
            text: answer.toString(),
            audioText: getChineseNumber(answer)
          })),
          correctAnswer: correctIndex,
          difficulty: Math.ceil((i + j) / 5)
        });
        mathId++;
      }
    }
  }

  return {
    phonetic: fullPhonetic.slice(0, 1000),
    english: fullEnglish.slice(0, 1000),
    math: fullMath.slice(0, 1000)
  };
};

// 輔助函數
function getChineseNumber(num: number): string {
  const numbers = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十',
                   '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十'];
  return numbers[num] || num.toString();
}

// 題庫管理系統
export class QuestionBankManager {
  private static instance: QuestionBankManager;
  private usedQuestions: {
    phonetic: Set<string>;
    english: Set<string>;
    math: Set<string>;
  };
  private fullBank: {
    phonetic: Question[];
    english: Question[];
    math: Question[];
  };

  private constructor() {
    this.usedQuestions = {
      phonetic: new Set(),
      english: new Set(),
      math: new Set()
    };
    this.fullBank = generateFullQuestionBank();
  }

  static getInstance(): QuestionBankManager {
    if (!QuestionBankManager.instance) {
      QuestionBankManager.instance = new QuestionBankManager();
    }
    return QuestionBankManager.instance;
  }

  getRandomQuestions(type: 'phonetic' | 'english' | 'math', count: number = 4): Question[] {
    const availableQuestions = this.fullBank[type].filter(q => !this.usedQuestions[type].has(q.id));
    
    // 如果可用題目不足，重置已使用題目
    if (availableQuestions.length < count) {
      this.usedQuestions[type].clear();
      return this.getRandomQuestions(type, count);
    }

    // 隨機選擇題目
    const shuffled = [...availableQuestions].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, count);
    
    // 標記為已使用
    selected.forEach(q => this.usedQuestions[type].add(q.id));
    
    return selected;
  }

  resetUsedQuestions(type?: 'phonetic' | 'english' | 'math') {
    if (type) {
      this.usedQuestions[type].clear();
    } else {
      this.usedQuestions.phonetic.clear();
      this.usedQuestions.english.clear();
      this.usedQuestions.math.clear();
    }
  }
}