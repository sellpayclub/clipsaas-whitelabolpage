const fs = require('fs');

let content1 = fs.readFileSync('src/pages/HomeProdutorPT.tsx', 'utf8');
content1 = content1.replace('Prontos para postar e viralizar', 'Prontos para postar nas suas redes sociais');
content1 = content1.replace('Todos os grandes usam essa estratégia para viralizar, é assim que eles conquistaram milhões de seguidores, com: <strong className="text-indigo-600 font-black">Distribuição em MASSA.</strong>', 'Potencialize seu alcance mantendo uma consistência de postagens com: <strong className="text-indigo-600 font-black">Produção Ágil.</strong>');
content1 = content1.replace('Enquanto todo mundo paga mensalidades... você é dono e lucra muito mais.', 'Esqueça as mensalidades recorrentes... tenha acesso à sua própria ferramenta de cortes.');
fs.writeFileSync('src/pages/HomeProdutorPT.tsx', content1);

let content2 = fs.readFileSync('src/pages/HomePT.tsx', 'utf8');
content2 = content2.replace('Enquanto todo mundo paga mensalidades... você é dono e lucra muito mais.', 'Esqueça as mensalidades recorrentes... tenha acesso à sua própria ferramenta de cortes.');
content2 = content2.replace('Eles te vendem uma MENSALIDADE E LUCRAM O DOBRO em cima do seu uso!', 'Eles cobram mensalidades recorrentes que se acumulam ao longo do tempo.');
content2 = content2.replace('Você mesmo usa sua própria API, não lucramos com seu uso.', 'Você integra diretamente com as plataformas, reduzindo custos intermediários.');
fs.writeFileSync('src/pages/HomePT.tsx', content2);
