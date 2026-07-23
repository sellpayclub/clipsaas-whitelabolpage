const fs = require('fs');

function processFile(filename) {
  let content = fs.readFileSync(filename, 'utf8');

  // 1. Update checkoutLink
  content = content.replace(
    /const checkoutLink = "https:\/\/pay\.lowify\.com\.br\/checkout\.php\?product_id=kZEZcb";/g,
    'const checkoutLink = "https://app.clipsaas.site/checkout";'
  );

  // 2. Highlight Headline (Seu próprio sistema)
  content = content.replace(
    /Seu próprio sistema de cortes com IA/g,
    '<span className="text-indigo-600">Seu próprio sistema</span> de cortes com IA'
  );

  // 3. Remove Banner
  const bannerRegex = /\s*\{\/\* Banner Porque nao cobramos mensalidade \*\/\}[\s\S]*?<\/div>\s*<\/div>/g;
  content = content.replace(bannerRegex, '');

  // 4. Remove OU QUALQUER OUTRO!
  const qualquerOutroRegex = /\s*<span className="flex items-center gap-2 bg-gray-100 text-gray-600 px-5 py-2\.5 rounded-full border border-gray-200 font-bold text-sm md:text-base">\s*<X className="w-5 h-5" \/> OU QUALQUER OUTRO!\s*<\/span>/g;
  content = content.replace(qualquerOutroRegex, '');

  // 5. Update Prices
  // Current price
  content = content.replace(/R\$97<span/g, 'R$37<span');
  content = content.replace(/R\$ 97,00/g, 'R$ 37,00');

  // Old price (lote anterior)
  content = content.replace(
    /Lote anterior: <span className="line-through text-red-500 font-medium">R\$ 37,00<\/span>/g,
    'Lote anterior: <span className="line-through text-red-500 font-medium">R$ 29,90</span>'
  );

  fs.writeFileSync(filename, content);
}

processFile('src/pages/HomePT.tsx');
processFile('src/pages/HomeProdutorPT.tsx');

// Also update CountdownTimer.tsx
let timerContent = fs.readFileSync('src/CountdownTimer.tsx', 'utf8');
timerContent = timerContent.replace(
  /R\$ 147,00/g,
  'R$ 97,00'
);
fs.writeFileSync('src/CountdownTimer.tsx', timerContent);

console.log('All changes applied successfully!');
