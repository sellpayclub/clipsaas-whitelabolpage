import { useState } from 'react';
import { CheckCircle2, ChevronRight, Loader2, Sparkles, User, Check } from 'lucide-react';
import { trackPixelEvent } from '../pixel';

export default function QuizEnzo() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [gender, setGender] = useState<'homem' | 'mulher' | null>(null);
  const [experience, setExperience] = useState<string | null>(null);
  const [analysisText, setAnalysisText] = useState('Analisando suas respostas...');
  const [progressPercent, setProgressPercent] = useState(25);

  const handleGenderSelect = (selected: 'homem' | 'mulher') => {
    setGender(selected);
    setTimeout(() => {
      setStep(2);
    }, 200);
  };

  const handleExperienceSelect = (selected: string) => {
    setExperience(selected);
    setStep(3); // Analysis screen

    // Track Pixel Lead
    try {
      trackPixelEvent('Lead');
    } catch (_) {}

    // Animate analysis messages
    setTimeout(() => {
      setProgressPercent(65);
      setAnalysisText('Verificando vagas para a aula exclusiva...');
    }, 700);

    setTimeout(() => {
      setProgressPercent(100);
      setAnalysisText('Acesso liberado! Entrando na aula...');
    }, 1400);

    // Redirect to Enzo VSL page preserving all UTMs and params
    setTimeout(() => {
      const search = window.location.search || '';
      window.location.href = `/enzogabriel${search}`;
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-100 flex flex-col items-center justify-center p-4 sm:p-6 selection:bg-indigo-500/20">
      
      {/* Quiz Card - No logo as requested */}
      <div className="w-full max-w-lg bg-white rounded-3xl sm:rounded-[2.5rem] shadow-xl sm:shadow-2xl border border-gray-100/80 overflow-hidden relative transition-all">
        
        {/* Top subtle accent bar */}
        <div className="h-2 bg-gradient-to-r from-emerald-500 via-indigo-600 to-teal-500"></div>

        {/* Progress Bar (visible on steps 1 and 2) */}
        {step < 3 && (
          <div className="px-6 sm:px-10 pt-6">
            <div className="flex items-center justify-between text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
              <span>Etapa {step} de 2</span>
              <span>{step === 1 ? '50%' : '100%'}</span>
            </div>
            <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-emerald-500 to-indigo-600 transition-all duration-500 ease-out rounded-full"
                style={{ width: step === 1 ? '50%' : '100%' }}
              ></div>
            </div>
          </div>
        )}

        {/* Card Body */}
        <div className="p-6 sm:p-10">

          {/* ======================================================== */}
          {/* STEP 1: GENDER + ENZO PROFILE PHOTO + HOOK               */}
          {/* ======================================================== */}
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              
              {/* Enzo Hero Big Photo */}
              <div className="flex flex-col items-center text-center">
                
                <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-3.5 py-1.5 rounded-full text-xs font-extrabold border border-emerald-200 shadow-xs mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  AULA EXCLUSIVA LIBERADA
                </div>

                {/* Big Hero Photo Container */}
                <div className="relative w-full max-w-[280px] sm:max-w-[340px] aspect-square mx-auto mb-4">
                  <img 
                    src="https://ekfkrwueqwpqakpsrsjt.supabase.co/storage/v1/object/public/imagens%20daniel/enzo.png" 
                    alt="Enzo Gabriel" 
                    className="w-full h-full rounded-3xl object-cover ring-4 ring-indigo-50 shadow-xl bg-gray-50"
                    referrerPolicy="no-referrer"
                    loading="eager"
                  />
                  <span className="absolute -bottom-2 -right-2 bg-green-500 text-white p-2 rounded-full ring-4 ring-white shadow-md">
                    <CheckCircle2 className="w-5 h-5" />
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl font-black text-gray-900">Enzo Gabriel</h3>
                  <p className="text-sm sm:text-base text-gray-600 font-semibold max-w-sm">
                    Responda as perguntas abaixo para liberar a aula gratuita:
                  </p>
                </div>
              </div>

              {/* Question 1 Headline */}
              <div className="text-center pt-1">
                <h2 className="text-xl sm:text-2xl font-black text-gray-900 leading-snug">
                  Selecione abaixo: você é homem ou mulher?
                </h2>
              </div>

              {/* Gender Options */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-2">
                <button
                  onClick={() => handleGenderSelect('homem')}
                  className={`p-5 sm:p-6 rounded-2xl sm:rounded-3xl border-2 transition-all flex flex-col items-center justify-center gap-3 group active:scale-95 cursor-pointer ${
                    gender === 'homem'
                      ? 'border-indigo-600 bg-indigo-50/50 shadow-md'
                      : 'border-gray-200 hover:border-indigo-500 hover:bg-gray-50 bg-white shadow-sm'
                  }`}
                >
                  <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <User className="w-6 h-6" />
                  </div>
                  <span className="font-black text-lg sm:text-xl text-gray-900 group-hover:text-indigo-600 transition-colors">
                    HOMEM
                  </span>
                </button>

                <button
                  onClick={() => handleGenderSelect('mulher')}
                  className={`p-5 sm:p-6 rounded-2xl sm:rounded-3xl border-2 transition-all flex flex-col items-center justify-center gap-3 group active:scale-95 cursor-pointer ${
                    gender === 'mulher'
                      ? 'border-pink-600 bg-pink-50/50 shadow-md'
                      : 'border-gray-200 hover:border-pink-500 hover:bg-gray-50 bg-white shadow-sm'
                  }`}
                >
                  <div className="w-12 h-12 rounded-2xl bg-pink-100 text-pink-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <User className="w-6 h-6" />
                  </div>
                  <span className="font-black text-lg sm:text-xl text-gray-900 group-hover:text-pink-600 transition-colors">
                    MULHER
                  </span>
                </button>
              </div>

              <div className="pt-2 text-center text-xs text-gray-400 font-medium">
                Demora menos de 10 segundos
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* STEP 2: EXPERIENCE / AWARENESS QUESTION                  */}
          {/* ======================================================== */}
          {step === 2 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              
              <div className="text-center space-y-2">
                <span className="inline-block bg-indigo-50 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Última pergunta
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-gray-900 leading-snug px-1">
                  Você já ouviu falar sobre ganhar dinheiro com cortes e monetização de vídeos?
                </h2>
              </div>

              {/* 3 Question Options */}
              <div className="space-y-3 pt-2">
                
                {/* Option 1 */}
                <button
                  onClick={() => handleExperienceSelect('Sim, já ouvi falar, mas nunca fiz')}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border-2 transition-all flex items-center justify-between gap-3 group active:scale-98 cursor-pointer ${
                    experience === 'Sim, já ouvi falar, mas nunca fiz'
                      ? 'border-indigo-600 bg-indigo-50/60 shadow-md'
                      : 'border-gray-200 hover:border-indigo-500 hover:bg-gray-50 bg-white shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 font-black text-sm group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      A
                    </div>
                    <span className="font-bold text-sm sm:text-base text-gray-800 group-hover:text-indigo-900">
                      Sim, já ouvi falar, mas nunca fiz.
                    </span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all shrink-0" />
                </button>

                {/* Option 2 */}
                <button
                  onClick={() => handleExperienceSelect('Sim, já ganho dinheiro com cortes')}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border-2 transition-all flex items-center justify-between gap-3 group active:scale-98 cursor-pointer ${
                    experience === 'Sim, já ganho dinheiro com cortes'
                      ? 'border-indigo-600 bg-indigo-50/60 shadow-md'
                      : 'border-gray-200 hover:border-indigo-500 hover:bg-gray-50 bg-white shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 font-black text-sm group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                      B
                    </div>
                    <span className="font-bold text-sm sm:text-base text-gray-800 group-hover:text-emerald-900">
                      Sim, já ganho dinheiro com cortes.
                    </span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all shrink-0" />
                </button>

                {/* Option 3 */}
                <button
                  onClick={() => handleExperienceSelect('Não, nunca ouvi falar')}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border-2 transition-all flex items-center justify-between gap-3 group active:scale-98 cursor-pointer ${
                    experience === 'Não, nunca ouvi falar'
                      ? 'border-indigo-600 bg-indigo-50/60 shadow-md'
                      : 'border-gray-200 hover:border-indigo-500 hover:bg-gray-50 bg-white shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-9 h-9 rounded-xl bg-gray-100 text-gray-600 flex items-center justify-center shrink-0 font-black text-sm group-hover:bg-gray-800 group-hover:text-white transition-colors">
                      C
                    </div>
                    <span className="font-bold text-sm sm:text-base text-gray-800 group-hover:text-gray-900">
                      Não, nunca ouvi falar.
                    </span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-800 group-hover:translate-x-0.5 transition-all shrink-0" />
                </button>

              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* STEP 3: ANALYSIS & REDIRECT SCREEN                       */}
          {/* ======================================================== */}
          {step === 3 && (
            <div className="py-8 space-y-6 text-center animate-in fade-in duration-300">
              
              <div className="relative inline-flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center">
                  {progressPercent === 100 ? (
                    <Check className="w-10 h-10 text-emerald-600 animate-in zoom-in duration-300" />
                  ) : (
                    <Loader2 className="w-10 h-10 text-emerald-600 animate-spin" />
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-black text-gray-900">
                  {analysisText}
                </h3>
                <p className="text-sm text-gray-500 font-medium">
                  Preparando seu acesso à aula gratuita do Enzo Gabriel...
                </p>
              </div>

              {/* Analysis Progress */}
              <div className="max-w-xs mx-auto space-y-2 pt-2">
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden shadow-inner">
                  <div 
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  ></div>
                </div>
                <span className="text-xs font-bold text-emerald-700">
                  {progressPercent}% Concluído
                </span>
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Subtle footer guarantee */}
      <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-gray-400">
        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
        <span>Acesso 100% gratuito e seguro</span>
      </div>

    </div>
  );
}
