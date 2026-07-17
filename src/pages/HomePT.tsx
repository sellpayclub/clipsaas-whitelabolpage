import { CheckCircle2, Play, AlertCircle, Sparkles, ChevronRight, Share2, MousePointerClick, Zap, Star, X, Check, Video } from 'lucide-react';
import CountdownTimer from '../CountdownTimer';
import LazyVideo from '../LazyVideo';

export default function App() {
  const checkoutLink = "https://pay.lowify.com.br/checkout.php?product_id=kZEZcb";

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-indigo-500/30 pt-20 sm:pt-24">
      {/* Header / Logo */}
      <header className="fixed top-0 inset-x-0 h-20 sm:h-24 bg-white/90 backdrop-blur-lg border-b border-gray-200 z-50 flex items-center justify-center md:justify-start">
        <div className="w-full max-w-5xl mx-auto px-4 flex items-center justify-center md:justify-start">
          <img 
            fetchPriority="high"
            src="https://s3.talitapaixao.com/typebot/public/workspaces/cmr6myovi00001dnqy3r2x68x/typebots/cmrbdsbgy00051dnqxuoll93l/blocks/jg1lo0122z7g4l6ort43kbqz?v=1783473154163" 
            alt="Logo CLIPSAAS" 
            className="h-16 sm:h-16 md:h-16 object-contain drop-shadow-[0_2px_15px_rgba(0,0,0,1)]"
          />
        </div>
      </header>

      {/* Top Banner Alert */}
      <div className="bg-red-600 border-b border-red-700 shadow-md relative z-50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-center gap-3 text-white text-base md:text-xl font-black text-center uppercase tracking-wide">
          <AlertCircle className="w-6 h-6 sm:w-7 sm:h-7 hidden sm:block animate-pulse" />
          Atenção Clipadores - Pare de pagar mensalidades!
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 py-12 md:py-24 space-y-16 md:space-y-24">
        
        {/* HERO SECTION */}
        <section className="space-y-10 md:space-y-12 text-center flex flex-col items-center">
          <div className="space-y-4 md:space-y-6 max-w-4xl">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-[1.15] tracking-tight text-gray-900 px-2">
              Acesso vitalício à plataforma e uso ilimitado.
            </h1>
            <p className="text-lg md:text-2xl text-gray-600 font-medium">
              (pagamento único e vitalício)
            </p>
          </div>

          {/* YouTube Video (Mobile/Vertical Format) */}
          <div className="w-[90vw] sm:w-[380px] max-w-[420px] aspect-[9/16] rounded-[3rem] overflow-hidden shadow-2xl border-[10px] sm:border-[12px] border-gray-900 bg-gray-900 relative">
            {/* Fake Notch */}
            <div className="absolute top-0 inset-x-0 h-7 sm:h-8 flex justify-center z-20 pointer-events-none">
              <div className="w-32 sm:w-40 h-7 sm:h-8 bg-gray-900 rounded-b-3xl"></div>
            </div>

            {/* Transparent overlay over the top portion to prevent clicking on channel name/title */}
            <div className="absolute top-0 inset-x-0 h-24 z-10 bg-transparent"></div>
            
            <iframe 
              className="w-full h-full rounded-[2.2rem] bg-black"
              src="https://play.tynk.ai/p/06aad184-7b69-4b58-bcb2-c835dfd9de90" 
              title="Demonstração do Software" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>

          <a href={checkoutLink} onClick={() => import('../pixel').then(({ trackPixelEvent }) => trackPixelEvent('InitiateCheckout'))} className="w-full max-w-md block mx-auto group">
            <button className="w-full relative overflow-hidden bg-green-500 hover:bg-green-600 transition-all text-white font-black text-xl py-5 px-8 rounded-2xl shadow-xl shadow-green-500/30 flex items-center justify-center gap-3">
              QUERO ACESSO VITALÍCIO AGORA
              <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </a>
        </section>

        {/* COMPARISON / PROBLEM SECTION */}
        <section className="bg-white rounded-[2rem] p-6 sm:p-8 md:p-14 shadow-sm border border-gray-100 space-y-8 md:space-y-10">
          <div className="text-center space-y-4 md:space-y-5">
            <h2 className="text-[1.75rem] md:text-4xl font-bold text-gray-900 tracking-tight leading-tight">
              Chega de pagar mensalidades
            </h2>
            <p className="text-xl text-gray-600 font-medium">Cancele agora sua assinatura do:</p>
            <div className="flex flex-wrap justify-center items-center gap-3">
              <span className="flex items-center gap-2 bg-red-50 text-red-700 px-5 py-2.5 rounded-full border border-red-100 font-bold text-sm md:text-base">
                <X className="w-5 h-5" /> OPUSCLIP
              </span>
              <span className="flex items-center gap-2 bg-red-50 text-red-700 px-5 py-2.5 rounded-full border border-red-100 font-bold text-sm md:text-base">
                <X className="w-5 h-5" /> OUTRAS PLATAFORMAS
              </span>
              <span className="flex items-center gap-2 bg-gray-100 text-gray-600 px-5 py-2.5 rounded-full border border-gray-200 font-bold text-sm md:text-base">
                <X className="w-5 h-5" /> OU QUALQUER OUTRO!
              </span>
            </div>
          </div>

          <p className="text-center text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto font-medium">
            Receba o acesso online imediato, 100% pronto para uso sem precisar instalar nada, e garanta seu <strong className="text-indigo-600 underline decoration-indigo-200 underline-offset-4">Acesso vitalício à plataforma e uso ilimitado!</strong>
          </p>
          
          <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto pt-6">
            {[
              "Cortes automáticos com IA",
              "Legendas automáticas",
              "Uso ilimitado",
              "Pagamento único, sem mensalidades."
            ].map((benefit, i) => (
              <div key={i} className="flex items-center gap-4 bg-gray-50 p-5 rounded-2xl border border-gray-100">
                <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0" />
                <span className="text-gray-800 font-bold text-base md:text-lg">{benefit}</span>
              </div>
            ))}
          </div>

          <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-2xl text-center space-y-2 max-w-3xl mx-auto">
            <p className="text-indigo-800 font-medium">
              Acesso online liberado na hora! Você também pode colocar sua própria chave API para uso em escala.
            </p>
            <p className="text-indigo-700 font-bold text-lg">
              Sem limites, sem surpresas!
            </p>
          </div>
        </section>

        {/* COMPARISON TABLE - HOW COMPETITORS PROFIT */}
        <section className="bg-gray-900 rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-8 md:p-14 shadow-2xl border border-gray-800 space-y-10 md:space-y-12 relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-2 bg-indigo-500"></div>
          
          <div className="text-center space-y-5 md:space-y-6 relative z-10">
            <h2 className="text-[1.75rem] leading-tight md:text-5xl font-black text-white tracking-tight">
              Veja como os <span className="text-red-400">Concorrentes Lucram:</span>
            </h2>
            <div className="bg-gray-800/80 inline-block px-5 sm:px-6 md:px-10 py-5 rounded-2xl border border-gray-700 max-w-3xl mx-auto shadow-inner">
              <p className="text-lg md:text-xl text-gray-300 font-medium leading-relaxed">
                Custo ORIGINAL de API de vídeo: <strong className="text-white bg-indigo-500/20 px-2 py-1 rounded">MENOS DE 1 CENTAVO POR MINUTO.</strong><br/>
                <span className="text-red-400 font-black mt-3 block text-xl md:text-2xl">Eles cobram mensalidades recorrentes que se acumulam ao longo do tempo.</span>
              </p>
            </div>
          </div>

          <div className="space-y-8 relative z-10">
            <h3 className="text-2xl font-black text-center text-gray-500 tracking-widest uppercase">Compare:</h3>
            
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {/* Competitor 1 */}
              <div className="bg-red-950/30 border border-red-500/20 rounded-3xl p-8 text-center space-y-5 transition-transform hover:-translate-y-1">
                <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto">
                  <X className="w-8 h-8 text-red-500" />
                </div>
                <div>
                  <h4 className="text-2xl font-black text-white mb-1">CONCORRENTES</h4>
                  <p className="text-red-400 font-black text-3xl">R$99,90<span className="text-lg font-bold text-red-400/70">/mês</span></p>
                </div>
                <div className="bg-red-500/10 text-red-300 py-3 px-4 rounded-xl font-bold text-sm border border-red-500/20">
                  Uso Limitado - 16 Horas de Vídeo/Mês
                </div>
              </div>

              {/* Competitor 2 */}
              <div className="bg-red-950/30 border border-red-500/20 rounded-3xl p-8 text-center space-y-5 transition-transform hover:-translate-y-1">
                <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto">
                  <X className="w-8 h-8 text-red-500" />
                </div>
                <div>
                  <h4 className="text-2xl font-black text-white mb-1">OPUSCLIP</h4>
                  <p className="text-red-400 font-black text-3xl">$ 29 USD<span className="text-lg font-bold text-red-400/70">/mês</span></p>
                </div>
                <div className="bg-red-500/10 text-red-300 py-3 px-4 rounded-xl font-bold text-sm border border-red-500/20">
                  Uso Limitado a 300 Minutos/Mês
                </div>
              </div>

              {/* Competitor 3 */}
              <div className="bg-gray-800/50 border border-gray-700 rounded-3xl p-8 text-center space-y-5 flex flex-col justify-center transition-transform hover:-translate-y-1">
                 <div className="w-16 h-16 bg-gray-700/50 rounded-full flex items-center justify-center mx-auto">
                  <X className="w-8 h-8 text-gray-400" />
                </div>
                <div>
                  <h4 className="text-2xl font-black text-gray-300 mb-3">OUTRAS</h4>
                  <p className="text-gray-400 font-bold text-sm uppercase tracking-wide">TODAS LIMITADAS E COBRAM MENSALIDADES!</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MOBILE VIDEO & OWNERSHIP */}
        <section className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="space-y-6 md:space-y-8 order-2 lg:order-1 text-center lg:text-left">
            <h2 className="text-[1.75rem] md:text-4xl font-bold text-gray-900 tracking-tight leading-tight">
              Esqueça as mensalidades recorrentes... tenha acesso à sua própria ferramenta de cortes.
            </h2>
            <ul className="space-y-5 text-gray-600 text-lg md:text-xl font-medium">
              <li className="flex items-center justify-center lg:justify-start gap-4"><Check className="text-green-500 w-6 h-6 shrink-0" /> Você compra uma única vez.</li>
              <li className="flex items-center justify-center lg:justify-start gap-4"><Check className="text-green-500 w-6 h-6 shrink-0" /> Acesso online imediato.</li>
              <li className="flex items-center justify-center lg:justify-start gap-4"><Check className="text-green-500 w-6 h-6 shrink-0" /> Sem configurações técnicas.</li>
              <li className="flex items-center justify-center lg:justify-start gap-4"><Check className="text-green-500 w-6 h-6 shrink-0" /> Sua própria API.</li>
            </ul>
            <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center lg:text-left shadow-sm">
              <p className="font-bold text-2xl text-green-800">
                Pronto. Seu acesso é vitalício e ilimitado!<br/>Para sempre!
              </p>
            </div>
          </div>

          <div className="order-1 lg:order-2 flex justify-center w-full">
            {/* Desktop Mockup */}
            <div className="w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-black relative">
              {/* Fake Browser Header */}
              <div className="h-10 bg-gray-100 border-b border-gray-200 flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <LazyVideo videoClassName="w-full h-auto aspect-video bg-black object-cover" src="https://lfrzmaacaxvzjbyqhvuf.supabase.co/storage/v1/object/public/videos/clips.mp4" />
            </div>
          </div>
        </section>

        {/* USE CASES & FEATURES */}
        <section className="space-y-12 md:space-y-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {[
              "Use no Celular e também Computador.",
              "Use para criar conteúdo.",
              "Use para clientes.",
              "Use na sua agência."
            ].map((useCase, i) => (
              <div key={i} className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 text-center font-bold text-gray-800 text-base md:text-lg flex items-center justify-center">
                {useCase}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-center">
            <span className="bg-gray-100 text-gray-600 px-6 py-3 rounded-full text-sm font-bold tracking-widest uppercase border border-gray-200">Sem mensalidades</span>
            <span className="bg-gray-100 text-gray-600 px-6 py-3 rounded-full text-sm font-bold tracking-widest uppercase border border-gray-200">Sem limitações</span>
            <span className="bg-gray-100 text-gray-600 px-6 py-3 rounded-full text-sm font-bold tracking-widest uppercase border border-gray-200">Sem depender de nenhuma plataforma</span>
          </div>


        </section>

        {/* FUNCIONALIDADES */}
        <section className="bg-white rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-10 md:p-14 border border-gray-100 shadow-xl space-y-10 md:space-y-12">
          <div className="text-center space-y-4 md:space-y-6">
            <h2 className="text-[2rem] md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
              Funcionalidades <span className="text-indigo-600">Premium</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 font-bold uppercase tracking-wide bg-indigo-50 text-indigo-700 py-2 px-6 rounded-full inline-block">
              Atualizamos novas funções todos os meses!
            </p>
          </div>
          

          <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto mb-10">
            {/* Feature 1 */}
            <div className="bg-gray-50 rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
              <div className="p-6 md:p-8 flex-1">
                <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-2">Formatos Populares</h3>
                <p className="text-gray-600 font-medium">Templates e formatos editáveis populares (tela dividida, estilo choquei, etc).</p>
              </div>
              <div className="bg-black w-full flex items-center justify-center relative overflow-hidden">
                <LazyVideo videoClassName="w-full h-auto max-h-[600px] object-contain" src="https://lvioaotwjwfgaqomsshi.supabase.co/storage/v1/object/public/videos/demo%201%20formatos%20virais.mp4" />
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-gray-50 rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
              <div className="p-6 md:p-8 flex-1">
                <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-2">Estilos de Legendas</h3>
                <p className="text-gray-600 font-medium">Legendas prontas, animadas e totalmente editáveis.</p>
              </div>
              <div className="bg-black w-full flex items-center justify-center relative overflow-hidden">
                <LazyVideo videoClassName="w-full h-auto max-h-[600px] object-contain" src="https://lvioaotwjwfgaqomsshi.supabase.co/storage/v1/object/public/videos/5demo.mov" />
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-gray-50 rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
              <div className="p-6 md:p-8 flex-1">
                <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-2">Headline: Título sobre o vídeo</h3>
                <p className="text-gray-600 font-medium">Adicione títulos magnéticos e personalizáveis no topo do seu vídeo para prender a atenção.</p>
              </div>
              <div className="bg-black w-full flex items-center justify-center relative overflow-hidden">
                <LazyVideo videoClassName="w-full h-auto max-h-[600px] object-contain" src="https://lvioaotwjwfgaqomsshi.supabase.co/storage/v1/object/public/videos/2demo%20headline%20titulo.mov" />
              </div>
            </div>

            {/* Feature 4 */}
            <div className="bg-gray-50 rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
              <div className="p-6 md:p-8 flex-1">
                <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-2">Barra de Progresso Fake</h3>
                <p className="text-gray-600 font-medium">Simulada para aumentar a retenção do seu vídeo (exclusivo).</p>
              </div>
              <div className="bg-black w-full flex items-center justify-center relative overflow-hidden">
                <LazyVideo videoClassName="w-full h-auto max-h-[600px] object-contain" src="https://lvioaotwjwfgaqomsshi.supabase.co/storage/v1/object/public/videos/demo%20barra%20progresso.mp4" />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 md:gap-6 max-w-5xl mx-auto">
            {[
              "Legendas — transcrever e exportar o vídeo inteiro legendado",
              "Cortes inteligentes — detectar trechos curtos e interessantes de vídeos longos",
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
          </div>
        </section>

        {/* WHAT YOU GET */}
        <section className="bg-gray-900 text-white rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-10 md:p-16 border border-gray-800 shadow-xl">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 md:mb-12 text-center tracking-tight">O que você recebe:</h3>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4 sm:gap-y-6 max-w-4xl mx-auto">
            {[
              "Acesso ONLINE imediato e vitalício à plataforma",
              "Não precisa de VPS ou instalação, já está pronto para uso",
              "Chave API própria",
              "Uso vitalício",
              "Funciona em qualquer computador ou celular"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <CheckCircle2 className="w-7 h-7 text-indigo-400 shrink-0" />
                <span className="text-gray-200 font-medium text-lg">{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-10 md:mt-12 bg-gray-800/50 p-6 md:p-8 rounded-3xl text-center border border-gray-700 max-w-3xl mx-auto">
            <p className="text-gray-300 text-lg md:text-xl font-medium leading-relaxed">
              Tudo pronto.<br className="hidden md:block"/> Sem códigos, sem configurações complicadas, sem precisar instalar nada ou alugar VPS!
              <span className="text-indigo-400 mt-3 md:mt-2 block text-base md:text-lg font-bold">Você receberá o acesso direto ao sistema online no seu e-mail, pronto para usar na mesma hora!</span>
            </p>
          </div>
        </section>

        {/* CORTES COM POTENCIAL */}
        <section className="space-y-8 md:space-y-12 max-w-5xl mx-auto py-8">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
              Cortes com potencial
            </h2>
            <p className="text-lg md:text-xl text-gray-600 font-medium max-w-2xl mx-auto">
              Viralize com cortes inteligentes.<br/>
              Nossa IA é treinada para detectar cenas:
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow text-left">
              <span className="text-4xl font-black text-indigo-100 mb-2 block">1</span>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Viral</h3>
              <p className="text-gray-600">Procurando ganchos fortes, apelo amplo e emocional.</p>
            </div>
            
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow text-left">
              <span className="text-4xl font-black text-indigo-100 mb-2 block">2</span>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Polêmicos</h3>
              <p className="text-gray-600">Buscando opiniões fortes que geram debates e engajamento.</p>
            </div>
            
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow text-left">
              <span className="text-4xl font-black text-indigo-100 mb-2 block">3</span>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Engraçados</h3>
              <p className="text-gray-600">Com humor e piadas que tornam o conteúdo mais compartilhável.</p>
            </div>
            
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow text-left">
              <span className="text-4xl font-black text-indigo-100 mb-2 block">4</span>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Conteúdo valioso</h3>
              <p className="text-gray-600">Buscando cortes educativos e dicas práticas.</p>
            </div>
            
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow text-left">
              <span className="text-4xl font-black text-indigo-100 mb-2 block">5</span>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Inspirador</h3>
              <p className="text-gray-600">Cortes motivacionais e inspiracionais.</p>
            </div>
            
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow text-left">
              <span className="text-4xl font-black text-indigo-100 mb-2 block">6</span>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Choque</h3>
              <p className="text-gray-600">Fatos surpreendentes e chocantes que prendem atenção.</p>
            </div>
          </div>
        </section>

        {/* BÔNUS EXCLUSIVOS */}
        <section className="space-y-8 md:space-y-12">
          <div className="text-center space-y-4">
            <span className="bg-indigo-100 text-indigo-800 px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold tracking-wider uppercase">
              Oferta Especial por Tempo Limitado
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
              BÔNUS ESPECIAIS INCLUSOS
            </h2>
            <p className="text-lg md:text-xl text-gray-600 font-medium max-w-2xl mx-auto">
              Ao garantir o seu acesso hoje, você também recebe inteiramente grátis estes dois bônus exclusivos para acelerar seus resultados:
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Bônus 1 */}
            <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-lg flex flex-col justify-between space-y-6 hover:shadow-xl transition-all duration-300">
              <div className="space-y-4">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider">
                  Bônus 01 - Grátis
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-gray-950 leading-tight">
                  Masterclass: "Como Faturar até R$ 30.000,00 por mês com uma Agencia de CORTES virais"
                </h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  Aprenda o passo a passo definitivo, do absoluto zero até o seu primeiro cliente, para montar uma agência lucrativa de cortes.
                </p>
              </div>
              <div className="flex justify-center items-center pt-2">
                <img 
                  loading="lazy" decoding="async"
                  src="https://lcbczyzedluaoxtuajoz.supabase.co/storage/v1/object/public/imagens/bonus%201%20capa.png" 
                  alt="Bônus 1 Capa" 
                  className="w-full max-h-[350px] object-contain rounded-2xl shadow-md border border-gray-100"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Bônus 2 */}
            <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-lg flex flex-col justify-between space-y-6 hover:shadow-xl transition-all duration-300">
              <div className="space-y-4">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider">
                  Bônus 02 - Grátis
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-gray-950 leading-tight">
                  Como ganhar dinheiro com cortes virais
                </h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  Aprenda todas as formas de lucrar usando a plataforma de cortes e potencialize seus ganhos na internet.
                </p>
              </div>
              <div className="flex justify-center items-center pt-2">
                <img 
                  loading="lazy" decoding="async"
                  src="https://lcbczyzedluaoxtuajoz.supabase.co/storage/v1/object/public/imagens/bonus2.png" 
                  alt="Bônus 2 Capa" 
                  className="w-full max-h-[350px] object-contain rounded-2xl shadow-md border border-gray-100"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </section>

        {/* PRICING & FINAL CTA */}
        <section className="text-center space-y-4 sm:space-y-6 md:space-y-8 bg-white p-5 sm:p-8 md:p-12 rounded-[2rem] sm:rounded-[2.5rem] border border-gray-100 shadow-xl sm:shadow-2xl max-w-2xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-2 sm:h-3 bg-green-500"></div>
          
          <div className="space-y-1 sm:space-y-2 md:space-y-4 pt-1 sm:pt-2">
            <h2 className="text-[1.75rem] sm:text-3xl md:text-4xl font-black text-gray-900 tracking-tight leading-none">Acesso vitalício à plataforma e uso ilimitado.</h2>
          </div>

          <div className="py-2 space-y-3 sm:space-y-4 max-w-sm mx-auto">
            <div className="bg-gray-100 text-gray-800 font-bold px-4 py-3 sm:px-5 sm:py-3.5 rounded-xl text-base sm:text-lg md:text-xl border border-gray-200 shadow-sm">
              Lote anterior: <span className="line-through text-red-500 font-medium">R$ 37,00</span> <span className="text-gray-500 text-sm md:text-base">(Encerrado)</span>
            </div>
            
            <div className="flex flex-col items-center justify-center pt-1 sm:pt-2">
              <span className="text-gray-500 font-bold uppercase tracking-widest text-[10px] sm:text-xs md:text-sm mb-0.5 sm:mb-1">Lote Atual</span>
              <span className="text-[4rem] sm:text-6xl md:text-8xl font-black text-gray-900 tracking-tighter leading-none">
                R$97<span className="text-2xl sm:text-3xl md:text-5xl text-gray-400">,00</span>
              </span>
            </div>
            
            <CountdownTimer />
            
            <p className="text-gray-600 font-bold text-sm sm:text-base md:text-lg pt-2 sm:pt-4">Pagamento único. Acesso imediato.</p>
          </div>

          <div className="bg-gradient-to-b from-indigo-600 to-indigo-900 rounded-[1.5rem] p-6 md:p-8 max-w-full mx-auto text-center space-y-6 shadow-2xl border-2 border-indigo-400/50 relative mt-6 mb-8">
            <div className="absolute -top-4 inset-x-0 flex justify-center">
              <span className="bg-green-400 text-green-950 font-black text-xs uppercase tracking-widest py-1.5 px-4 rounded-full shadow-lg border border-green-300">
                A Melhor Escolha
              </span>
            </div>
            
            <h4 className="text-2xl md:text-3xl font-black text-white pt-2">SEU PRÓPRIO CLIPSAAS:</h4>
            
            <div className="flex flex-col items-center justify-center gap-2 text-white">
              <div className="text-center bg-white/10 p-4 rounded-2xl border border-white/10 w-full">
                <span className="text-4xl md:text-5xl font-black text-green-400 tracking-tighter">R$ 97,00</span>
                <p className="font-bold text-indigo-200 mt-1 uppercase tracking-widest text-xs">(Pagamento Único)</p>
              </div>
            </div>
            
            <div className="bg-indigo-950/60 p-4 rounded-xl border border-indigo-500/30">
              <p className="text-indigo-100 font-medium text-sm md:text-base">
                Custo de API OpenAI. <strong className="text-white">Você integra diretamente com as plataformas, reduzindo custos intermediários.</strong>
              </p>
            </div>
          </div>

          <div className="pt-2 pb-1 sm:pb-2">
            <a 
              href={checkoutLink}
              onClick={() => import('../pixel').then(({ trackPixelEvent }) => trackPixelEvent('InitiateCheckout'))}
              className="w-full mx-auto block group"
            >
              <button className="w-full relative overflow-hidden bg-green-500 hover:bg-green-600 transition-all active:scale-95 text-white font-black text-lg sm:text-xl md:text-2xl py-3.5 sm:py-4 md:py-5 px-4 sm:px-6 rounded-xl sm:rounded-2xl shadow-xl shadow-green-500/20 flex items-center justify-center gap-2">
                COMPRAR AGORA
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 group-hover:translate-x-1 transition-transform" />
              </button>
            </a>
          </div>
          
          <p className="text-[10px] sm:text-xs text-gray-400 font-bold uppercase tracking-widest flex items-center justify-center gap-2">
            Pagamento 100% seguro
          </p>
        </section>

        {/* FAQ */}
        <section className="max-w-3xl mx-auto py-12 md:py-20 space-y-8 px-4">
          <div className="text-center">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight">
              Dúvidas frequentes
            </h2>
          </div>
          <div className="space-y-4 text-left">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h4 className="font-bold text-gray-900 text-lg">O acesso é realmente vitalício?</h4>
              <p className="text-gray-600 mt-2 font-medium">Sim. Você paga uma única vez e mantém o acesso à plataforma conforme as condições da oferta.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h4 className="font-bold text-gray-900 text-lg">Preciso instalar algum programa?</h4>
              <p className="text-gray-600 mt-2 font-medium">Não. O ClipSaaS funciona online, direto do navegador, no computador ou celular.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h4 className="font-bold text-gray-900 text-lg">Posso editar os cortes gerados?</h4>
              <p className="text-gray-600 mt-2 font-medium">Sim. Você pode ajustar seus cortes e personalizar o conteúdo antes de publicar.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h4 className="font-bold text-gray-900 text-lg">Como vou receber acesso?</h4>
              <p className="text-gray-600 mt-2 font-medium">Você receberá no seu e-mail o link de acesso, login e senha para entrar na plataforma.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h4 className="font-bold text-gray-900 text-lg">Tem suporte?</h4>
              <p className="text-gray-600 mt-2 font-medium">Sim. Você conta com suporte pelo WhatsApp e também dentro da plataforma.</p>
            </div>
          </div>
        </section>

        <footer className="mt-16 pb-12 text-center text-gray-400 text-xs max-w-4xl mx-auto px-4 space-y-4">
          <p className="font-medium leading-relaxed">
            Aviso Legal: Nenhuma informação contida neste produto deve ser interpretada como uma afirmação da obtenção de resultados garantidos ou promessa de ganhos financeiros. Qualquer referência ao desempenho de uma estratégia abordada no conteúdo não é, e não deve ser interpretada como uma recomendação ou como garantia de qualquer resultado específico. Os resultados reais podem variar amplamente de pessoa para pessoa com base no esforço, dedicação e diversos outros fatores externos. Este site não é um esquema de enriquecimento rápido.
          </p>
          <div className="flex items-center justify-center gap-4 pt-4 border-t border-gray-100 mt-6">
            <a href="#" className="hover:text-gray-600 transition-colors">Termos de Uso</a>
            <span>|</span>
            <a href="#" className="hover:text-gray-600 transition-colors">Políticas de Privacidade</a>
          </div>
        </footer>

      </main>
    </div>
  );
}
