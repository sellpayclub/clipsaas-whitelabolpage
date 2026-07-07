const fs = require('fs');
let content = fs.readFileSync('src/pages/HomePT.tsx', 'utf8');

const replacement = `
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto mb-10">
            {/* Feature 1 */}
            <div className="bg-gray-50 rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
              <div className="p-6 md:p-8 flex-1">
                <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-2">Formatos Virais</h3>
                <p className="text-gray-600 font-medium">Templates e formatos editáveis virais (tela dividida, estilo choquei, etc).</p>
              </div>
              <div className="bg-black w-full aspect-[4/5] relative">
                <video 
                  className="w-full h-full object-cover" 
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  src="https://lvioaotwjwfgaqomsshi.supabase.co/storage/v1/object/public/videos/demo%201%20formatos%20virais.mp4"
                />
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-gray-50 rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
              <div className="p-6 md:p-8 flex-1">
                <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-2">Estilos de Legendas</h3>
                <p className="text-gray-600 font-medium">Legendas prontas, animadas e totalmente editáveis.</p>
              </div>
              <div className="bg-black w-full aspect-[4/5] relative">
                <video 
                  className="w-full h-full object-cover" 
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  src="https://lvioaotwjwfgaqomsshi.supabase.co/storage/v1/object/public/videos/5demo.mov"
                />
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-gray-50 rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
              <div className="p-6 md:p-8 flex-1">
                <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-2">Headline: Título sobre o vídeo</h3>
                <p className="text-gray-600 font-medium">Adicione títulos magnéticos e personalizáveis no topo do seu vídeo para prender a atenção.</p>
              </div>
              <div className="bg-black w-full aspect-[4/5] relative">
                <video 
                  className="w-full h-full object-cover" 
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  src="https://lvioaotwjwfgaqomsshi.supabase.co/storage/v1/object/public/videos/2demo%20headline%20titulo.mov"
                />
              </div>
            </div>

            {/* Feature 4 */}
            <div className="bg-gray-50 rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
              <div className="p-6 md:p-8 flex-1">
                <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-2">Barra de Progresso Fake</h3>
                <p className="text-gray-600 font-medium">Simulada para aumentar a retenção do seu vídeo (exclusivo).</p>
              </div>
              <div className="bg-black w-full aspect-[4/5] relative">
                <video 
                  className="w-full h-full object-cover" 
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  src="https://lvioaotwjwfgaqomsshi.supabase.co/storage/v1/object/public/videos/demo%20barra%20progresso.mp4"
                />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 md:gap-6 max-w-5xl mx-auto">
            {[
              "Legendas — transcrever e exportar o vídeo inteiro legendado",
              "Cortes virais — detectar trechos curtos virais de conteúdo de vídeos longos",
              "Funciona em todos idiomas",
              "Cortes Editáveis",
              "Animações completas",
              "Detecção automática de palavras-chave (para destacar)",
              "e muito mais..."
            ].map((feature, i) => (
              <div key={i} className="flex items-start gap-4 p-5 md:p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:border-indigo-200 transition-colors shadow-sm">
                <CheckCircle2 className="w-7 h-7 text-indigo-500 shrink-0 mt-0.5" />
                <span className="text-gray-800 font-bold text-base md:text-lg leading-snug">{feature}</span>
              </div>
            ))}
          </div>`;

const target = `          <div className="grid md:grid-cols-2 gap-4 md:gap-6 max-w-5xl mx-auto">
            {[
              "Legendas — transcrever e exportar o vídeo inteiro legendado",
              "Cortes virais — detectar trechos curtos virais de conteúdo de vídeos longos",
              "Funciona em todos idiomas",
              "Legendas Prontas e Animadas e Editáveis",
              "Cortes Editáveis",
              "Animações completas",
              "Barra de progresso fake (simulada para aumentar retenção do video)",
              "Templates e Formatos editáveis virais (tela dividida / choquei etc)",
              "Detecção automática de palavras-chave (para destacar)",
              "e muito mais..."
            ].map((feature, i) => (
              <div key={i} className="flex items-start gap-4 p-5 md:p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:border-indigo-200 transition-colors shadow-sm">
                <CheckCircle2 className="w-7 h-7 text-indigo-500 shrink-0 mt-0.5" />
                <span className="text-gray-800 font-bold text-base md:text-lg leading-snug">{feature}</span>
              </div>
            ))}
          </div>`;

if (!content.includes(target)) {
  console.log("Target not found");
} else {
  content = content.replace(target, replacement);
  fs.writeFileSync('src/pages/HomePT.tsx', content);
  console.log("Patched");
}
