const fs = require('fs');

['src/pages/HomeProdutorPT.tsx', 'src/pages/HomePT.tsx'].forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace('Transforme 1 Video Longo, em Dezenas de videos curtos virais.', 'Transforme 1 Vídeo Longo em Dezenas de vídeos curtos engajadores.');
  content = content.replace(/>Formatos Virais</g, '>Formatos Populares<');
  content = content.replace('Templates e formatos editáveis virais', 'Templates e formatos editáveis populares');
  content = content.replace('Cortes virais — detectar trechos curtos virais de conteúdo de vídeos longos', 'Cortes inteligentes — detectar trechos curtos e interessantes de vídeos longos');
  fs.writeFileSync(file, content);
});

