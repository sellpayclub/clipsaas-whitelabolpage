const fs = require('fs');
let content = fs.readFileSync('src/pages/Quiz.tsx', 'utf8');

const newDisclaimer = `Aviso Legal: Nenhuma informação contida neste produto deve ser interpretada como uma afirmação da obtenção de resultados garantidos ou promessa de ganhos financeiros. Qualquer referência ao desempenho de uma estratégia abordada no conteúdo não é, e não deve ser interpretada como uma recomendação ou como garantia de qualquer resultado específico. Os resultados reais podem variar amplamente de pessoa para pessoa com base no esforço, dedicação e diversos outros fatores externos. Este site não é um esquema de enriquecimento rápido.`;

content = content.replace(/Aviso Legal: Nenhuma informação contida neste produto deve ser interpretada como uma afirmação da obtenção de resultados\. Qualquer referência ao desempenho passado ou potencial de uma estratégia abordada no conteúdo não é, e não deve ser interpretada como uma recomendação ou como garantia de qualquer resultado específico\./g, newDisclaimer);

fs.writeFileSync('src/pages/Quiz.tsx', content);
