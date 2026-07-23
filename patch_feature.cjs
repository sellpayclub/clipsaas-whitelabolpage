const fs = require('fs');
const featureHtml = `            </div>
            {/* Feature 5 */}
            <div className="bg-gray-50 rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col md:col-span-2 lg:flex-row items-center">
              <div className="p-6 md:p-12 flex-1 w-full lg:w-1/2">
                <h3 className="text-2xl md:text-4xl font-black text-gray-900 mb-4">Use pelo celular ou computador</h3>
                <p className="text-gray-600 font-medium text-lg md:text-xl leading-relaxed">Acesse a plataforma de qualquer dispositivo. Crie, edite e exporte seus vídeos virais com a mesma facilidade tanto no desktop quanto no mobile.</p>
              </div>
              <div className="w-full lg:w-1/2 flex items-center justify-center relative overflow-hidden p-6 md:p-8">
                <img src="https://lcbczyzedluaoxtuajoz.supabase.co/storage/v1/object/public/imagens/clipsaas/mockup.png" alt="Use pelo celular ou computador" className="w-full h-auto object-contain max-h-[400px] hover:scale-105 transition-transform duration-500" />
              </div>
            </div>
          </div>`;

function addFeature(filename) {
  let content = fs.readFileSync(filename, 'utf8');
  content = content.replace(
    /<\/div>\s*<\/div>\s*<div className="grid md:grid-cols-2 gap-4 md:gap-6 max-w-5xl mx-auto">/,
    `${featureHtml}\n\n          <div className="grid md:grid-cols-2 gap-4 md:gap-6 max-w-5xl mx-auto">`
  );
  fs.writeFileSync(filename, content);
}

addFeature('src/pages/HomePT.tsx');
addFeature('src/pages/HomeProdutorPT.tsx');
