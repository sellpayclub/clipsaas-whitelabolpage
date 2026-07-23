const fs = require('fs');

const bannerHtml = `
          {/* Banner Porque nao cobramos mensalidade */}
          <div className="bg-indigo-900 text-white p-6 rounded-2xl max-w-2xl mx-auto shadow-lg border border-indigo-700/50 space-y-3 relative overflow-hidden mt-10">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
            <h3 className="font-black text-xl md:text-2xl relative z-10 text-indigo-100">Porque não cobramos mensalidades?</h3>
            <p className="font-medium text-indigo-50 relative z-10 text-sm md:text-base leading-relaxed">
              Porque você vai usar sua própria API de IA para identificar cortes.<br/>
              <strong className="text-white">Você mesmo paga pelo seus custo de uso.</strong>
            </p>
          </div>
`;

function addBanner(filename) {
  let content = fs.readFileSync(filename, 'utf8');
  content = content.replace(
    /(<a href=\{checkoutLink\}[^>]*>\s*<button[^>]*>[\s\S]*?<\/button>\s*<\/a>)/,
    `$1${bannerHtml}`
  );
  fs.writeFileSync(filename, content);
}

addBanner('src/pages/HomePT.tsx');
addBanner('src/pages/HomeProdutorPT.tsx');
