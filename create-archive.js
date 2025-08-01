const fs = require('fs');
const path = require('path');

// Create a simple archive by copying all necessary files to a dist folder
const sourceDir = '.';
const targetDir = './educational-game-package';

// Files and directories to exclude
const excludePatterns = [
  'node_modules',
  '.git',
  'dist',
  'educational-game-package',
  'create-archive.js',
  '.env',
  '.DS_Store'
];

function shouldExclude(filePath) {
  return excludePatterns.some(pattern => filePath.includes(pattern));
}

function copyDirectory(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (shouldExclude(srcPath)) {
      continue;
    }

    if (entry.isDirectory()) {
      copyDirectory(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// Create the package directory
if (fs.existsSync(targetDir)) {
  fs.rmSync(targetDir, { recursive: true, force: true });
}

console.log('Creating educational game package...');
copyDirectory(sourceDir, targetDir);

// Create a README file with instructions
const readmeContent = `# 學齡前兒童互動教育遊戲

## 安裝說明

1. 確保已安裝 Node.js (版本 16 或更高)
2. 在項目目錄中運行：
   \`\`\`bash
   npm install
   \`\`\`

## 運行遊戲

開發模式：
\`\`\`bash
npm run dev
\`\`\`

構建生產版本：
\`\`\`bash
npm run build
\`\`\`

## 遊戲特色

- 6個主題故事線（訓龍高手、寶可夢、波力 + 吉卜力三部曲）
- 1000題完整題庫（注音、英文、數學各1000題）
- 50款互動小遊戲
- 完整的語音系統（中英文間隔0.5秒）
- 智能題目管理（不重複抽取）
- 響應式設計，適合各種設備

## 技術棧

- React + TypeScript
- Vite
- Tailwind CSS
- Web Speech API
`;

fs.writeFileSync(path.join(targetDir, 'README.md'), readmeContent);

console.log(`✅ 教育遊戲包已創建在: ${targetDir}`);
console.log('📁 包含所有必要的源代碼文件');
console.log('📖 請查看 README.md 了解安裝和運行說明');