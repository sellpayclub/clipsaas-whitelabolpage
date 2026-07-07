const fs = require('fs');
let content = fs.readFileSync('generate_pages.cjs', 'utf8');

const newEn = `
  ['Formatos Virais', 'Viral Formats'],
  ['Templates e formatos editáveis virais (tela dividida, estilo choquei, etc).', 'Editable viral templates and formats (split screen, reaction styles, etc).'],
  ['Estilos de Legendas', 'Subtitle Styles'],
  ['Legendas prontas, animadas e totalmente editáveis.', 'Ready-made, animated and fully editable subtitles.'],
  ['Headline: Título sobre o vídeo', 'Headline: Title on video'],
  ['Adicione títulos magnéticos e personalizáveis no topo do seu vídeo para prender a atenção.', 'Add magnetic and customizable titles to the top of your video to grab attention.'],
  ['Barra de Progresso Fake', 'Fake Progress Bar'],
  ['Simulada para aumentar a retenção do seu vídeo (exclusivo).', 'Simulated to increase your video retention (exclusive).'],
`;

const newEs = `
  ['Formatos Virais', 'Formatos Virales'],
  ['Templates e formatos editáveis virais (tela dividida, estilo choquei, etc).', 'Plantillas y formatos virales editables (pantalla dividida, estilo reacción, etc).'],
  ['Estilos de Legendas', 'Estilos de Subtítulos'],
  ['Legendas prontas, animadas e totalmente editáveis.', 'Subtítulos listos, animados y totalmente editables.'],
  ['Headline: Título sobre o vídeo', 'Headline: Título sobre el video'],
  ['Adicione títulos magnéticos e personalizáveis no topo do seu vídeo para prender a atenção.', 'Agregue títulos magnéticos y personalizables en la parte superior de su video para captar la atención.'],
  ['Barra de Progresso Fake', 'Barra de Progreso Fake'],
  ['Simulada para aumentar a retenção do seu vídeo (exclusivo).', 'Simulada para aumentar la retención de su video (exclusivo).'],
`;

content = content.replace(
  "  ['e muito mais...', 'and much more...'],",
  "  ['e muito mais...', 'and much more...']," + newEn
);

content = content.replace(
  "  ['e muito mais...', 'y mucho más...'],",
  "  ['e muito mais...', 'y mucho más...']," + newEs
);

fs.writeFileSync('generate_pages.cjs', content);
