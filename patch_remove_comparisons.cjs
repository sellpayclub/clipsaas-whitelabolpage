const fs = require('fs');
let content = fs.readFileSync('src/pages/HomeProdutorPT.tsx', 'utf8');

const regex = /\{\/\* COMPARISON \/ PROBLEM SECTION \*\/\}[\s\S]*?<\/section>\s*\{\/\* COMPARISON TABLE - HOW COMPETITORS PROFIT \*\/\}[\s\S]*?<\/section>\s*/;
content = content.replace(regex, "");

fs.writeFileSync('src/pages/HomeProdutorPT.tsx', content);
