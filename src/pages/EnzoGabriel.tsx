import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight, 
  Check, 
  X, 
  Flame, 
  Sparkles, 
  Volume2, 
  ShieldCheck, 
  Lock 
} from 'lucide-react';
import CountdownTimer from '../CountdownTimer';
import LazyVideo from '../LazyVideo';

export default function EnzoGabriel() {
  const [checkoutLink, setCheckoutLink] = useState("https://checkout.sellpay.com.br/c/59qn");
  
  // 11 minutes and 45 seconds = 705 seconds
  const DELAY_SECONDS = 11 * 60 + 45; // 705s

  const [isUnlocked, setIsUnlocked] = useState(false);
  const [useBackupVideo, setUseBackupVideo] = useState(false);

  useEffect(() => {
    // Preserve UTMs and tracking parameters directly on checkout links
    try {
      const currentParams = new URLSearchParams(window.location.search);
      const url = new URL("https://checkout.sellpay.com.br/c/59qn");
      currentParams.forEach((val, key) => {
        url.searchParams.set(key, val);
      });
      setCheckoutLink(url.toString());
    } catch (_) {}

    // Check URL parameters or saved state for preview/testing
    const searchParams = new URLSearchParams(window.location.search);
    const hasPreviewParam = 
      searchParams.get('show') === 'true' || 
      searchParams.get('preview') === 'true' || 
      searchParams.get('liberar') === 'true' ||
      searchParams.get('test') === 'true';

    try {
      if (hasPreviewParam || localStorage.getItem('clipshort_enzogabriel_unlocked') === 'true') {
        setIsUnlocked(true);
        return;
      }
    } catch (_) {}

    // Normal visit: timer to unlock
    const timer = setTimeout(() => {
      setIsUnlocked(true);
      try {
        localStorage.setItem('clipshort_enzogabriel_unlocked', 'true');
      } catch (_) {}
    }, DELAY_SECONDS * 1000);

    return () => clearTimeout(timer);
  }, []);

  const scrollToPricing = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    const el = document.getElementById('pricing');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-indigo-500/30">
      {/* Top Banner Alert */}
      <div className="bg-red-600 border-b border-red-700 shadow-md relative z-40">
        <div className="max-w-5xl mx-auto px-4 py-3.5 flex items-center justify-center gap-2 sm:gap-3 text-white text-sm sm:text-base md:text-lg font-black text-center uppercase tracking-wider">
          <Flame className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-300 animate-bounce shrink-0" />
          <span>AULA DISPONÍVEL APENAS ATÉ HOJE</span>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 py-8 md:py-16 space-y-12 md:space-y-16">
        
        {/* VSL HERO SECTION */}
        <section className="space-y-6 md:space-y-8 text-center flex flex-col items-center">
          
          <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-widest border border-red-200 shadow-xs">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping"></span>
            AULA EXCLUSIVA LIBERADA
          </div>

          <div className="space-y-3 sm:space-y-4 max-w-3xl">
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-snug tracking-tight px-2">
              Aprenda Como Fazer uma Renda de <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600">7 a 12k</span> Apenas Postando Vídeos Sem Precisar Aparecer, Gravar ou Saber Editar..
            </h1>
            
            <p className="text-sm sm:text-base md:text-lg text-gray-600 font-medium max-w-2xl mx-auto leading-relaxed px-2">
              Nova IA transforma vídeos longos em vários conteúdos curtos e editados prontos para você postar e receba monetização por views
            </p>
          </div>

          {/* Main 16:9 VSL Video */}
          <div className="w-full max-w-4xl mx-auto aspect-video rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border-4 md:border-8 border-gray-900 bg-black relative">
            {!useBackupVideo ? (
              <iframe 
                className="w-full h-full bg-black"
                src="https://play.tynk.ai/p/f9e8ad88-7e9b-4dc1-ac62-ecd4eee6b45e" 
                title="Aula VSL ClipShort" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            ) : (
              <video 
                controls 
                autoPlay 
                playsInline
                className="w-full h-full bg-black object-contain"
                src="https://lcbczyzedluaoxtuajoz.supabase.co/storage/v1/object/public/VIDEOS%20CORTES/video%2001%20clipsaas.mp4"
              />
            )}
          </div>

          {/* Sound Notification hint & Player switch */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-gray-500 font-bold text-xs sm:text-sm">
            <div className="flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-indigo-600 animate-pulse" />
              <span>Certifique-se de que o som está ligado. Assista com atenção!</span>
            </div>
            <button 
              type="button"
              onClick={() => setUseBackupVideo(!useBackupVideo)}
              className="text-xs text-indigo-600 hover:text-indigo-800 underline font-semibold transition-colors cursor-pointer"
            >
              {useBackupVideo ? "Voltar ao Player Tynk" : "Vídeo não carregou? Clique aqui para o player direto"}
            </button>
          </div>

          {/* Enzo Gabriel Card (Apenas durante o delay - desaparece quando o delay acabar) */}
          {!isUnlocked && (
            <div className="w-full max-w-xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/90 shadow-xl flex flex-col items-center gap-6 text-center mt-3 transition-all animate-fade-in">
              <div className="relative w-full max-w-[280px] sm:max-w-[340px] aspect-square mx-auto">
                <img 
                  src="https://ekfkrwueqwpqakpsrsjt.supabase.co/storage/v1/object/public/imagens%20daniel/enzo.png" 
                  alt="Enzo Gabriel" 
                  className="w-full h-full rounded-2xl sm:rounded-3xl object-cover ring-4 ring-indigo-50 shadow-lg bg-gray-50"
                  loading="eager"
                />
                <span className="absolute -bottom-2 -right-2 bg-green-500 text-white p-2 rounded-full ring-4 ring-white shadow-md">
                  <CheckCircle2 className="w-5 h-5" />
                </span>
              </div>

              <div className="space-y-3 w-full">
                <div className="flex flex-col items-center gap-1.5">
                  <h3 className="text-xl sm:text-2xl font-black text-gray-900">Enzo Gabriel</h3>
                  <a 
                    href="https://instagram.com/eusou.enzogabriel" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
                  >
                    @eusou.enzogabriel
                  </a>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 mt-1">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600" /> +Bilhões de Views
                  </span>
                </div>

                <p className="text-gray-700 text-base sm:text-lg leading-relaxed font-medium pt-2">
                  Fiquei Milionário aos 21, conheci +30 países e aposentei meus pais sem precisar vender nada pra ninguém. Pela primeira vez decidi abrir e mostrar como eu fabrico Bilhões de visualizações todos os anos e coloco milhões no meu bolso com Monetização e Cortes feitos por IA de forma 100% automática. <span className="font-bold text-indigo-600">@eusou.enzogabriel</span>
                </p>
              </div>
            </div>
          )}

          {/* FAST ACTION CTA WHEN UNLOCKED (appears right under the video & bio) */}
          {isUnlocked && (
            <div className="w-full max-w-lg mx-auto pt-2 transition-all duration-700 transform animate-fade-in">
              <a href="#pricing" onClick={scrollToPricing} className="block group cursor-pointer">
                <button className="w-full relative overflow-hidden bg-green-500 hover:bg-green-600 transition-all active:scale-95 text-white font-black text-lg sm:text-xl md:text-2xl py-5 px-6 rounded-2xl shadow-xl shadow-green-500/30 flex items-center justify-center gap-3">
                  QUERO MEU ACESSO POR R$ 47
                  <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7 group-hover:translate-x-1.5 transition-transform" />
                </button>
              </a>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mt-2 flex items-center justify-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-green-600" />
                Acesso Vitalício Imediato • Pagamento Único
              </p>
            </div>
          )}

        </section>

        {/* ========================================================================= */}
        {/* COMPLETE SALES PAGE OF CLIPADORES (Reveals after 11m 45s delay)           */}
        {/* ========================================================================= */}
        {isUnlocked && (
          <div className="space-y-16 md:space-y-24 pt-8 transition-opacity duration-1000 ease-in-out opacity-100">
            
            {/* CLIPADORES SECTION HERO */}
            <section className="space-y-8 md:space-y-10 text-center flex flex-col items-center border-t border-gray-200 pt-12">
              <div className="space-y-3 sm:space-y-4 max-w-3xl">
                <span className="bg-indigo-100 text-indigo-800 px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold tracking-wider uppercase">
                  A Ferramenta Definitiva para Criadores e Clipadores
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-snug tracking-tight text-gray-900 px-2">
                  <span className="text-indigo-600">Seu próprio sistema</span> de cortes com IA, legendas automáticas e edição virais em minutos!
                </h2>
                <p className="text-base sm:text-lg md:text-xl text-gray-600 font-medium">
                  Acesso vitalício à plataforma e uso ilimitado.
                </p>
              </div>

              {/* YouTube / Sleek Modern Vertical Phone Mockup */}
              <div className="w-[260px] sm:w-[280px] aspect-[9/16] rounded-[2.5rem] overflow-hidden shadow-2xl border-[5px] border-gray-900 bg-black relative">
                {/* Dynamic Island / Sleek Pill */}
                <div className="absolute top-2 inset-x-0 flex justify-center z-20 pointer-events-none">
                  <div className="w-16 h-3.5 bg-gray-900 rounded-full"></div>
                </div>

                {/* Transparent overlay over top portion */}
                <div className="absolute top-0 inset-x-0 h-16 z-10 bg-transparent"></div>
                
                <LazyVideo 
                  videoClassName="w-full h-full rounded-[2.2rem] object-cover bg-black"
                  src="https://lcbczyzedluaoxtuajoz.supabase.co/storage/v1/object/public/imagens/clipsaas/formato-virais.mp4" 
                />
              </div>

              <a href="#pricing" onClick={scrollToPricing} className="w-full max-w-md block mx-auto group cursor-pointer">
                <button className="w-full relative overflow-hidden bg-green-500 hover:bg-green-600 transition-all text-white font-black text-xl py-5 px-8 rounded-2xl shadow-xl shadow-green-500/30 flex items-center justify-center gap-3">
                  QUERO ACESSO VITALÍCIO AGORA
                  <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </button>
              </a>

              <p className="text-center text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto font-medium">
                Receba o acesso com instalação simples com IA no seu computador ou VPS em minutos, e garanta seu <strong className="text-indigo-600 underline decoration-indigo-200 underline-offset-4">Acesso vitalício à plataforma e uso ilimitado!</strong>
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto pt-6 w-full">
                {[
                  "Cortes automáticos com IA",
                  "Legendas automáticas",
                  "Uso ilimitado",
                  "Pagamento único, sem mensalidades."
                ].map((benefit, i) => (
                  <div key={i} className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-xs">
                    <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0" />
                    <span className="text-gray-800 font-bold text-base md:text-lg">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-2xl text-center space-y-2 max-w-3xl mx-auto w-full">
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
                  <LazyVideo videoClassName="w-full h-auto aspect-video bg-black object-cover" src="https://lcbczyzedluaoxtuajoz.supabase.co/storage/v1/object/public/imagens/clipsaas/video%20animacao%20clipshort%20gerando%20video.mov" />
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
                    <LazyVideo videoClassName="w-full h-auto max-h-[600px] object-contain" src="https://lcbczyzedluaoxtuajoz.supabase.co/storage/v1/object/public/imagens/clipsaas/formato-virais.mp4" />
                  </div>
                </div>

                {/* Feature 2 */}
                <div className="bg-gray-50 rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
                  <div className="p-6 md:p-8 flex-1">
                    <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-2">Estilos de Legendas</h3>
                    <p className="text-gray-600 font-medium">Legendas prontas, animadas e totalmente editáveis.</p>
                  </div>
                  <div className="bg-black w-full flex items-center justify-center relative overflow-hidden">
                    <LazyVideo videoClassName="w-full h-auto max-h-[600px] object-contain" src="https://lcbczyzedluaoxtuajoz.supabase.co/storage/v1/object/public/imagens/clipsaas/legendas.mp4" />
                  </div>
                </div>

                {/* Feature 3 */}
                <div className="bg-gray-50 rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
                  <div className="p-6 md:p-8 flex-1">
                    <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-2">Headline: Título sobre o vídeo</h3>
                    <p className="text-gray-600 font-medium">Adicione títulos magnéticos e personalizáveis no topo do seu vídeo para prender a atenção.</p>
                  </div>
                  <div className="bg-black w-full flex items-center justify-center relative overflow-hidden">
                    <LazyVideo videoClassName="w-full h-auto max-h-[600px] object-contain" src="https://lcbczyzedluaoxtuajoz.supabase.co/storage/v1/object/public/imagens/clipsaas/headline.mp4" />
                  </div>
                </div>

                {/* Feature 4 */}
                <div className="bg-gray-50 rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
                  <div className="p-6 md:p-8 flex-1">
                    <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-2">Barra de Progresso Fake</h3>
                    <p className="text-gray-600 font-medium">Simulada para aumentar a retenção do seu vídeo (exclusivo).</p>
                  </div>
                  <div className="bg-black w-full flex items-center justify-center relative overflow-hidden">
                    <LazyVideo videoClassName="w-full h-auto max-h-[600px] object-contain" src="https://lcbczyzedluaoxtuajoz.supabase.co/storage/v1/object/public/imagens/clipsaas/barra-progresso.mp4" />
                  </div>
                </div>

                {/* Feature 5 */}
                <div className="bg-gray-50 rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col md:col-span-2 lg:flex-row items-center">
                  <div className="p-6 md:p-12 flex-1 w-full lg:w-1/2">
                    <h3 className="text-2xl md:text-4xl font-black text-gray-900 mb-4">Use pelo celular ou computador</h3>
                    <p className="text-gray-600 font-medium text-lg md:text-xl leading-relaxed">Acesse a plataforma de qualquer dispositivo. Crie, edite e exporte seus vídeos virais com a mesma facilidade tanto no desktop quanto no mobile.</p>
                  </div>
                  <div className="w-full lg:w-1/2 flex items-center justify-center relative overflow-hidden p-6 md:p-8">
                    <img src="https://lcbczyzedluaoxtuajoz.supabase.co/storage/v1/object/public/imagens/clipsaas/clipshort%20mockup1.png" alt="Use pelo celular ou computador" className="w-full h-auto object-contain max-h-[400px] hover:scale-105 transition-transform duration-500" loading="eager" />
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
                  "Acesso vitalício à plataforma",
                  "Instalação simples com IA no seu computador ou VPS em minutos",
                  "Chave API própria",
                  "Uso vitalício",
                  "Funciona no seu computador ou VPS"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <CheckCircle2 className="w-7 h-7 text-indigo-400 shrink-0" />
                    <span className="text-gray-200 font-medium text-lg">{item}</span>
                  </div>
                ))}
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
                      Como Monetizar páginas Facebook, TikTok e canal do YouTube em tempo recorde
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                      Aprenda o método definitivo e as estratégias comprovadas para monetizar suas páginas e canais no Facebook, TikTok e YouTube em tempo recorde.
                    </p>
                  </div>
                  <div className="flex justify-center items-center pt-2">
                    <img 
                      src="https://ekfkrwueqwpqakpsrsjt.supabase.co/storage/v1/object/public/imagens%20daniel/capa2.%20bonus.png" 
                      alt="Bônus 1 - Como Monetizar páginas Facebook, TikTok e canal do YouTube em tempo recorde" 
                      className="w-full max-h-[350px] object-contain rounded-2xl shadow-md border border-gray-100"
                      loading="eager"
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
                      Guia Completo: Como ganhar dinheiro com cortes virais
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                      Aprenda todas as formas de lucrar usando a plataforma de cortes e potencialize seus ganhos na internet.
                    </p>
                  </div>
                  <div className="flex justify-center items-center pt-2">
                    <img 
                      src="https://ekfkrwueqwpqakpsrsjt.supabase.co/storage/v1/object/public/imagens%20daniel/capa1bonus%20como%20ganhar.png" 
                      alt="Bônus 2 - Guia Completo Como Ganhar Dinheiro com Cortes" 
                      className="w-full max-h-[350px] object-contain rounded-2xl shadow-md border border-gray-100"
                      loading="eager"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* PRICING & FINAL CTA - R$ 47,00 */}
            <section id="pricing" className="scroll-mt-24 sm:scroll-mt-28 text-center space-y-4 sm:space-y-6 md:space-y-8 bg-white p-5 sm:p-8 md:p-12 rounded-[2rem] sm:rounded-[2.5rem] border border-gray-100 shadow-xl sm:shadow-2xl max-w-2xl mx-auto relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-2 sm:h-3 bg-green-500"></div>
              
              <div className="space-y-1 sm:space-y-2 md:space-y-4 pt-1 sm:pt-2">
                <h2 className="text-[1.75rem] sm:text-3xl md:text-4xl font-black text-gray-900 tracking-tight leading-none">
                  Acesso vitalício à plataforma e uso ilimitado.
                </h2>
              </div>

              <div className="py-2 space-y-3 sm:space-y-4 max-w-sm mx-auto">
                <div className="bg-gray-100 text-gray-800 font-bold px-4 py-3 sm:px-5 sm:py-3.5 rounded-xl text-base sm:text-lg md:text-xl border border-gray-200 shadow-sm">
                  Lote anterior: <span className="line-through text-red-500 font-medium">R$ 37,00</span> <span className="text-gray-500 text-sm md:text-base">(Encerrado)</span>
                </div>
                
                <div className="flex flex-col items-center justify-center pt-1 sm:pt-2">
                  <span className="text-gray-500 font-bold uppercase tracking-widest text-[10px] sm:text-xs md:text-sm mb-0.5 sm:mb-1">Lote Especial</span>
                  <span className="text-[4rem] sm:text-6xl md:text-8xl font-black text-gray-900 tracking-tighter leading-none">
                    R$47<span className="text-2xl sm:text-3xl md:text-5xl text-gray-400">,00</span>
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
                
                <h4 className="text-2xl md:text-3xl font-black text-white pt-2">SEU PRÓPRIO CLIPSHORT:</h4>
                
                <div className="flex flex-col items-center justify-center gap-2 text-white">
                  <div className="text-center bg-white/10 p-4 rounded-2xl border border-white/10 w-full">
                    <span className="text-4xl md:text-5xl font-black text-green-400 tracking-tighter">R$ 47,00</span>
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
                    COMPRAR AGORA POR R$ 47,00
                    <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 group-hover:translate-x-1 transition-transform" />
                  </button>
                </a>
              </div>
              
              <p className="text-[10px] sm:text-xs text-gray-400 font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4 text-green-500" />
                Pagamento 100% seguro & Entrega Imediata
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
                  <p className="text-gray-600 mt-2 font-medium">Sim. Você paga uma única vez (R$ 47,00) e mantém o acesso à plataforma conforme as condições da oferta, sem mensalidades recorrentes.</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <h4 className="font-bold text-gray-900 text-lg">Preciso instalar algum programa?</h4>
                  <p className="text-gray-600 mt-2 font-medium">A instalação é simples com IA no seu computador ou VPS em minutos, com passo a passo prático e suporte.</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <h4 className="font-bold text-gray-900 text-lg">Posso editar os cortes gerados?</h4>
                  <p className="text-gray-600 mt-2 font-medium">Sim. Você pode ajustar seus cortes e personalizar o conteúdo antes de publicar.</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <h4 className="font-bold text-gray-900 text-lg">Como vou receber acesso?</h4>
                  <p className="text-gray-600 mt-2 font-medium">Você receberá no seu e-mail o link de acesso, login e instruções para entrar na plataforma.</p>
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

          </div>
        )}

      </main>

      {/* Floating preview toggle for testing */}
      <div className="fixed bottom-3 right-3 z-50">
        <button
          type="button"
          onClick={() => {
            const next = !isUnlocked;
            setIsUnlocked(next);
            try {
              if (next) localStorage.setItem('clipshort_enzogabriel_unlocked', 'true');
              else localStorage.removeItem('clipshort_enzogabriel_unlocked');
            } catch (_) {}
          }}
          className="bg-gray-900/85 hover:bg-black text-white text-[11px] font-bold px-3 py-1.5 rounded-full shadow-lg backdrop-blur-sm border border-white/20 transition-all opacity-75 hover:opacity-100 cursor-pointer flex items-center gap-1.5"
        >
          <span>{isUnlocked ? "👁️ Ocultar Oferta / Modo Vídeo" : "👁️ Ver Bônus e Oferta Completa"}</span>
        </button>
      </div>
    </div>
  );
}
