const fs = require('fs');
let content = fs.readFileSync('src/pages/HomeProdutorPT.tsx', 'utf8');

content = content.replace(/className="w-40 md:w-48 h-auto rounded-3xl shadow-lg border-4 border-indigo-100 object-contain"/g, 'className="w-full max-w-[280px] sm:max-w-[320px] md:w-full h-auto rounded-3xl shadow-2xl border-[6px] border-indigo-50 object-contain"');

fs.writeFileSync('src/pages/HomeProdutorPT.tsx', content);
