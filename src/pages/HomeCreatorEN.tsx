import { CheckCircle2, ChevronRight, X, Check } from 'lucide-react';
import CountdownTimer from '../CountdownTimer';
import LazyVideo from '../LazyVideo';

export default function HomeCreatorEN() {
  const checkoutLink = "https://checkout.sellpay.com.br/c/kepv";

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

      <main className="max-w-5xl mx-auto px-4 py-12 md:py-24 space-y-16 md:space-y-24">
        
        {/* HERO SECTION PRODUCER */}
        <section className="space-y-10 md:space-y-12 text-center flex flex-col items-center">
          <div className="space-y-4 md:space-y-6 max-w-4xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.15] tracking-tight text-gray-900 px-2">
              Turn 1 Long Video into Dozens of <span className="text-indigo-600">VIRAL CLIPS</span>.
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 font-bold">
              Ready to post on TikTok, Instagram Reels, and YouTube Shorts
            </p>
          </div>

          <div className="w-full max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-[8px] sm:border-[12px] border-gray-900 bg-gray-900 relative">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              preload="auto" 
              className="w-full h-auto object-cover bg-black"
              src="https://lfrzmaacaxvzjbyqhvuf.supabase.co/storage/v1/object/public/videos/clips.mp4"
            />
          </div>
        </section>

        {/* THE SOLUTION */}
        <section className="bg-indigo-600 text-white rounded-[2rem] p-8 md:p-14 shadow-xl text-center space-y-6">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">The Solution: CLIPSAAS!</h2>
          <p className="text-xl md:text-2xl font-medium max-w-3xl mx-auto leading-relaxed text-indigo-100">
            Upload 1 single long-form video or podcast, and AI analyzes every second to detect the most captivating hooks, creates vertical clips, and adds animated subtitles ready to publish.
          </p>
        </section>

        {/* CORE OFFER SECTION */}
        <section className="space-y-10 md:space-y-12 text-center flex flex-col items-center">
          <div className="space-y-4 md:space-y-6 max-w-4xl">
            <h2 className="text-3xl md:text-5xl font-extrabold leading-[1.15] tracking-tight text-gray-900 px-2">
              <span className="text-indigo-600">Your own AI system</span> for viral clips, auto-captions, and instant video editing!
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 font-medium">
              Lifetime platform access and unlimited usage.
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
              title="Software Demonstration" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>

          <a 
            href={checkoutLink} 
            onClick={() => import('../pixel').then(({ trackPixelEvent }) => trackPixelEvent('InitiateCheckout'))} 
            className="w-full max-w-md block mx-auto group"
          >
            <button className="w-full relative overflow-hidden bg-green-500 hover:bg-green-600 transition-all text-white font-black text-xl py-5 px-8 rounded-2xl shadow-xl shadow-green-500/30 flex items-center justify-center gap-3">
              CLAIM LIFETIME ACCESS NOW
              <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </a>

          <p className="text-center text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto font-medium">
            Get instant online access, 100% ready to use with zero installation required, and claim your <strong className="text-indigo-600 underline decoration-indigo-200 underline-offset-4">Lifetime access and unlimited usage!</strong>
          </p>
          
          <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto pt-6">
            {[
              "Automated AI viral clips",
              "Smart animated captions & subtitles",
              "Unlimited video generations",
              "One-time payment, zero recurring subscriptions."
            ].map((benefit, i) => (
              <div key={i} className="flex items-center gap-4 bg-gray-50 p-5 rounded-2xl border border-gray-100">
                <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0" />
                <span className="text-gray-800 font-bold text-base md:text-lg">{benefit}</span>
              </div>
            ))}
          </div>

          <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-2xl text-center space-y-2 max-w-3xl mx-auto">
            <p className="text-indigo-800 font-medium">
              Instant online access activated right away! You can also connect your own API key for massive scaling.
            </p>
            <p className="text-indigo-700 font-bold text-lg">
              No artificial limits, no monthly surprises!
            </p>
          </div>
        </section>

        {/* COMPARISON TABLE */}
        <section className="bg-gray-900 rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-8 md:p-14 shadow-2xl border border-gray-800 space-y-10 md:space-y-12 relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-2 bg-indigo-500"></div>
          
          <div className="text-center space-y-5 md:space-y-6 relative z-10">
            <h2 className="text-[1.75rem] leading-tight md:text-5xl font-black text-white tracking-tight">
              See How <span className="text-red-400">Competitors Overcharge:</span>
            </h2>
            <div className="bg-gray-800/80 inline-block px-5 sm:px-6 md:px-10 py-5 rounded-2xl border border-gray-700 max-w-3xl mx-auto shadow-inner">
              <p className="text-lg md:text-xl text-gray-300 font-medium leading-relaxed">
                Raw AI video API cost: <strong className="text-white bg-indigo-500/20 px-2 py-1 rounded">LESS THAN 1 CENT PER MINUTE.</strong><br/>
                <span className="text-red-400 font-black mt-3 block text-xl md:text-2xl">Other platforms charge you recurring monthly subscriptions forever!</span>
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
                  <h4 className="text-2xl font-black text-white mb-1">OTHER PLATFORMS</h4>
                  <p className="text-red-400 font-black text-3xl">$99.00<span className="text-lg font-bold text-red-400/70">/month</span></p>
                </div>
                <div className="bg-red-500/10 text-red-300 py-3 px-4 rounded-xl font-bold text-sm border border-red-500/20">
                  Strictly limited video credits
                </div>
              </div>

              {/* Competitor 2 */}
              <div className="bg-red-950/30 border border-red-500/20 rounded-3xl p-8 text-center space-y-5 transition-transform hover:-translate-y-1">
                <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto">
                  <X className="w-8 h-8 text-red-500" />
                </div>
                <div>
                  <h4 className="text-2xl font-black text-white mb-1">OPUSCLIP</h4>
                  <p className="text-red-400 font-black text-3xl">$29.00<span className="text-lg font-bold text-red-400/70">/month</span></p>
                </div>
                <div className="bg-red-500/10 text-red-300 py-3 px-4 rounded-xl font-bold text-sm border border-red-500/20">
                  Capped at 300 minutes per month
                </div>
              </div>

              {/* Competitor 3 */}
              <div className="bg-gray-800/50 border border-gray-700 rounded-3xl p-8 text-center space-y-5 flex flex-col justify-center transition-transform hover:-translate-y-1">
                 <div className="w-16 h-16 bg-gray-700/50 rounded-full flex items-center justify-center mx-auto">
                  <X className="w-8 h-8 text-gray-400" />
                </div>
                <div>
                  <h4 className="text-2xl font-black text-gray-300 mb-3">OTHER APPS</h4>
                  <p className="text-gray-400 font-bold text-sm uppercase tracking-wide">All charge monthly fees with watermark restrictions!</p>
                </div>
              </div>
            </div>

            {/* Own Product */}
            <div className="bg-gradient-to-b from-indigo-600 to-indigo-900 rounded-[2rem] p-8 md:p-10 max-w-4xl mx-auto text-center space-y-8 shadow-2xl border-2 border-indigo-400/50 relative mt-12">
              <div className="absolute -top-5 inset-x-0 flex justify-center">
                <span className="bg-green-400 text-green-950 font-black text-sm uppercase tracking-widest py-2 px-6 rounded-full shadow-lg border-2 border-green-300">
                  The Creator's Best Choice
                </span>
              </div>
              
              <h4 className="text-3xl md:text-4xl font-black text-white pt-4">YOUR OWN CLIPSAAS:</h4>
              
              <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 text-white">
                <div className="text-center bg-white/10 p-6 rounded-3xl border border-white/10 w-full md:w-auto">
                  <span className="text-5xl md:text-6xl font-black text-green-400 tracking-tighter">$27.00</span>
                  <p className="font-bold text-indigo-200 mt-2 uppercase tracking-widest text-sm">(One-Time Lifetime Payment)</p>
                </div>
              </div>
              
              <div className="bg-indigo-950/60 p-5 rounded-2xl border border-indigo-500/30 max-w-2xl mx-auto">
                <p className="text-indigo-100 font-medium text-base md:text-lg">
                  Direct AI Integration. <strong className="text-white">You connect directly to top AI models, eliminating costly middleman markups!</strong>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES SHOWCASE */}
        <section className="bg-white rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-10 md:p-14 border border-gray-100 shadow-xl space-y-10 md:space-y-12">
          <div className="text-center space-y-4 md:space-y-6">
            <h2 className="text-[2rem] md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
              Powerful Creator <span className="text-indigo-600">Features</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 font-bold uppercase tracking-wide bg-indigo-50 text-indigo-700 py-2 px-6 rounded-full inline-block">
              Built to grow your audience on autopilot
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto mb-10">
            {/* Feature 1 */}
            <div className="bg-gray-50 rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
              <div className="p-6 md:p-8 flex-1">
                <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-2">Viral Formats</h3>
                <p className="text-gray-600 font-medium">Split screens, reaction layouts, podcast focus, and dynamic vertical formatting.</p>
              </div>
              <div className="bg-black w-full flex items-center justify-center relative overflow-hidden">
                <LazyVideo videoClassName="w-full h-auto max-h-[600px] object-contain" src="https://lcbczyzedluaoxtuajoz.supabase.co/storage/v1/object/public/imagens/clipsaas/formato-virais.mp4" />
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-gray-50 rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
              <div className="p-6 md:p-8 flex-1">
                <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-2">Animated Subtitles</h3>
                <p className="text-gray-600 font-medium">Viral Hormozi-style and MrBeast-style animated subtitles with customizable colors and emojis.</p>
              </div>
              <div className="bg-black w-full flex items-center justify-center relative overflow-hidden">
                <LazyVideo videoClassName="w-full h-auto max-h-[600px] object-contain" src="https://lcbczyzedluaoxtuajoz.supabase.co/storage/v1/object/public/imagens/clipsaas/legendas.mp4" />
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-gray-50 rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
              <div className="p-6 md:p-8 flex-1">
                <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-2">Headline: Hook Titles</h3>
                <p className="text-gray-600 font-medium">Add magnetic, customizable headlines at the top of your video to stop viewers from scrolling away.</p>
              </div>
              <div className="bg-black w-full flex items-center justify-center relative overflow-hidden">
                <LazyVideo videoClassName="w-full h-auto max-h-[600px] object-contain" src="https://lcbczyzedluaoxtuajoz.supabase.co/storage/v1/object/public/imagens/clipsaas/headline.mp4" />
              </div>
            </div>

            {/* Feature 4 */}
            <div className="bg-gray-50 rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
              <div className="p-6 md:p-8 flex-1">
                <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-2">Fake Retention Progress Bar</h3>
                <p className="text-gray-600 font-medium">Simulated progress bar psychologically proven to increase video watch time.</p>
              </div>
              <div className="bg-black w-full flex items-center justify-center relative overflow-hidden">
                <LazyVideo videoClassName="w-full h-auto max-h-[600px] object-contain" src="https://lcbczyzedluaoxtuajoz.supabase.co/storage/v1/object/public/imagens/clipsaas/barra-progresso.mp4" />
              </div>
            </div>

            {/* Feature 5 */}
            <div className="bg-gray-50 rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden flex flex-col md:col-span-2 lg:flex-row items-center">
              <div className="p-6 md:p-12 flex-1 w-full lg:w-1/2">
                <h3 className="text-2xl md:text-4xl font-black text-gray-900 mb-4">Use on Mobile or Computer</h3>
                <p className="text-gray-600 font-medium text-lg md:text-xl leading-relaxed">Access your clipping dashboard anywhere. Generate clips right from your phone after recording or manage bulk exports on desktop.</p>
              </div>
              <div className="w-full lg:w-1/2 flex items-center justify-center relative overflow-hidden p-6 md:p-8">
                <img src="https://lcbczyzedluaoxtuajoz.supabase.co/storage/v1/object/public/imagens/clipsaas/mockup.png" alt="Use on phone or computer" className="w-full h-auto object-contain max-h-[400px] hover:scale-105 transition-transform duration-500" />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 md:gap-6 max-w-5xl mx-auto">
            {[
              "Accurate Subtitles — transcribe and export entire captioned videos",
              "Smart AI Clips — automatically pinpoint viral moments in long videos",
              "Works in all major languages",
              "100% Fully Editable Clips & Timelines",
              "Kinetic typography and animation effects",
              "Automatic keyword highlight detection",
              "and much more..."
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
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 md:mb-12 text-center tracking-tight">What You Get:</h3>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4 sm:gap-y-6 max-w-4xl mx-auto">
            {[
              "Instant ONLINE lifetime access to the platform",
              "Zero VPS or manual server installation needed",
              "Connect your own API key for pennies",
              "Unlimited lifetime usage",
              "Seamless across Mac, Windows, iOS & Android"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <CheckCircle2 className="w-7 h-7 text-indigo-400 shrink-0" />
                <span className="text-gray-200 font-medium text-lg">{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-10 md:mt-12 bg-gray-800/50 p-6 md:p-8 rounded-3xl text-center border border-gray-700 max-w-3xl mx-auto">
            <p className="text-gray-300 text-lg md:text-xl font-medium leading-relaxed">
              Completely turnkey.<br className="hidden md:block"/> No complex code, no server headaches, and no monthly fees!
              <span className="text-indigo-400 mt-3 md:mt-2 block text-base md:text-lg font-bold">You will receive direct access details immediately to your email, ready to start creating right away!</span>
            </p>
          </div>
        </section>

        {/* HIGH-RETENTION HOOKS SECTION */}
        <section className="space-y-8 md:space-y-12 max-w-5xl mx-auto py-8">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
              High-Potential Viral Clips
            </h2>
            <p className="text-lg md:text-xl text-gray-600 font-medium max-w-2xl mx-auto">
              Go viral with smart AI scene detection.<br/>
              Our AI is fine-tuned to capture:
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow text-left">
              <span className="text-4xl font-black text-indigo-100 mb-2 block">1</span>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Viral Hooks</h3>
              <p className="text-gray-600">Detecting powerful hooks with broad emotional appeal that grab viewers in the first 3 seconds.</p>
            </div>
            
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow text-left">
              <span className="text-4xl font-black text-indigo-100 mb-2 block">2</span>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Controversial Debates</h3>
              <p className="text-gray-600">Pinpointing bold statements and debates that ignite the comment section and algorithm.</p>
            </div>
            
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow text-left">
              <span className="text-4xl font-black text-indigo-100 mb-2 block">3</span>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Humor & Entertainment</h3>
              <p className="text-gray-600">Funny punchlines and comedic timing that make videos irresistible to share.</p>
            </div>
            
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow text-left">
              <span className="text-4xl font-black text-indigo-100 mb-2 block">4</span>
              <h3 className="text-xl font-bold text-gray-900 mb-2">High-Value Insights</h3>
              <p className="text-gray-600">Educational nuggets, actionable frameworks, and tactical advice that get saved.</p>
            </div>
            
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow text-left">
              <span className="text-4xl font-black text-indigo-100 mb-2 block">5</span>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Inspirational Stories</h3>
              <p className="text-gray-600">Motivational breakthroughs and impactful life stories that resonate deeply.</p>
            </div>
            
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow text-left">
              <span className="text-4xl font-black text-indigo-100 mb-2 block">6</span>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Pattern Interrupts</h3>
              <p className="text-gray-600">Surprising facts, unexpected plot twists, and shock value that keep viewers glued.</p>
            </div>
          </div>
        </section>

        {/* PRICING & FINAL CTA */}
        <section className="text-center space-y-4 sm:space-y-6 md:space-y-8 bg-white p-5 sm:p-8 md:p-12 rounded-[2rem] sm:rounded-[2.5rem] border border-gray-100 shadow-xl sm:shadow-2xl max-w-2xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-2 sm:h-3 bg-green-500"></div>
          
          <div className="space-y-1 sm:space-y-2 md:space-y-4 pt-1 sm:pt-2">
            <h2 className="text-[1.75rem] sm:text-3xl md:text-4xl font-black text-gray-900 tracking-tight leading-none">
              Lifetime platform access & unlimited usage.
            </h2>
          </div>

          <div className="py-2 space-y-3 sm:space-y-4 max-w-sm mx-auto">
            <div className="bg-gray-100 text-gray-800 font-bold px-4 py-3 sm:px-5 sm:py-3.5 rounded-xl text-base sm:text-lg md:text-xl border border-gray-200 shadow-sm">
              Regular Price: <span className="line-through text-red-500 font-medium">$89.00</span> <span className="text-gray-500 text-sm md:text-base">(Save 70%)</span>
            </div>
            
            <div className="flex flex-col items-center justify-center pt-1 sm:pt-2">
              <span className="text-gray-500 font-bold uppercase tracking-widest text-[10px] sm:text-xs md:text-sm mb-0.5 sm:mb-1">Special Batch Offer</span>
              <span className="text-[4rem] sm:text-6xl md:text-8xl font-black text-gray-900 tracking-tighter leading-none">
                $27<span className="text-2xl sm:text-3xl md:text-5xl text-gray-400">.00</span>
              </span>
            </div>
            
            <CountdownTimer label="Special promotional price increases to" nextPrice="$89.00" />
            
            <p className="text-gray-600 font-bold text-sm sm:text-base md:text-lg pt-2 sm:pt-4">One-time payment. Instant access.</p>
          </div>

          <div className="bg-gradient-to-b from-indigo-600 to-indigo-900 rounded-[1.5rem] p-6 md:p-8 max-w-full mx-auto text-center space-y-6 shadow-2xl border-2 border-indigo-400/50 relative mt-6 mb-8">
            <div className="absolute -top-4 inset-x-0 flex justify-center">
              <span className="bg-green-400 text-green-950 font-black text-xs uppercase tracking-widest py-1.5 px-4 rounded-full shadow-lg border border-green-300">
                Best Value Offer
              </span>
            </div>
            
            <h4 className="text-2xl md:text-3xl font-black text-white pt-2">YOUR OWN CLIPSAAS:</h4>
            
            <div className="flex flex-col items-center justify-center gap-2 text-white">
              <div className="text-center bg-white/10 p-4 rounded-2xl border border-white/10 w-full">
                <span className="text-4xl md:text-5xl font-black text-green-400 tracking-tighter">$27.00</span>
                <p className="font-bold text-indigo-200 mt-1 uppercase tracking-widest text-xs">(One-Time Lifetime Payment)</p>
              </div>
            </div>
            
            <div className="bg-indigo-950/60 p-4 rounded-xl border border-indigo-500/30">
              <p className="text-indigo-100 font-medium text-sm md:text-base">
                Direct AI API access. <strong className="text-white">You connect directly, cutting out recurring middleman markup fees forever.</strong>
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
                BUY NOW FOR $27
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 group-hover:translate-x-1 transition-transform" />
              </button>
            </a>
          </div>
          
          <p className="text-[10px] sm:text-xs text-gray-400 font-bold uppercase tracking-widest flex items-center justify-center gap-2">
            🔒 100% Secure Checkout & Instant Delivery
          </p>
        </section>

        {/* FAQ */}
        <section className="max-w-3xl mx-auto py-12 md:py-20 space-y-8 px-4">
          <div className="text-center">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-4 text-left">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h4 className="font-bold text-gray-900 text-lg">Can I use this for podcasts and long YouTube videos?</h4>
              <p className="text-gray-600 mt-2 font-medium">Yes! CLIPSAAS is built specifically to digest 30-minute to 3-hour long videos and automatically extract the highest-engagement moments.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h4 className="font-bold text-gray-900 text-lg">Is this really a one-time payment of $27?</h4>
              <p className="text-gray-600 mt-2 font-medium">Yes! You pay $27 once and receive permanent lifetime access to the platform without any recurring monthly software subscriptions.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h4 className="font-bold text-gray-900 text-lg">Can I edit the generated clips?</h4>
              <p className="text-gray-600 mt-2 font-medium">Absolutely! You have full control over the start and end timestamps, subtitle styling, fonts, emojis, colors, and layout templates.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h4 className="font-bold text-gray-900 text-lg">Do I need a powerful computer to run it?</h4>
              <p className="text-gray-600 mt-2 font-medium">No. All heavy AI processing and video rendering is executed in the cloud. You can use any laptop, desktop, tablet, or smartphone.</p>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="mt-12 text-center text-gray-400 text-xs max-w-2xl mx-auto px-4 pb-12 space-y-4">
        <p className="font-medium">
          Disclaimer: No information contained in this product should be interpreted as an affirmation of guaranteed results or promise of financial earnings. Any reference to the performance of strategies is not, and should not be interpreted as, a recommendation or guarantee of any specific outcome. Actual results vary based on effort, consistency, and external factors. This website does not promote get-rich-quick schemes.
        </p>
        <div className="flex items-center justify-center gap-4 pt-2">
          <a href="#" className="hover:text-gray-600 transition-colors">Terms of Service</a>
          <span>|</span>
          <a href="#" className="hover:text-gray-600 transition-colors">Privacy Policy</a>
        </div>
      </footer>
    </div>
  );
}
