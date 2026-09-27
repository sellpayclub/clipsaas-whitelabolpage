import { useState } from 'react';
import { ChevronRight, Loader2, PlayCircle, Scissors } from 'lucide-react';

export default function QuizEN() {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<"clipper" | "creator" | null>(null);
  const [loading, setLoading] = useState(false);

  const handleProfileSelect = (selected: "clipper" | "creator") => {
    setProfile(selected);
    setStep(2);
  };

  const handleFinish = () => {
    import('../pixel').then(({ trackPixelEvent }) => trackPixelEvent('Lead'));
    setLoading(true);
    setTimeout(() => {
      const search = window.location.search || '';
      if (profile === 'clipper') {
        window.location.href = `/en/clipper${search}`;
      } else {
        window.location.href = `/en/creator${search}`;
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 sm:p-6 selection:bg-indigo-500/30">
      <div className="w-full max-w-xl bg-white rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-gray-100 overflow-hidden relative">
        
        {/* Decorative Top Gradient */}
        <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>

        {/* Header Logo */}
        <div className="pt-12 pb-6 flex justify-center items-center">
          <img 
            fetchPriority="high" 
            src="https://s3.talitapaixao.com/typebot/public/workspaces/cmr6myovi00001dnqy3r2x68x/typebots/cmrbdsbgy00051dnqxuoll93l/blocks/jg1lo0122z7g4l6ort43kbqz?v=1783473154163" 
            alt="Logo CLIPSAAS" 
            className="h-14 md:h-16 object-contain drop-shadow-[0_2px_15px_rgba(0,0,0,1)]"
          />
        </div>

        {/* Progress Bar */}
        <div className="px-8 md:px-12 mt-2 mb-8">
          <div className="h-3 bg-gray-100 rounded-full overflow-hidden shadow-inner">
            <div 
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-700 ease-out"
              style={{ width: `${(step / 2) * 100}%` }}
            ></div>
          </div>
          <p className="text-center text-sm font-bold text-gray-400 mt-3 tracking-[0.2em] uppercase">
            Step {step} of 2
          </p>
        </div>

        {/* Content */}
        <div className="px-8 md:px-12 pb-14 min-h-[400px] flex flex-col justify-center">
          {step === 1 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
              <div className="text-center space-y-4">
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-[1.2] tracking-tight">
                  Get your own AI-powered Video Clipping & Auto-Captioning System.
                </h2>
                <p className="text-lg text-gray-600 font-medium">To get started, please answer below:</p>
              </div>

              <div className="space-y-4 pt-4">
                <h3 className="font-bold text-xl text-gray-800 text-center mb-6">Are you a Video Clipper or a Content Creator?</h3>
                
                <button 
                  onClick={() => handleProfileSelect('clipper')}
                  className="w-full bg-white hover:bg-indigo-50/50 border-2 border-gray-100 hover:border-indigo-500 text-left p-5 md:p-6 rounded-3xl transition-all duration-300 flex items-center gap-5 group shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_-4px_rgba(99,102,241,0.2)] hover:-translate-y-1"
                >
                  <div className="bg-indigo-100 text-indigo-600 p-3.5 rounded-2xl group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-sm">
                    <Scissors className="w-7 h-7" />
                  </div>
                  <div className="flex-1">
                    <span className="block font-black text-xl text-gray-900 group-hover:text-indigo-700 transition-colors">VIDEO CLIPPER</span>
                    <span className="block text-gray-500 font-medium mt-1 text-base">I create viral clips from podcasts and other creators</span>
                  </div>
                  <ChevronRight className="w-7 h-7 text-gray-300 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" />
                </button>

                <button 
                  onClick={() => handleProfileSelect('creator')}
                  className="w-full bg-white hover:bg-purple-50/50 border-2 border-gray-100 hover:border-purple-500 text-left p-5 md:p-6 rounded-3xl transition-all duration-300 flex items-center gap-5 group shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_-4px_rgba(168,85,247,0.2)] hover:-translate-y-1"
                >
                  <div className="bg-purple-100 text-purple-600 p-3.5 rounded-2xl group-hover:scale-110 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300 shadow-sm">
                    <PlayCircle className="w-7 h-7" />
                  </div>
                  <div className="flex-1">
                    <span className="block font-black text-xl text-gray-900 group-hover:text-purple-700 transition-colors">CONTENT CREATOR</span>
                    <span className="block text-gray-500 font-medium mt-1 text-base">I produce my own content & want to multiply my reach</span>
                  </div>
                  <ChevronRight className="w-7 h-7 text-gray-300 group-hover:text-purple-500 group-hover:translate-x-1 transition-all" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && !loading && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-12 duration-700">
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-extrabold text-gray-900 leading-[1.2] tracking-tight">
                  Do you currently pay for clipping software, or do you edit manually?
                </h2>
              </div>

              <div className="space-y-4 pt-6">
                {[
                  { text: "I PAY MONTHLY SUBSCRIPTIONS", subtext: "I use tools like OpusClip, Munch, etc." },
                  { text: "MANUALLY IN VIDEO EDITORS", subtext: "I edit inside Premiere Pro, CapCut, DaVinci, etc." },
                  { text: "I DON'T MAKE CLIPS YET", subtext: "I want to start now with the best tools" }
                ].map((item, i) => (
                  <button 
                    key={i}
                    onClick={handleFinish}
                    className="w-full bg-white hover:bg-indigo-50/50 border-2 border-gray-100 hover:border-indigo-500 text-left p-5 md:p-6 rounded-3xl transition-all duration-300 flex items-center justify-between group shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_-4px_rgba(99,102,241,0.2)] hover:-translate-y-1"
                  >
                    <div>
                      <span className="block font-black text-lg md:text-xl text-gray-800 group-hover:text-indigo-700 transition-colors">{item.text}</span>
                      <span className="block text-gray-500 font-medium mt-1 text-sm md:text-base">{item.subtext}</span>
                    </div>
                    <div className="bg-gray-50 group-hover:bg-indigo-100 p-2.5 rounded-full transition-colors border border-gray-100 group-hover:border-indigo-200">
                      <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {loading && (
            <div className="py-20 flex flex-col items-center justify-center space-y-6 animate-in fade-in zoom-in duration-500">
              <div className="relative">
                <div className="absolute inset-0 bg-indigo-500 rounded-full blur-2xl opacity-20 animate-pulse"></div>
                <div className="bg-white p-4 rounded-full shadow-xl relative z-10">
                  <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
                </div>
              </div>
              <div className="text-center space-y-2 mt-4">
                <h3 className="font-black text-gray-900 text-2xl">Analyzing your profile...</h3>
                <p className="font-medium text-gray-500 text-lg">Preparing your customized lifetime access.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer / Legal Info */}
      <footer className="mt-12 text-center text-gray-400 text-xs max-w-2xl px-4 space-y-4">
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
