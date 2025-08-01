import { Theme } from '../types';

export const originalThemes: Theme[] = [
  {
    id: 'dragon-trainer',
    name: '訓龍高手',
    protagonist: '黑色飛龍',
    characterImage: '🐲',
    story: '在遙遠的維京島嶼上，你是一位勇敢的訓龍師，與你的黑色飛龍夥伴「夜煞」一起冒險。為了保護村莊免受邪惡勢力侵害，你們必須完成一系列挑戰，學習新的技能和知識。每完成一個挑戰，你們的羈絆就會更加深厚，最終成為傳說中的訓龍高手！',
    perfectEnding: {
      type: 'perfect',
      title: '傳說中的訓龍大師！',
      description: '你和夜煞的默契達到了完美境界！村民們都為你們的英勇事蹟而歌頌，你們成為了史上最偉大的訓龍師組合！',
      animation: '🐲✨🏆'
    },
    normalEnding: {
      type: 'normal',
      title: '勇敢的訓龍師',
      description: '你成功完成了訓練，成為了一名合格的訓龍師。雖然還有進步空間，但你和夜煞的友誼將會越來越深厚！',
      animation: '🐲🤝'
    },
    colors: {
      primary: '#1a1a2e',
      secondary: '#16213e',
      accent: '#e94560',
      background: '#0f3460'
    }
  },
  {
    id: 'pokemon-trainer',
    name: '寶可夢訓練師',
    protagonist: '小智與皮卡丘',
    characterImage: '⚡',
    story: '你是一位剛踏上旅程的寶可夢訓練師，與忠實的夥伴皮卡丘一起探索神奇的寶可夢世界。為了成為寶可夢大師，你們需要不斷學習和成長，收服各種寶可夢朋友。透過完成各種挑戰和訓練，你將逐步提升實力，最終參加寶可夢聯盟大賽！',
    perfectEnding: {
      type: 'perfect',
      title: '寶可夢大師誕生！',
      description: '你和皮卡丘的羈絆無人能敵！你們贏得了寶可夢聯盟冠軍，成為了傳說中的寶可夢大師！',
      animation: '⚡🏆🎉'
    },
    normalEnding: {
      type: 'normal',
      title: '優秀的訓練師',
      description: '你成功完成了基礎訓練，成為了一名優秀的寶可夢訓練師。繼續努力，總有一天你會成為大師的！',
      animation: '⚡😊'
    },
    colors: {
      primary: '#ffcb05',
      secondary: '#3d7dca',
      accent: '#ff6b6b',
      background: '#4ecdc4'
    }
  },
  {
    id: 'robocar-poli',
    name: '波力拯救小鎮',
    protagonist: '警車波力',
    characterImage: '🚗',
    story: '在美麗的布魯姆小鎮，你是超級英雄警車波力！小鎮居民遇到各種困難和危險時，都會呼喚你的幫助。為了成為最棒的救援隊員，你需要學習各種知識和技能。透過完成每個救援任務，你將幫助小鎮變得更加安全和快樂！',
    perfectEnding: {
      type: 'perfect',
      title: '超級救援英雄！',
      description: '你成為了布魯姆小鎮最偉大的救援英雄！每個居民都感謝你的幫助，小鎮因為你而變得更加美好！',
      animation: '🚗🦸‍♂️🌟'
    },
    normalEnding: {
      type: 'normal',
      title: '可靠的救援隊員',
      description: '你成功完成了救援訓練，成為了小鎮可靠的救援隊員。居民們都很感謝你的努力！',
      animation: '🚗👍'
    },
    colors: {
      primary: '#ff4757',
      secondary: '#3742fa',
      accent: '#2ed573',
      background: '#70a1ff'
    }
  }
];

export const ghibliThemes: Theme[] = [
  {
    id: 'nausicaa',
    name: '風之谷',
    protagonist: '娜烏西卡',
    characterImage: '🦋',
    story: '在被有毒瘴氣覆蓋的末日世界中，你是風之谷的公主娜烏西卡。為了拯救人類和自然的和諧，你需要學習古老的智慧和技能。透過完成各種挑戰，你將逐漸理解人與自然共存的真諦，最終帶領人們走向光明的未來！',
    perfectEnding: {
      type: 'perfect',
      title: '自然的守護者！',
      description: '你完美地理解了人與自然和諧共存的真諦！瘴氣消散了，世界重新充滿了生機，你成為了真正的自然守護者！',
      animation: '🦋🌿✨'
    },
    normalEnding: {
      type: 'normal',
      title: '風之谷的希望',
      description: '你成功保護了風之谷，為人們帶來了希望。雖然世界還需要時間恢復，但你已經踏出了重要的第一步！',
      animation: '🦋🌱'
    },
    colors: {
      primary: '#2d5a27',
      secondary: '#4a7c59',
      accent: '#f4a261',
      background: '#8fbc8f'
    }
  },
  {
    id: 'castle-in-sky',
    name: '天空之城',
    protagonist: '希達與巴魯',
    characterImage: '🏰',
    story: '傳說中的天空之城拉普達藏著古老的秘密，你是擁有神秘飛行石的少女希達，與勇敢的少年巴魯一起踏上尋找天空之城的冒險旅程。為了解開拉普達的謎團並保護它免受邪惡勢力侵害，你們需要學習各種知識和技能！',
    perfectEnding: {
      type: 'perfect',
      title: '天空之城的守護者！',
      description: '你們成功保護了拉普達的秘密！天空之城在你們的守護下重新煥發光彩，古老的智慧將永遠流傳下去！',
      animation: '🏰💎✨'
    },
    normalEnding: {
      type: 'normal',
      title: '勇敢的冒險者',
      description: '你們成功完成了冒險，雖然天空之城的所有秘密還未完全解開，但你們的勇氣已經得到了認可！',
      animation: '🏰🗝️'
    },
    colors: {
      primary: '#4a90e2',
      secondary: '#7bb3f0',
      accent: '#f5a623',
      background: '#b8e6ff'
    }
  },
  {
    id: 'totoro',
    name: '龍貓',
    protagonist: '小月與小梅',
    characterImage: '🌳',
    story: '在鄉下的大房子裡，你是充滿好奇心的小月或小梅，與神秘的森林精靈龍貓成為了朋友。為了保護森林和幫助龍貓，你需要學習各種知識。透過完成每個挑戰，你將逐漸成長，並發現自然界中隱藏的魔法和奇蹟！',
    perfectEnding: {
      type: 'perfect',
      title: '森林的好朋友！',
      description: '你和龍貓成為了最好的朋友！森林因為你的保護而更加繁茂，所有的森林精靈都感謝你的善良！',
      animation: '🌳🐾💚'
    },
    normalEnding: {
      type: 'normal',
      title: '森林的小幫手',
      description: '你成功幫助了龍貓，成為了森林的小幫手。雖然還有很多秘密等待發現，但你已經是森林的一份子了！',
      animation: '🌳😊'
    },
    colors: {
      primary: '#8fbc8f',
      secondary: '#90c695',
      accent: '#ff69b4',
      background: '#98fb98'
    }
  }
];

export const allThemes = [...originalThemes, ...ghibliThemes];