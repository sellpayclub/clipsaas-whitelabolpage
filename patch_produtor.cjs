const fs = require('fs');
let content = fs.readFileSync('src/pages/HomeProdutorPT.tsx', 'utf8');

const heroReplacement = `        {/* HERO SECTION PRODUTOR */}
        <section className="space-y-10 md:space-y-12 text-center flex flex-col items-center">
          <div className="space-y-4 md:space-y-6 max-w-4xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.15] tracking-tight text-gray-900 px-2">
              Transforme 1 Video Longo, em Dezenas de videos curtos virais.
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 font-bold">
              Prontos para postar e viralizar
            </p>
          </div>

          <div className="w-full max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-[8px] sm:border-[12px] border-gray-900 bg-gray-900 relative">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-auto object-cover bg-black"
              src="https://lcbczyzedluaoxtuajoz.supabase.co/storage/v1/object/public/VIDEOS%20CORTES/VIDEO%20GERANDO%20CORTES%20ANIMACAO%20.mp4"
            ></video>
          </div>
        </section>

        {/* ESTRATÉGIA DOS GRANDES PLAYERS */}
        <section className="space-y-10 md:space-y-12 text-center flex flex-col items-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
            Use a mesma estratégia dos grandes players:
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            <div className="flex flex-col items-center gap-3">
              <img src="https://s3.talitapaixao.com/typebot/public/workspaces/cmr6myovi00001dnqy3r2x68x/typebots/cmrbdsbgy00051dnqxuoll93l/blocks/bv3314xjspn5kdudbgjnasm6?v=1783512403602" alt="Pablo Marçal" className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-full shadow-lg border-4 border-indigo-100" />
              <p className="font-bold text-gray-800 text-xl">Pablo Marçal</p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <img src="https://s3.talitapaixao.com/typebot/public/workspaces/cmr6myovi00001dnqy3r2x68x/typebots/cmrbdsbgy00051dnqxuoll93l/blocks/dubfqlg05kwuon9o50gzndzg?v=1783512404258" alt="Paulo Vieira" className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-full shadow-lg border-4 border-indigo-100" />
              <p className="font-bold text-gray-800 text-xl">Paulo Vieira</p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <img src="https://s3.talitapaixao.com/typebot/public/workspaces/cmr6myovi00001dnqy3r2x68x/typebots/cmrbdsbgy00051dnqxuoll93l/blocks/bkbboavvwi8emeuupcaeh2g1?v=1783512404805" alt="Renato Cariani" className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-full shadow-lg border-4 border-indigo-100" />
              <p className="font-bold text-gray-800 text-xl">Renato Cariani</p>
            </div>
          </div>

          <div className="bg-gray-100 p-8 rounded-3xl mt-8">
            <p className="text-xl md:text-2xl text-gray-800 font-medium leading-relaxed">
              Todos os grandes usam essa estratégia para viralizar, é assim que eles conquistaram milhões de seguidores, com: <strong className="text-indigo-600 font-black">Distribuição em MASSA.</strong>
            </p>
            <p className="text-lg md:text-xl text-gray-600 mt-6">
              Porém, não dá pra fazer isso gravando 1 video de cada vez...
            </p>
          </div>
        </section>

        {/* A SOLUÇÃO */}
        <section className="bg-indigo-600 text-white rounded-[2rem] p-8 md:p-14 shadow-xl text-center space-y-6">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">A Solução: CLIPSAAS!</h2>
          <p className="text-xl md:text-2xl font-medium max-w-3xl mx-auto leading-relaxed text-indigo-100">
            Você sobe 1 único vídeo, e a plataforma analisa com IA peças de conteúdos e identifica os melhores trechos e faz cortes e te entrega tudo pronto pra você postar.
          </p>
        </section>

        {/* ORIGINAL HERO CONTENT */}
        <section className="space-y-10 md:space-y-12 text-center flex flex-col items-center">
          <div className="space-y-4 md:space-y-6 max-w-4xl">
            <h2 className="text-3xl md:text-5xl font-extrabold leading-[1.15] tracking-tight text-gray-900 px-2">
              Tenha seu próprio software de cortes com IA por apenas <span className="text-indigo-600">R$ 29,90</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 font-medium">
              (pagamento único e vitalício)
            </p>
          </div>
          {/* YouTube Video (Mobile/Vertical Format) */}
          <div className="w-[90vw] sm:w-[380px] max-w-[420px] aspect-[9/16] rounded-[3rem] overflow-hidden shadow-2xl border-[10px] sm:border-[12px] border-gray-900 bg-gray-900 relative">
            <div className="absolute top-0 inset-x-0 h-7 sm:h-8 flex justify-center z-20 pointer-events-none">
              <div className="w-32 sm:w-40 h-7 sm:h-8 bg-gray-900 rounded-b-3xl"></div>
            </div>
            <div className="absolute top-0 inset-x-0 h-24 z-10 bg-transparent"></div>
            <iframe 
              className="w-full h-full rounded-[2.2rem] bg-black"
              src="https://play.tynk.ai/p/06aad184-7b69-4b58-bcb2-c835dfd9de90" 
              title="Demonstração do Software" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
          <a href={checkoutLink} className="w-full max-w-md block mx-auto group">
            <button className="w-full relative overflow-hidden bg-green-500 hover:bg-green-600 transition-all text-white font-black text-xl py-5 px-8 rounded-2xl shadow-xl shadow-green-500/30 flex items-center justify-center gap-3">
              QUERO MEU SOFTWARE VITALÍCIO
              <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </a>
        </section>`;

const heroSectionRegex = /<section className="space-y-10 md:space-y-12 text-center flex flex-col items-center">[\s\S]*?QUERO MEU SOFTWARE VITALÍCIO[\s\S]*?<\/button>\s*<\/a>\s*<\/section>/;

content = content.replace(heroSectionRegex, heroReplacement);

// Remove Top Banner Alert
const bannerAlertRegex = /<div className="bg-red-600 border-b border-red-700 shadow-md relative z-50">[\s\S]*?Atenção Clipadores - Pare de pagar mensalidades!\s*<\/div>\s*<\/div>/;
content = content.replace(bannerAlertRegex, "");

// Change the component name
content = content.replace("export default function App() {", "export default function HomeProdutorPT() {");

fs.writeFileSync('src/pages/HomeProdutorPT.tsx', content);
