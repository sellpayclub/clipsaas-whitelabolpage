const fs = require('fs');
let content = fs.readFileSync('src/pages/HomePT.tsx', 'utf8');

content = content.replace(
  'Custo ORIGINAL de API de vídeo: <strong className="text-white bg-indigo-500/20 px-2 py-1 rounded">R$ 0,04 CENTAVOS POR MINUTO.</strong>',
  'Custo ORIGINAL de API de vídeo: <strong className="text-white bg-indigo-500/20 px-2 py-1 rounded">MENOS DE 1 CENTAVO POR MINUTO.</strong>'
);

content = content.replace(
  '<span className="text-4xl md:text-5xl font-black tracking-tighter">R$ 0,04</span>\n                  <p className="font-bold text-indigo-200 mt-2 uppercase tracking-widest text-sm">por Minuto</p>',
  '<span className="text-3xl md:text-4xl font-black tracking-tighter leading-tight mt-2">MENOS DE 1<br/>CENTAVO</span>\n                  <p className="font-bold text-indigo-200 mt-2 uppercase tracking-widest text-sm">por Minuto</p>'
);

content = content.replace(
  `            {[
              "Use para criar conteúdo.",
              "Use para clientes.",
              "Use na sua agência."
            ].map((useCase, i) => (
              <div key={i} className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 text-center font-bold text-gray-800 text-base md:text-lg flex items-center justify-center">
                {useCase}
              </div>`,
  `            {[
              "Use no Celular e também Computador.",
              "Use para criar conteúdo.",
              "Use para clientes.",
              "Use na sua agência."
            ].map((useCase, i) => (
              <div key={i} className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 text-center font-bold text-gray-800 text-base md:text-lg flex items-center justify-center">
                {useCase}
              </div>`
);

content = content.replace(
  '<div className="grid sm:grid-cols-3 gap-3 md:gap-4">',
  '<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">'
);

content = content.replace(
  '"Sem necessidade de instalação"',
  '"Não precisa de VPS ou instalação, já está pronto para uso"'
);

content = content.replace(
  'Sem códigos, sem configurações complicadas e sem precisar instalar nada!',
  'Sem códigos, sem configurações complicadas, sem precisar instalar nada ou alugar VPS!'
);

fs.writeFileSync('src/pages/HomePT.tsx', content);
console.log("Patched!");
