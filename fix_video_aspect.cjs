const fs = require('fs');
let content = fs.readFileSync('src/pages/HomePT.tsx', 'utf8');

content = content.replace(/<div className="bg-black w-full aspect-\[4\/5\] relative">/g, '<div className="bg-black w-full flex items-center justify-center relative overflow-hidden">');
content = content.replace(/className="w-full h-full object-cover"/g, 'className="w-full h-auto max-h-[600px] object-contain"');

fs.writeFileSync('src/pages/HomePT.tsx', content);
