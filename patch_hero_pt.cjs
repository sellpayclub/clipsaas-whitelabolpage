const fs = require('fs');
let content = fs.readFileSync('src/pages/HomePT.tsx', 'utf8');
content = content.replace(
  /<h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-\[1\.15\] tracking-tight text-gray-900 px-2">[\s\S]*?<\/p>/,
  `<h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.15] tracking-tight text-gray-900 px-2">
              Seu próprio sistema de cortes com IA, legendas automáticas e edição virais em minutos!
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 font-medium">
              Acesso vitalício à plataforma e uso ilimitado.
            </p>`
);
fs.writeFileSync('src/pages/HomePT.tsx', content);

let contentProdutor = fs.readFileSync('src/pages/HomeProdutorPT.tsx', 'utf8');
contentProdutor = contentProdutor.replace(
  /<h2 className="text-3xl md:text-5xl font-extrabold leading-\[1\.15\] tracking-tight text-gray-900 px-2">[\s\S]*?<\/p>/,
  `<h2 className="text-3xl md:text-5xl font-extrabold leading-[1.15] tracking-tight text-gray-900 px-2">
              Seu próprio sistema de cortes com IA, legendas automáticas e edição virais em minutos!
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 font-medium">
              Acesso vitalício à plataforma e uso ilimitado.
            </p>`
);
fs.writeFileSync('src/pages/HomeProdutorPT.tsx', contentProdutor);
