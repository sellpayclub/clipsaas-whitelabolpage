const fs = require('fs');
let content = fs.readFileSync('src/pages/HomeProdutorPT.tsx', 'utf8');

content = content.replace(/className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-full shadow-lg border-4 border-indigo-100"/g, 'className="w-40 md:w-48 h-auto rounded-3xl shadow-lg border-4 border-indigo-100 object-contain"');

fs.writeFileSync('src/pages/HomeProdutorPT.tsx', content);
