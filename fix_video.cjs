const fs = require('fs');

function fixFile(file) {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/muted playsInline\s*playsInline/g, 'muted playsInline');
  fs.writeFileSync(file, content);
}

fixFile('src/pages/HomeProdutorPT.tsx');
fixFile('src/pages/HomePT.tsx');
