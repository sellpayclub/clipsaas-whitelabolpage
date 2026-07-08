const fs = require('fs');

const footerHtml = `
        <footer className="mt-16 pb-12 text-center text-gray-400 text-xs max-w-4xl mx-auto px-4 space-y-4">
          <p className="font-medium leading-relaxed">
            Aviso Legal: Nenhuma informação contida neste produto deve ser interpretada como uma afirmação da obtenção de resultados garantidos ou promessa de ganhos financeiros. Qualquer referência ao desempenho de uma estratégia abordada no conteúdo não é, e não deve ser interpretada como uma recomendação ou como garantia de qualquer resultado específico. Os resultados reais podem variar amplamente de pessoa para pessoa com base no esforço, dedicação e diversos outros fatores externos. Este site não é um esquema de enriquecimento rápido.
          </p>
          <p className="font-medium">
            TALITA REGINA GOMES DE PAULA 41071974840 BR
          </p>
          <div className="flex items-center justify-center gap-4 pt-4 border-t border-gray-100 mt-6">
            <a href="#" className="hover:text-gray-600 transition-colors">Termos de Uso</a>
            <span>|</span>
            <a href="#" className="hover:text-gray-600 transition-colors">Políticas de Privacidade</a>
          </div>
        </footer>
`;

['src/pages/HomeProdutorPT.tsx', 'src/pages/HomePT.tsx'].forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/<\/section>\s*<\/main>/, `</section>\n${footerHtml}\n      </main>`);
  fs.writeFileSync(file, content);
});

