import { Check, CheckCircle2, ChevronRight, X, Video, AlertCircle, Play } from 'lucide-react';
import { useState } from 'react';

export default function App() {
  const checkoutLink = "https://pay.cakto.com.br/367eedg_954117";
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-indigo-500/30 pt-16">
      {/* Header / Logo */}
      <header className="fixed top-0 inset-x-0 h-16 bg-white/90 backdrop-blur-lg border-b border-gray-200 z-50 flex items-center justify-center md:justify-start">
        <div className="w-full max-w-5xl mx-auto px-4 flex items-center justify-center md:justify-start">
          <div className="flex items-center gap-2 font-black text-xl tracking-tighter text-gray-900">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <Video className="w-5 h-5 text-white" />
            </div>
            CLIPSAAS
          </div>
        </div>
      </header>

      {/* Top Banner Alert */}
      <div className="bg-red-600 border-b border-red-700 shadow-md relative z-50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-center gap-3 text-white text-base md:text-xl font-black text-center uppercase tracking-wide">
          <AlertCircle className="w-6 h-6 sm:w-7 sm:h-7 hidden sm:block animate-pulse" />
          Atenção Clipadores - Pare de pagar mensalidades!
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 py-16 md:py-24 space-y-24">
        
        {/* HERO SECTION */}
        <section className="space-y-12 text-center flex flex-col items-center">
          <div className="space-y-6 max-w-4xl">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight text-gray-900">
              Tenha seu próprio software de cortes com IA por apenas <span className="text-indigo-600">R$ 29,90</span>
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
            
            {!isPlaying && (
              <div 
                onClick={() => setIsPlaying(true)} 
                className="absolute inset-0 z-30 bg-black/40 flex items-center justify-center cursor-pointer group"
              >
                <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:bg-red-500 transition-all shadow-xl shadow-red-600/30">
                  <Play className="w-10 h-10 text-white fill-white ml-2" />
                </div>
              </div>
            )}

            <iframe 
              className={`w-full h-full rounded-[2.2rem] bg-black ${isPlaying ? 'pointer-events-none' : ''}`}
              src={`https://www.youtube.com/embed/Tk3lH5JBorA?controls=0&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3&disablekb=1&fs=0${isPlaying ? '&autoplay=1' : ''}`} 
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
        </section>

        {/* COMPARISON / PROBLEM SECTION */}
        <section className="bg-white rounded-[2rem] p-8 md:p-14 shadow-sm border border-gray-100 space-y-10">
          <div className="text-center space-y-5">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
              Chega de pagar mensalidades
            </h2>
            <p className="text-xl text-gray-600 font-medium">Cancele agora sua assinatura do:</p>
            <div className="flex flex-wrap justify-center items-center gap-3">
              <span className="flex items-center gap-2 bg-red-50 text-red-700 px-5 py-2.5 rounded-full border border-red-100 font-bold text-sm md:text-base">
                <X className="w-5 h-5" /> OPUSCLIP
              </span>
              <span className="flex items-center gap-2 bg-red-50 text-red-700 px-5 py-2.5 rounded-full border border-red-100 font-bold text-sm md:text-base">
                <X className="w-5 h-5" /> REAL OFICIAL
              </span>
              <span className="flex items-center gap-2 bg-gray-100 text-gray-600 px-5 py-2.5 rounded-full border border-gray-200 font-bold text-sm md:text-base">
                <X className="w-5 h-5" /> OU QUALQUER OUTRO!
              </span>
            </div>
          </div>

          <p className="text-center text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto font-medium">
            Receba o código completo (White Label), instale em menos de 5 minutos com a aula passo a passo e seja dono do seu próprio software de cortes automáticos e <strong className="text-indigo-600 underline decoration-indigo-200 underline-offset-4">ILIMITADO!</strong>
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
              A única despesa é sua própria API da OpenAI (Custo: R$0,04 por minuto de vídeo).
            </p>
            <p className="text-indigo-700 font-bold text-lg">
              Você paga apenas pelo que usar!
            </p>
          </div>
        </section>

        {/* MOBILE VIDEO & OWNERSHIP */}
        <section className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8 order-2 lg:order-1 text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight leading-tight">
              Enquanto todo mundo paga mensalidades... você é dono e lucra muito mais.
            </h2>
            <ul className="space-y-5 text-gray-600 text-lg md:text-xl font-medium">
              <li className="flex items-center justify-center lg:justify-start gap-4"><Check className="text-green-500 w-6 h-6 shrink-0" /> Você compra uma única vez.</li>
              <li className="flex items-center justify-center lg:justify-start gap-4"><Check className="text-green-500 w-6 h-6 shrink-0" /> Recebe o código completo.</li>
              <li className="flex items-center justify-center lg:justify-start gap-4"><Check className="text-green-500 w-6 h-6 shrink-0" /> Instala em poucos minutos.</li>
              <li className="flex items-center justify-center lg:justify-start gap-4"><Check className="text-green-500 w-6 h-6 shrink-0" /> Coloca sua própria API.</li>
            </ul>
            <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center lg:text-left shadow-sm">
              <p className="font-bold text-2xl text-green-800">
                Pronto. O software agora é seu!<br/>Para sempre!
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
              <video 
                autoPlay 
                loop 
                muted 
                playsInline 
                className="w-full h-auto aspect-video bg-black object-cover"
                src="https://lcbczyzedluaoxtuajoz.supabase.co/storage/v1/object/public/VIDEOS%20CORTES/VIDEO%20GERANDO%20CORTES%20ANIMACAO%20.mp4"
              ></video>
            </div>
          </div>
        </section>

        {/* USE CASES & FEATURES */}
        <section className="space-y-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              "Use para criar conteúdo.",
              "Use para clientes.",
              "Use na sua agência.",
              "Ou até venda com sua própria marca e cobre assinaturas como eles fazem!"
            ].map((useCase, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center font-bold text-gray-800 text-lg flex items-center justify-center">
                {useCase}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-center">
            <span className="bg-gray-100 text-gray-600 px-6 py-3 rounded-full text-sm font-bold tracking-widest uppercase border border-gray-200">Sem mensalidades</span>
            <span className="bg-gray-100 text-gray-600 px-6 py-3 rounded-full text-sm font-bold tracking-widest uppercase border border-gray-200">Sem limitações</span>
            <span className="bg-gray-100 text-gray-600 px-6 py-3 rounded-full text-sm font-bold tracking-widest uppercase border border-gray-200">Sem depender de nenhuma plataforma</span>
          </div>

          <div className="space-y-10 pt-4">
            <h2 className="text-3xl md:text-5xl font-extrabold text-center text-gray-900 tracking-tight">
              - EDITOR COMPLETO COM LEGENDAS AUTOMÁTICAS
            </h2>
            <div className="w-full max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-black relative">
              {/* Fake Browser Header */}
              <div className="h-10 bg-gray-100 border-b border-gray-200 flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <video 
                autoPlay 
                loop 
                muted 
                playsInline 
                className="w-full h-auto aspect-video bg-black object-cover"
                src="https://lcbczyzedluaoxtuajoz.supabase.co/storage/v1/object/public/VIDEOS%20CORTES/menor%20video%2002%20demo.mp4"
              ></video>
            </div>
          </div>
        </section>

        {/* WHAT YOU GET */}
        <section className="bg-gray-900 text-white rounded-[2.5rem] p-10 md:p-16 border border-gray-800 shadow-xl">
          <h3 className="text-3xl md:text-4xl font-bold mb-12 text-center tracking-tight">O que você recebe:</h3>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6 max-w-4xl mx-auto">
            {[
              "Código-fonte completo do aplicativo",
              "Vídeo ensinando a instalar do zero",
              "Configuração simples em menos de 5 minutos",
              "Uso vitalício",
              "Pode modificar",
              "Pode personalizar",
              "Pode vender como quiser",
              "Funciona em qualquer computador."
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <CheckCircle2 className="w-7 h-7 text-indigo-400 shrink-0" />
                <span className="text-gray-200 font-medium text-lg">{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-12 bg-gray-800/50 p-8 rounded-3xl text-center border border-gray-700 max-w-3xl mx-auto">
            <p className="text-gray-300 text-xl font-medium leading-relaxed">
              Tudo pronto.<br className="hidden md:block"/> Mesmo quem nunca instalou um sistema consegue colocar para funcionar seguindo a aula em minutos!
            </p>
          </div>
        </section>

        {/* PRICING & FINAL CTA */}
        <section className="text-center space-y-10 bg-white p-10 md:p-16 rounded-[2.5rem] border border-gray-100 shadow-2xl max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-3 bg-green-500"></div>
          
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">Oferta Especial</h2>
            <p className="text-red-600 font-bold bg-red-50 inline-block px-5 py-2.5 rounded-full text-base uppercase tracking-wider">
              Em vez de pagar R$ 100,00 TODOS OS MESES por uma assinatura..
            </p>
          </div>

          <div className="py-8 space-y-4">
            <p className="text-gray-400 text-2xl font-bold line-through decoration-gray-300">
              De R$ 297,00 (valor original)
            </p>
            <div className="flex flex-col items-center justify-center">
              <span className="text-gray-500 font-bold uppercase tracking-widest text-lg mb-2">Por apenas</span>
              <span className="text-7xl md:text-9xl font-black text-gray-900 tracking-tighter">
                R$29,90
              </span>
              <span className="bg-green-100 text-green-700 py-1.5 px-5 rounded-full text-sm font-black uppercase tracking-widest mt-6">
                *APENAS HOJE*
              </span>
            </div>
            <p className="text-gray-600 font-bold text-xl pt-6">Pagamento único. Acesso imediato.</p>
          </div>

          <div className="space-y-2 text-gray-500 bg-gray-50 p-6 rounded-2xl border border-gray-100 max-w-2xl mx-auto">
            <p className="text-lg">Sem mensalidades. Sem taxas escondidas.</p>
            <p className="text-gray-900 font-bold text-2xl">Você é dono do software para sempre!</p>
          </div>

          <div className="pt-8 pb-4">
            <a 
              href={checkoutLink}
              className="w-full max-w-md mx-auto block group"
            >
              <button className="w-full relative overflow-hidden bg-green-500 hover:bg-green-600 transition-all active:scale-95 text-white font-black text-2xl py-6 px-8 rounded-2xl shadow-xl shadow-green-500/20 flex items-center justify-center gap-3">
                COMPRAR AGORA
                <ChevronRight className="w-8 h-8 group-hover:translate-x-1 transition-transform" />
              </button>
            </a>
          </div>
          
          <p className="text-sm text-gray-400 font-bold uppercase tracking-widest flex items-center justify-center gap-2">
            Pagamento 100% seguro
          </p>
        </section>

      </main>
    </div>
  );
}
