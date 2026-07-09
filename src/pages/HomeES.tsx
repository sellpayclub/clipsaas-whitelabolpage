import { Check, CheckCircle2, ChevronRight, X, Video, AlertCircle } from 'lucide-react';

export default function HomeES() {
  const checkoutLink = "https://pay.kiwify.com/ibfXqSJ";

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-indigo-500/30 pt-20 sm:pt-24">
      {/* Header / Logo */}
      <header className="fixed top-0 inset-x-0 h-20 sm:h-24 bg-white/90 backdrop-blur-lg border-b border-gray-200 z-50 flex items-center justify-center md:justify-start">
        <div className="w-full max-w-5xl mx-auto px-4 flex items-center justify-center md:justify-start">
          <img 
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
          ¡Atención Clippers - Dejen de pagar mensualidades!
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 py-12 md:py-24 space-y-16 md:space-y-24">
        
        {/* HERO SECTION */}
        <section className="space-y-10 md:space-y-12 text-center flex flex-col items-center">
          <div className="space-y-4 md:space-y-6 max-w-4xl">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-[1.15] tracking-tight text-gray-900 px-2">
              Obtén tu propio software de clips con IA por solo <span className="text-indigo-600">R$ 37,00</span>
            </h1>
            <p className="text-lg md:text-2xl text-gray-600 font-medium">
              (pago único de por vida)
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

          <a href={checkoutLink} className="w-full max-w-md block mx-auto group">
            <button className="w-full relative overflow-hidden bg-green-500 hover:bg-green-600 transition-all text-white font-black text-xl py-5 px-8 rounded-2xl shadow-xl shadow-green-500/30 flex items-center justify-center gap-3">
              QUIERO MI SOFTWARE DE POR VIDA
              <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </a>
        </section>

        {/* COMPARISON / PROBLEM SECTION */}
        <section className="bg-white rounded-[2rem] p-6 sm:p-8 md:p-14 shadow-sm border border-gray-100 space-y-8 md:space-y-10">
          <div className="text-center space-y-4 md:space-y-5">
            <h2 className="text-[1.75rem] md:text-4xl font-bold text-gray-900 tracking-tight leading-tight">
              Basta de pagar mensualidades
            </h2>
            <p className="text-xl text-gray-600 font-medium">Cancela ahora tu suscripción de:</p>
            <div className="flex flex-wrap justify-center items-center gap-3">
              <span className="flex items-center gap-2 bg-red-50 text-red-700 px-5 py-2.5 rounded-full border border-red-100 font-bold text-sm md:text-base">
                <X className="w-5 h-5" /> OPUSCLIP
              </span>
              <span className="flex items-center gap-2 bg-red-50 text-red-700 px-5 py-2.5 rounded-full border border-red-100 font-bold text-sm md:text-base">
                <X className="w-5 h-5" /> REAL OFICIAL
              </span>
              <span className="flex items-center gap-2 bg-gray-100 text-gray-600 px-5 py-2.5 rounded-full border border-gray-200 font-bold text-sm md:text-base">
                <X className="w-5 h-5" /> ¡O CUALQUIER OTRO!
              </span>
            </div>
          </div>

          <p className="text-center text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto font-medium">
            Obtén acceso online inmediato, 100% listo para usar sin necesidad de instalar nada, y sé dueño de tu propio software de clips automáticos <strong className="text-indigo-600 underline decoration-indigo-200 underline-offset-4">¡ILIMITADO!</strong>
          </p>
          
          <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto pt-6">
            {[
              "Clips automáticos con IA",
              "Subtítulos automáticos",
              "Uso ilimitado",
              "Pago único, sin mensualidades."
            ].map((benefit, i) => (
              <div key={i} className="flex items-center gap-4 bg-gray-50 p-5 rounded-2xl border border-gray-100">
                <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0" />
                <span className="text-gray-800 font-bold text-base md:text-lg">{benefit}</span>
              </div>
            ))}
          </div>

          <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-2xl text-center space-y-2 max-w-3xl mx-auto">
            <p className="text-indigo-800 font-medium">
              ¡Acceso online liberado al instante! También puedes poner tu propia clave API para uso a escala.
            </p>
            <p className="text-indigo-700 font-bold text-lg">
              ¡Sin límites, sin sorpresas!
            </p>
          </div>
        </section>

        {/* COMPARISON TABLE - HOW COMPETITORS PROFIT */}
        <section className="bg-gray-900 rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-8 md:p-14 shadow-2xl border border-gray-800 space-y-10 md:space-y-12 relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-2 bg-indigo-500"></div>
          
          <div className="text-center space-y-5 md:space-y-6 relative z-10">
            <h2 className="text-[1.75rem] leading-tight md:text-5xl font-black text-white tracking-tight">
              Mira cómo <span className="text-red-400">Lucran los Competidores:</span>
            </h2>
            <div className="bg-gray-800/80 inline-block px-5 sm:px-6 md:px-10 py-5 rounded-2xl border border-gray-700 max-w-3xl mx-auto shadow-inner">
              <p className="text-lg md:text-xl text-gray-300 font-medium leading-relaxed">
                Costo ORIGINAL de API de video: <strong className="text-white bg-indigo-500/20 px-2 py-1 rounded">MENOS DE 1 CENTAVO POR MINUTO.</strong><br/>
                <span className="text-red-400 font-black mt-3 block text-xl md:text-2xl">¡Te venden una MENSUALIDAD Y LUCRAN EL DOBLE con tu uso!</span>
              </p>
            </div>
          </div>

          <div className="space-y-8 relative z-10">
            <h3 className="text-2xl font-black text-center text-gray-500 tracking-widest uppercase">Compara:</h3>
            
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {/* Competitor 1 */}
              <div className="bg-red-950/30 border border-red-500/20 rounded-3xl p-8 text-center space-y-5 transition-transform hover:-translate-y-1">
                <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto">
                  <X className="w-8 h-8 text-red-500" />
                </div>
                <div>
                  <h4 className="text-2xl font-black text-white mb-1">REAL OFICIAL</h4>
                  <p className="text-red-400 font-black text-3xl">R$99,90<span className="text-lg font-bold text-red-400/70">/mês</span></p>
                </div>
                <div className="bg-red-500/10 text-red-300 py-3 px-4 rounded-xl font-bold text-sm border border-red-500/20">
                  Uso Limitado - 16 Horas de Video/Mes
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
                  Uso Limitado a 300 Minutos/Mes
                </div>
              </div>

              {/* Competitor 3 */}
              <div className="bg-gray-800/50 border border-gray-700 rounded-3xl p-8 text-center space-y-5 flex flex-col justify-center transition-transform hover:-translate-y-1">
                 <div className="w-16 h-16 bg-gray-700/50 rounded-full flex items-center justify-center mx-auto">
                  <X className="w-8 h-8 text-gray-400" />
                </div>
                <div>
                  <h4 className="text-2xl font-black text-gray-300 mb-3">OTRAS</h4>
                  <p className="text-gray-400 font-bold text-sm uppercase tracking-wide">¡TODAS LIMITADAS Y COBRAN MENSUALIDADES!</p>
                </div>
              </div>
            </div>

            {/* Own Product */}
            <div className="bg-gradient-to-b from-indigo-600 to-indigo-900 rounded-[2rem] p-8 md:p-10 max-w-4xl mx-auto text-center space-y-8 shadow-2xl border-2 border-indigo-400/50 relative mt-12">
              <div className="absolute -top-5 inset-x-0 flex justify-center">
                <span className="bg-green-400 text-green-950 font-black text-sm uppercase tracking-widest py-2 px-6 rounded-full shadow-lg border-2 border-green-300">
                  La Mejor Elección
                </span>
              </div>
              
              <h4 className="text-3xl md:text-4xl font-black text-white pt-4">TU PROPIO CLIPSAAS:</h4>
              
              <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 text-white">
                <div className="text-center bg-white/10 p-6 rounded-3xl border border-white/10 w-full md:w-auto">
                  <span className="text-5xl md:text-6xl font-black text-green-400 tracking-tighter">R$ 37,00</span>
                  <p className="font-bold text-indigo-200 mt-2 uppercase tracking-widest text-sm">(Pago Único)</p>
                </div>
              </div>
              
              <div className="bg-indigo-950/60 p-5 rounded-2xl border border-indigo-500/30 max-w-2xl mx-auto">
                <p className="text-indigo-100 font-medium text-base md:text-lg">
                  Costo de API OpenAI. <strong className="text-white">Tú mismo usas tu propia API, no lucramos con tu uso.</strong>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* MOBILE VIDEO & OWNERSHIP */}
        <section className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="space-y-6 md:space-y-8 order-2 lg:order-1 text-center lg:text-left">
            <h2 className="text-[1.75rem] md:text-4xl font-bold text-gray-900 tracking-tight leading-tight">
              Mientras todos pagan mensualidades... tú eres el dueño y lucras mucho más.
            </h2>
            <ul className="space-y-5 text-gray-600 text-lg md:text-xl font-medium">
              <li className="flex items-center justify-center lg:justify-start gap-4"><Check className="text-green-500 w-6 h-6 shrink-0" /> Compras una sola vez.</li>
              <li className="flex items-center justify-center lg:justify-start gap-4"><Check className="text-green-500 w-6 h-6 shrink-0" /> Acceso online inmediato.</li>
              <li className="flex items-center justify-center lg:justify-start gap-4"><Check className="text-green-500 w-6 h-6 shrink-0" /> Sin configuraciones técnicas.</li>
              <li className="flex items-center justify-center lg:justify-start gap-4"><Check className="text-green-500 w-6 h-6 shrink-0" /> Tu propia API.</li>
            </ul>
            <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center lg:text-left shadow-sm">
              <p className="font-bold text-2xl text-green-800">
                Listo. ¡El software ahora es tuyo!<br/>¡Para siempre!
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
        <section className="space-y-12 md:space-y-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {[
              "Úsalo en Celular y también en Computadora.",
              "Úsalo para crear contenido.",
              "Úsalo para clientes.",
              "Úsalo en tu agencia."
            ].map((useCase, i) => (
              <div key={i} className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 text-center font-bold text-gray-800 text-base md:text-lg flex items-center justify-center">
                {useCase}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-center">
            <span className="bg-gray-100 text-gray-600 px-6 py-3 rounded-full text-sm font-bold tracking-widest uppercase border border-gray-200">Sin mensualidades</span>
            <span className="bg-gray-100 text-gray-600 px-6 py-3 rounded-full text-sm font-bold tracking-widest uppercase border border-gray-200">Sin limitaciones</span>
            <span className="bg-gray-100 text-gray-600 px-6 py-3 rounded-full text-sm font-bold tracking-widest uppercase border border-gray-200">Sin depender de ninguna plataforma</span>
          </div>

          <div className="space-y-8 md:space-y-10 pt-4">
            <h2 className="text-[1.75rem] md:text-5xl font-extrabold text-center text-gray-900 tracking-tight leading-tight">
              - EDITOR COMPLETO CON SUBTÍTULOS AUTOMÁTICOS
            </h2>
            <div className="w-full max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-black relative">
              {/* Fake Browser Header */}
              <div className="h-8 sm:h-10 bg-gray-100 border-b border-gray-200 flex items-center px-3 sm:px-4 gap-1.5 sm:gap-2">
                <div className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-red-400"></div>
                <div className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-amber-400"></div>
                <div className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-green-400"></div>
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

        {/* FUNCIONALIDADES */}
        <section className="bg-white rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-10 md:p-14 border border-gray-100 shadow-xl space-y-10 md:space-y-12">
          <div className="text-center space-y-4 md:space-y-6">
            <h2 className="text-[2rem] md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
              Funcionalidades <span className="text-indigo-600">Premium</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 font-bold uppercase tracking-wide bg-indigo-50 text-indigo-700 py-2 px-6 rounded-full inline-block">
              ¡Agregamos nuevas funciones todos los meses!
            </p>
          </div>
          

          <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto mb-10">
            {/* Feature 1 */}
            <div className="bg-gray-50 rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
              <div className="p-6 md:p-8 flex-1">
                <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-2">Formatos Virales</h3>
                <p className="text-gray-600 font-medium">Plantillas y formatos virales editables (pantalla dividida, estilo reacción, etc).</p>
              </div>
              <div className="bg-black w-full flex items-center justify-center relative overflow-hidden">
                <video 
                  className="w-full h-auto max-h-[600px] object-contain" 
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
                <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-2">Estilos de Subtítulos</h3>
                <p className="text-gray-600 font-medium">Subtítulos listos, animados y totalmente editables.</p>
              </div>
              <div className="bg-black w-full flex items-center justify-center relative overflow-hidden">
                <video 
                  className="w-full h-auto max-h-[600px] object-contain" 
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
                <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-2">Headline: Título sobre el video</h3>
                <p className="text-gray-600 font-medium">Agregue títulos magnéticos y personalizables en la parte superior de su video para captar la atención.</p>
              </div>
              <div className="bg-black w-full flex items-center justify-center relative overflow-hidden">
                <video 
                  className="w-full h-auto max-h-[600px] object-contain" 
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
                <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-2">Barra de Progreso Fake</h3>
                <p className="text-gray-600 font-medium">Simulada para aumentar la retención de su video (exclusivo).</p>
              </div>
              <div className="bg-black w-full flex items-center justify-center relative overflow-hidden">
                <video 
                  className="w-full h-auto max-h-[600px] object-contain" 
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
              "Subtítulos — transcribir y exportar el video entero subtitulado",
              "Clips virales — detectar fragmentos cortos virales de videos largos",
              "Funciona en todos los idiomas",
              "Clips Editables",
              "Animaciones completas",
              "Detección automática de palabras clave (para destacar)",
              "y mucho más..."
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
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 md:mb-12 text-center tracking-tight">Lo que recibes:</h3>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4 sm:gap-y-6 max-w-4xl mx-auto">
            {[
              "Acceso ONLINE inmediato al software",
              "No necesitas VPS ni instalación, ya está listo para usar",
              "Clave API propia",
              "Uso de por vida",
              "Funciona en cualquier computadora o celular"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <CheckCircle2 className="w-7 h-7 text-indigo-400 shrink-0" />
                <span className="text-gray-200 font-medium text-lg">{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-10 md:mt-12 bg-gray-800/50 p-6 md:p-8 rounded-3xl text-center border border-gray-700 max-w-3xl mx-auto">
            <p className="text-gray-300 text-lg md:text-xl font-medium leading-relaxed">
              Todo listo.<br className="hidden md:block"/> ¡Sin códigos, sin configuraciones complicadas, sin necesidad de instalar nada o alquilar VPS!
              <span className="text-indigo-400 mt-3 md:mt-2 block text-base md:text-lg font-bold">¡Recibirás acceso directo al sistema online en tu correo electrónico, listo para usar al instante!</span>
            </p>
          </div>
        </section>

        {/* PRICING & FINAL CTA */}
        <section className="text-center space-y-8 md:space-y-10 bg-white p-6 sm:p-10 md:p-16 rounded-[2rem] sm:rounded-[2.5rem] border border-gray-100 shadow-2xl max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-3 bg-green-500"></div>
          
          <div className="space-y-2 md:space-y-4 pt-4">
            <h2 className="text-[2.25rem] md:text-5xl font-black text-gray-900 tracking-tight leading-none">Oferta Especial</h2>
          </div>

          <div className="py-6 md:py-8 space-y-4">
            <p className="text-gray-400 text-xl md:text-2xl font-bold line-through decoration-gray-300">
              De $ 97.00 (valor original)
            </p>
            <div className="flex flex-col items-center justify-center">
              <span className="text-gray-500 font-bold uppercase tracking-widest text-base md:text-lg mb-2">Por solo</span>
              <span className="text-6xl md:text-9xl font-black text-gray-900 tracking-tighter leading-none">
                R$37,00
              </span>
              <span className="bg-green-100 text-green-700 py-1.5 px-5 rounded-full text-xs md:text-sm font-black uppercase tracking-widest mt-4 md:mt-6">
                *SOLO HOY*
              </span>
            </div>
            <p className="text-gray-600 font-bold text-lg md:text-xl pt-4 md:pt-6">Pago único. Acceso inmediato.</p>
          </div>

          <div className="space-y-2 text-gray-500 bg-gray-50 p-4 md:p-6 rounded-2xl border border-gray-100 max-w-2xl mx-auto">
            <p className="text-base md:text-lg">Sin mensualidades. Sin cargos ocultos.</p>
            <p className="text-gray-900 font-bold text-xl md:text-2xl">¡Eres dueño del software para siempre!</p>
          </div>

          <div className="pt-6 md:pt-8 pb-2 md:pb-4">
            <a 
              href={checkoutLink}
              className="w-full max-w-md mx-auto block group"
            >
              <button className="w-full relative overflow-hidden bg-green-500 hover:bg-green-600 transition-all active:scale-95 text-white font-black text-xl md:text-2xl py-5 md:py-6 px-6 md:px-8 rounded-2xl shadow-xl shadow-green-500/20 flex items-center justify-center gap-2 md:gap-3">
                COMPRAR AHORA
                <ChevronRight className="w-6 h-6 md:w-8 md:h-8 group-hover:translate-x-1 transition-transform" />
              </button>
            </a>
          </div>
          
          <p className="text-xs md:text-sm text-gray-400 font-bold uppercase tracking-widest text-center mt-2">La conversión a moneda local se muestra en el pago.</p>
          <p className="text-sm text-gray-400 font-bold uppercase tracking-widest flex items-center justify-center gap-2">
            Pago 100% seguro
          </p>
        </section>

      </main>
    </div>
  );
}
