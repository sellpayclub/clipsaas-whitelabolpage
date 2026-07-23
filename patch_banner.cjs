const fs = require('fs');

const bannerHtml = `
          {/* Banner Porque nao cobramos mensalidade */}
          <div className="bg-indigo-900 text-white p-6 sm:p-8 rounded-[2rem] max-w-2xl mx-auto shadow-2xl border border-indigo-700/50 space-y-3 sm:space-y-4 relative overflow-hidden mt-6">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
            <h3 className="font-black text-xl md:text-3xl relative z-10 text-indigo-100">Porque não cobramos mensalidades?</h3>
            <p className="font-medium text-indigo-50 relative z-10 text-base md:text-xl leading-relaxed">
              Porque você vai usar sua própria API de IA para identificar cortes.<br/>
              <strong className="text-white">Você mesmo paga pelo seu custo de uso.</strong>
            </p>
          </div>
`;

function addBanner(filename) {
  let content = fs.readFileSync(filename, 'utf8');
  content = content.replace(
    /<\/a>\s*<\/section>\s*\{\/\* COMPARISON \/ PROBLEM SECTION \*\/\}/,
    `</a>\n${bannerHtml}\n        </section>\n\n        {/* COMPARISON / PROBLEM SECTION */}`
  );
  fs.writeFileSync(filename, content);
}

addBanner('src/pages/HomePT.tsx');
addBanner('src/pages/HomeProdutorPT.tsx');
