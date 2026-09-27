import { useState } from 'react';
import { 
  CheckCircle2, AlertCircle, ChevronRight, 
  Download, Copy, Terminal, BookOpen, ExternalLink, 
  Laptop, Check, Video, Zap, Code, HelpCircle, 
  FileText, Bot, Sparkles, Cpu, Github
} from 'lucide-react';

interface MembersAreaProps {
  initialLang?: 'pt' | 'en';
}

export default function MembersArea({ initialLang = 'pt' }: MembersAreaProps) {
  const [lang, setLang] = useState<'pt' | 'en'>(initialLang);
  const [videoLang, setVideoLang] = useState<'pt' | 'en'>(initialLang);
  const [activeTab, setActiveTab] = useState<'ai' | 'install' | 'downloads' | 'commands' | 'troubleshoot'>('ai');
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);
  const [showPromptDetails, setShowPromptDetails] = useState<boolean>(true);

  // YouTube Video IDs provided:
  // Portuguese: https://youtu.be/zYcxw5HfNs0
  // English: https://youtu.be/BCSpB7BItzY
  const videoIds = {
    pt: 'zYcxw5HfNs0',
    en: 'BCSpB7BItzY'
  };

  const currentVideoId = videoIds[videoLang];

  // AI Installation Prompts (Portuguese & English)
  const aiPrompts = {
    pt: `Quero instalar e deixar funcionando o aplicativo open source Gerador de Legendas e Cortes no meu computador.
Repositório oficial: https://github.com/sellpayclub/gerador-legendas-e-cortes
Manual: https://github.com/sellpayclub/gerador-legendas-e-cortes/blob/main/GUIA-INSTALACAO.md

Você tem minha autorização para baixar o repositório, instalar as dependências necessárias, executar o instalador do projeto, iniciar os serviços locais e verificar a instalação. Trabalhe até o aplicativo abrir e responder. Não me peça para executar os passos que você consegue executar no terminal.

1. Detecte meu sistema operacional e arquitetura. Use uma pasta permanente na minha pasta pessoal. No macOS, não coloque o projeto em Desktop, Documentos ou Downloads. Se já houver uma cópia do projeto, preserve trabalhos, configurações e mudanças locais; não apague, sobrescreva ou faça reset. Verifique a origem Git antes de atualizar. Se Git não estiver disponível, baixe o ZIP oficial do GitHub.
2. Leia o README e o manual do repositório. No macOS, execute \`bash install.sh\`. No Windows 10/11, execute \`Instalar-Windows.cmd\` ou \`scripts/install-windows.ps1\` pelo PowerShell. Para Ubuntu com domínio próprio, siga o manual e use \`sudo bash install.sh\`. O instalador deve instalar/configurar Python, Node.js e FFmpeg com libass, compilar o frontend e deixar o backend e o frontend iniciados. Não tente instalar a aplicação nativamente no iPhone; nele a interface funciona pelo navegador quando o servidor estiver publicado com HTTPS.
3. Verifique que \`http://127.0.0.1:8000/api/health\` retorna \`ok: true\` e \`ffmpeg_ok: true\`, que \`http://localhost:3000\` abre, e que \`/checkout\` não existe. Se algo falhar, leia os logs, corrija a causa e teste novamente. No Mac, confirme que os serviços iniciam ao entrar na sessão. No Windows, confirme o atalho de inicialização automática e que \`Iniciar-Windows.cmd\` funciona.
4. Abra \`http://localhost:3000/configuracoes\` para eu colocar minha própria chave OpenAI diretamente no app, testar e salvar. Não peça para eu colar a chave na conversa e não a grave no Git. Sem a chave, a instalação ainda pode estar correta, mas transcrição e IA não vão funcionar. A OpenAI pode cobrar o uso da API.
5. No final, me diga o endereço para abrir, onde a pasta foi instalada, o resultado das verificações e o que ainda depende de mim. Não diga que testou Windows ou iPhone se você não executou nesses dispositivos. Se você não tiver acesso ao terminal, explique isso e me dê o comando exato para o meu sistema.

Não configure acesso público à internet sem eu fornecer domínio e escolher proteção de acesso. Para uso local, mantenha o servidor em localhost.`,

    en: `I want to install and get the open-source Subtitle and Clip Generator app running on my computer.
Official repository: https://github.com/sellpayclub/gerador-legendas-e-cortes
Manual: https://github.com/sellpayclub/gerador-legendas-e-cortes/blob/main/GUIA-INSTALACAO.md

You have my authorization to download the repository, install the necessary dependencies, run the project installer, start local services, and verify the installation. Work until the application opens and responds. Do not ask me to execute steps that you can execute in the terminal.

1. Detect my operating system and architecture. Use a permanent folder in my home directory. On macOS, do not place the project in Desktop, Documents, or Downloads. If a copy of the project already exists, preserve local work, settings, and changes; do not delete, overwrite, or reset. Verify Git origin before updating. If Git is not available, download the official ZIP from GitHub.
2. Read the repository README and manual. On macOS, run \`bash install.sh\`. On Windows 10/11, run \`Instalar-Windows.cmd\` or \`scripts/install-windows.ps1\` via PowerShell. For Ubuntu with a custom domain, follow the manual and use \`sudo bash install.sh\`. The installer must install/configure Python, Node.js, and FFmpeg with libass, build the frontend, and ensure both backend and frontend are running. Do not attempt to install natively on iPhone; the UI is accessed via browser once the server is published with HTTPS.
3. Verify that \`http://127.0.0.1:8000/api/health\` returns \`ok: true\` and \`ffmpeg_ok: true\`, that \`http://localhost:3000\` opens, and that \`/checkout\` does not exist. If anything fails, check the logs, fix the root cause, and re-test. On Mac, confirm services start on login. On Windows, confirm the auto-start shortcut and that \`Iniciar-Windows.cmd\` works.
4. Open \`http://localhost:3000/configuracoes\` so I can enter my own OpenAI key directly into the app, test, and save. Do not ask me to paste the key in chat and never commit it to Git. Without the key, installation may still be verified, but transcription and AI will not work. OpenAI may bill for API usage.
5. In the end, tell me the URL to open, where the project folder was installed, the test verification results, and what still depends on me. Do not claim to have tested Windows or iPhone if you didn't run on those devices. If you do not have terminal access, explain that and give me the exact command for my operating system.

Do not configure public internet access unless I provide a domain and choose access authentication. For local usage, keep the server on localhost.`
  };

  const currentAiPrompt = aiPrompts[lang];

  // Track completed state
  const [isCompleted, setIsCompleted] = useState<boolean>(() => {
    try {
      return localStorage.getItem('clipsaas_installed_completed') === 'true';
    } catch {
      return false;
    }
  });

  const toggleCompletion = () => {
    const next = !isCompleted;
    setIsCompleted(next);
    try {
      localStorage.setItem('clipsaas_installed_completed', String(next));
    } catch (e) {
      console.error(e);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(id);
    setTimeout(() => setCopiedIndex(null), 2500);
  };

  const handleOpenChatGPT = () => {
    copyToClipboard(currentAiPrompt, 'ai-prompt-chatgpt');
    const url = `https://chatgpt.com/?q=${encodeURIComponent(currentAiPrompt)}`;
    window.open(url, '_blank');
  };

  const handleOpenClaude = () => {
    copyToClipboard(currentAiPrompt, 'ai-prompt-claude');
    window.open('https://claude.ai/new', '_blank');
  };

  const handleDownloadFile = (filename: string, content: string, mime = 'text/plain') => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const switchLanguage = (newLang: 'pt' | 'en') => {
    setLang(newLang);
    setVideoLang(newLang);
    const newPath = newLang === 'en' ? '/members' : '/membros';
    window.history.pushState({}, '', newPath);
  };

  // Translations
  const t = {
    pt: {
      portalName: 'Área de Membros',
      brandSubtitle: 'Instalação Rápida & Como Usar o Software',
      alertNotice: 'Área de Membros Oficial - Siga o Passo a Passo ou Instale com 1 Clique via IA',
      mainTitleHighlight: 'Seu próprio sistema de cortes:',
      mainTitle: 'Como Instalar e Usar o Gerador com IA',
      mainSubtitle: 'Assista a aula completa abaixo ou use o nosso Prompt Oficial para instalar tudo 100% automático via Claude Code, Cursor, Codex ou ChatGPT.',
      videoLangSelector: 'Idioma do Vídeo:',
      ptVideoBtn: '🇧🇷 Aula em Português',
      enVideoBtn: '🇺🇸 Lesson in English',
      openYoutube: 'Abrir no YouTube',
      markInstalled: 'Marcar como Instalado',
      installedBadge: 'Instalação Concluída!',
      mainDownloadBtn: 'BAIXAR INSTALADOR WINDOWS (.BAT)',
      aiBannerBadge: '⚡ ATALHO RECOMENDADO: INSTALAÇÃO COM IA',
      aiBannerTitle: 'Instale com 1 Clique usando IA (Claude Code, Cursor, Codex, ChatGPT)',
      aiBannerDesc: 'Se você usa Claude Code no terminal, Cursor Composer, Windsurf, Codex ou ChatGPT: você NÃO precisa digitar comandos ou configurar nada! Clique no botão abaixo para copiar o prompt oficial e colar na sua IA.',
      copyPromptBtn: 'COPIAR PROMPT PARA A IA (1 CLIQUE)',
      promptCopied: 'Prompt Copiado! Cole na sua IA ✓',
      openChatGPTBtn: 'Abrir direto no ChatGPT',
      openClaudeBtn: 'Abrir direto no Claude.ai',
      aiInstructionsTitle: 'Como instalar usando IA no seu computador:',
      aiStep1: 'Clique no botão acima para copiar o Prompt de Instalação.',
      aiStep2: 'No Claude Code (Terminal): abra seu terminal, execute "claude", cole o prompt e dê Enter.',
      aiStep3: 'No Cursor ou Windsurf: abra o Composer (Ctrl+I ou Cmd+I), cole o prompt e confirme.',
      aiStep4: 'No ChatGPT ou Claude Web: clique nos botões acima para abrir a IA e colar.',
      officialRepoLink: 'Repositório Oficial no GitHub',
      officialManualLink: 'Manual de Instalação no GitHub',
      tabs: {
        ai: '⚡ Instalar com IA (Claude/Codex)',
        install: 'Passo a Passo Manual',
        downloads: 'Arquivos & Scripts (.bat / .sh)',
        commands: 'Linha de Comando (Copiar)',
        troubleshoot: 'Solução de Erros'
      }
    },
    en: {
      portalName: 'Member Area',
      brandSubtitle: 'Fast Installation & Software Operation Guide',
      alertNotice: 'Official Member Area - Follow the Step-by-Step or Install in 1-Click via AI',
      mainTitleHighlight: 'Your own AI clipping system:',
      mainTitle: 'How to Install and Operate the Generator',
      mainSubtitle: 'Watch the full walkthrough video below or use our Official Prompt to install everything 100% automatically via Claude Code, Cursor, Codex, or ChatGPT.',
      videoLangSelector: 'Video Audio Language:',
      ptVideoBtn: '🇧🇷 Portuguese Video',
      enVideoBtn: '🇺🇸 English Video',
      openYoutube: 'Open in YouTube',
      markInstalled: 'Mark as Installed',
      installedBadge: 'Setup Completed!',
      mainDownloadBtn: 'DOWNLOAD WINDOWS INSTALLER (.BAT)',
      aiBannerBadge: '⚡ RECOMMENDED SHORTCUT: INSTALL WITH AI',
      aiBannerTitle: 'Install in 1-Click using AI (Claude Code, Cursor, Codex, ChatGPT)',
      aiBannerDesc: 'If you use Claude Code in terminal, Cursor Composer, Windsurf, Codex, or ChatGPT: you DO NOT need to run commands manually! Click the button below to copy the official prompt and paste it to your AI.',
      copyPromptBtn: 'COPY PROMPT FOR AI (1-CLICK)',
      promptCopied: 'Prompt Copied! Paste into your AI ✓',
      openChatGPTBtn: 'Open directly in ChatGPT',
      openClaudeBtn: 'Open directly in Claude.ai',
      aiInstructionsTitle: 'How to install using AI on your machine:',
      aiStep1: 'Click the button above to copy the Official Installation Prompt.',
      aiStep2: 'In Claude Code (Terminal): open terminal, run "claude", paste prompt and hit Enter.',
      aiStep3: 'In Cursor or Windsurf: open Composer (Ctrl+I or Cmd+I), paste prompt and approve.',
      aiStep4: 'In ChatGPT or Claude Web: click the buttons above to open and paste.',
      officialRepoLink: 'Official GitHub Repository',
      officialManualLink: 'GitHub Installation Manual',
      tabs: {
        ai: '⚡ Install with AI (Claude/Codex)',
        install: 'Manual Step-by-Step',
        downloads: 'Files & Scripts (.bat / .sh)',
        commands: 'Terminal Commands (1-Click)',
        troubleshoot: 'Common Solutions'
      }
    }
  }[lang];

  // Downloadable file contents
  const envExampleContent = `# Configuração do Gerador de Cortes
# Obtenha sua chave em: https://platform.openai.com/api-keys
OPENAI_API_KEY=sk-proj-SEU_TOKEN_AQUI_SUBSTITUA_PELA_SUA_CHAVE

# Modelo Whisper para transcrição
WHISPER_MODEL=whisper-1

# Modelo GPT para detecção de momentos virais
GPT_MODEL=gpt-4o-mini

# Pasta onde os cortes gerados serão salvos
OUTPUT_DIR=./cortes_prontos
`;

  const windowsBatInstaller = `@echo off
title Instalador Automatico - ClipSaaS
echo ========================================================
echo   INSTALADOR AUTOMATICO - GERADOR DE CORTES E LEGENDAS
echo ========================================================
echo.

echo 1. Testando se o Python esta instalado...
python --version >nul 2>&1
if errorlevel 1 (
    echo [ERRO] Python nao encontrado!
    echo Por favor, instale o Python 3.10+ em: https://www.python.org/downloads/
    echo IMPORTANTE: Marque a opcao "Add Python to PATH" durante a instalacao.
    pause
    exit /b
)
echo [OK] Python detectado com sucesso!
echo.

echo 2. Testando FFmpeg...
ffmpeg -version >nul 2>&1
if errorlevel 1 (
    echo [AVISO] FFmpeg nao detectado no PATH do Windows.
    echo Tentando instalar FFmpeg automaticamente via winget...
    winget install Gyan.FFmpeg
    echo Caso falhe, feche este terminal e execute novamente como administrador.
) else (
    echo [OK] FFmpeg detectado com sucesso!
)
echo.

echo 3. Criando ambiente virtual isolado (venv)...
if not exist "venv" (
    python -m venv venv
    echo [OK] Ambiente virtual criado!
) else (
    echo [OK] Ambiente virtual ja existe.
)
echo.

echo 4. Instalando bibliotecas necessarias...
call venv\\Scripts\\activate
python -m pip install --upgrade pip
if exist "requirements.txt" (
    pip install -r requirements.txt
    echo [OK] Todas as dependencias foram instaladas!
) else (
    echo [AVISO] requirements.txt nao encontrado nesta pasta.
)
echo.

echo 5. Configurando arquivo .env...
if not exist ".env" (
    if exist ".env.example" (
        copy .env.example .env
        echo [INFO] Arquivo .env criado! Abra-o e adicione sua chave OPENAI_API_KEY.
    )
)
echo.
echo ========================================================
echo   INSTALACAO CONCLUIDA COM SUCESSO!
echo   Para iniciar o programa, de 2 cliques em: iniciar_software.bat
echo ========================================================
pause
`;

  const startBatContent = `@echo off
title Gerador de Cortes & Legendas IA
echo ========================================================
echo   INICIANDO O GERADOR DE CORTES E LEGENDAS IA
echo ========================================================
echo.
call venv\\Scripts\\activate
if exist "app.py" (
    python app.py
) else if exist "main.py" (
    python main.py
) else (
    python -m streamlit run app.py
)
pause
`;

  const macLinuxInstaller = `#!/usr/bin/env bash
echo "========================================================"
echo "  AUTOMATIC INSTALLER - LOCAL CLIP GENERATOR"
echo "========================================================"
echo ""

# Check Python
if ! command -v python3 &> /dev/null; then
    echo "[ERROR] Python 3 is not installed. Download from https://www.python.org/downloads/"
    exit 1
fi
echo "[OK] Python 3 found!"

# Check FFmpeg
if ! command -v ffmpeg &> /dev/null; then
    echo "[NOTICE] Installing FFmpeg via Homebrew..."
    if command -v brew &> /dev/null; then
        brew install ffmpeg
    else
        echo "[WARNING] Please install FFmpeg: 'brew install ffmpeg' or 'sudo apt install ffmpeg'"
    fi
else
    echo "[OK] FFmpeg found!"
fi

# Virtualenv
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi

# Dependencies
source venv/bin/activate
pip install --upgrade pip
if [ -f "requirements.txt" ]; then
    pip install -r requirements.txt
    echo "[OK] Dependencies installed successfully!"
fi

# .env
if [ ! -f ".env" ] && [ -f ".env.example" ]; then
    cp .env.example .env
    echo "[OK] .env file created! Paste your OPENAI_API_KEY inside."
fi

echo ""
echo "========================================================"
echo "  SETUP COMPLETE! Run: ./run_software.sh"
echo "========================================================"
`;

  const requirementsTxtContent = `openai>=1.14.0
ffmpeg-python>=0.2.0
moviepy>=1.0.3
yt-dlp>=2024.3.10
numpy>=1.24.0
pillow>=10.2.0
tqdm>=4.66.0
python-dotenv>=1.0.0
requests>=2.31.0
`;

  const quickGuideContent = lang === 'pt' ? `# GUIA DE INSTALAÇÃO RÁPIDA - GERADOR DE CORTES

1. INSTALE O PYTHON:
   - Baixe em: https://www.python.org/downloads/
   - ATENÇÃO: Marque a caixinha "Add Python to PATH" durante a instalação!

2. INSTALE O FFMPEG:
   - No Windows, abra o PowerShell e digite:
     winget install Gyan.FFmpeg
   - No Mac, abra o Terminal e digite:
     brew install ffmpeg

3. RODE O INSTALADOR AUTOMÁTICO:
   - No Windows: Dê 2 cliques no arquivo "instalar_windows.bat"
   - No Mac/Linux: Execute no terminal "./install_mac_linux.sh"

4. COLOQUE SUA CHAVE OPENAI:
   - Abra o arquivo .env com o Bloco de Notas.
   - Cole sua chave da OpenAI obtida em: https://platform.openai.com/api-keys
   - Salve o arquivo.

5. PRONTO PARA USAR:
   - Dê 2 cliques em "iniciar_software.bat" (ou ./run_software.sh no Mac).
   - O gerador abrirá imediatamente na sua máquina!
` : `# QUICK START INSTALLATION GUIDE - CLIP GENERATOR

1. INSTALL PYTHON:
   - Download from: https://www.python.org/downloads/
   - CRITICAL: Check the box "Add Python to PATH" during installation!

2. INSTALL FFMPEG:
   - On Windows, open PowerShell and run:
     winget install Gyan.FFmpeg
   - On Mac, open Terminal and run:
     brew install ffmpeg

3. RUN THE AUTO-INSTALLER:
   - Windows: Double-click "instalar_windows.bat"
   - Mac/Linux: Run "./install_mac_linux.sh" in terminal

4. SET YOUR OPENAI API KEY:
   - Open the .env file with any text editor.
   - Paste your OpenAI API key from: https://platform.openai.com/api-keys
   - Save the file.

5. START AND USE:
   - Double-click "iniciar_software.bat" (or ./run_software.sh on Mac).
   - The software is ready to generate viral clips!
`;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-indigo-500/30 pt-20 sm:pt-24">
      
      {/* FIXED HEADER (IDENTICAL TO SALES PAGE) */}
      <header className="fixed top-0 inset-x-0 h-20 sm:h-24 bg-white/95 backdrop-blur-lg border-b border-gray-200 z-50 flex items-center justify-between">
        <div className="w-full max-w-6xl mx-auto px-4 flex items-center justify-between">
          
          {/* Logo & Portal Badge */}
          <div className="flex items-center gap-3">
            <a href="/" className="flex items-center">
              <img 
                fetchPriority="high"
                src="https://s3.talitapaixao.com/typebot/public/workspaces/cmr6myovi00001dnqy3r2x68x/typebots/cmrbdsbgy00051dnqxuoll93l/blocks/jg1lo0122z7g4l6ort43kbqz?v=1783473154163" 
                alt="Logo CLIPSAAS" 
                className="h-12 sm:h-14 md:h-16 object-contain drop-shadow-[0_2px_15px_rgba(0,0,0,0.15)]"
              />
            </a>
            
            <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-gray-200">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                {t.portalName}
              </span>
              <span className="text-xs text-gray-500 font-medium">
                {t.brandSubtitle}
              </span>
            </div>
          </div>

          {/* Right Header: Language Switcher */}
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-gray-100 border border-gray-200 p-1 rounded-xl">
              <button
                onClick={() => switchLanguage('pt')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  lang === 'pt' 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
                title="Versão em Português"
              >
                <span>🇧🇷</span>
                <span className="hidden xs:inline">Português</span>
              </button>
              <button
                onClick={() => switchLanguage('en')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  lang === 'en' 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
                title="English Version"
              >
                <span>🇺🇸</span>
                <span className="hidden xs:inline">English</span>
              </button>
            </div>
          </div>

        </div>
      </header>

      {/* TOP RED ALERT BANNER (MATCHES SALES PAGE) */}
      <div className="bg-red-600 border-b border-red-700 shadow-md relative z-40">
        <div className="max-w-6xl mx-auto px-4 py-3 sm:py-3.5 flex items-center justify-center gap-2 sm:gap-3 text-white text-sm sm:text-base font-black text-center uppercase tracking-wide">
          <AlertCircle className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 animate-pulse" />
          <span>{t.alertNotice}</span>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <main className="max-w-6xl mx-auto px-4 py-8 sm:py-12 space-y-10 sm:space-y-14">
        
        {/* HERO TITLE & EXPLANATION */}
        <section className="space-y-4 text-center max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.15] tracking-tight text-gray-900">
            <span className="text-indigo-600">{t.mainTitleHighlight}</span> {t.mainTitle}
          </h1>
          <p className="text-base sm:text-xl text-gray-600 font-medium">
            {t.mainSubtitle}
          </p>
        </section>

        {/* OFFICIAL REAL YOUTUBE VIDEO PLAYER CARD */}
        <section className="bg-white rounded-3xl p-4 sm:p-7 shadow-xl border border-gray-200 space-y-4 max-w-5xl mx-auto">
          
          {/* Top Video Bar with Language Toggle & YouTube Link */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="font-bold text-gray-800 text-sm flex items-center gap-2">
                <Video className="w-4 h-4 text-indigo-600" />
                <span>{t.videoLangSelector}</span>
              </span>

              {/* Video Audio Selector */}
              <div className="inline-flex items-center bg-gray-100 p-1 rounded-xl border border-gray-200">
                <button
                  onClick={() => setVideoLang('pt')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                    videoLang === 'pt'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <span>🇧🇷</span>
                  <span>{lang === 'pt' ? 'Português' : 'Portuguese'}</span>
                </button>
                <button
                  onClick={() => setVideoLang('en')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                    videoLang === 'en'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <span>🇺🇸</span>
                  <span>{lang === 'pt' ? 'Inglês' : 'English'}</span>
                </button>
              </div>
            </div>

            {/* Direct YouTube Link */}
            <div className="flex items-center gap-3">
              <a
                href={`https://youtu.be/${currentVideoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-indigo-600 hover:text-indigo-700 font-bold flex items-center gap-1 hover:underline"
              >
                <span>{t.openYoutube}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Real 16:9 YouTube Video Embed */}
          <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-md bg-black border border-gray-900">
            <iframe
              key={currentVideoId}
              src={`https://www.youtube-nocookie.com/embed/${currentVideoId}?rel=0&modestbranding=1`}
              title={videoLang === 'pt' ? 'Aula de Instalação - Português' : 'Installation Tutorial - English'}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>

          {/* Video Sub-bar with Live Pulse and Status Button */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 text-xs">
            <div className="flex items-center gap-2 text-gray-600 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
              <span className="font-semibold text-gray-800">
                {videoLang === 'pt'
                  ? 'Vídeo oficial: Passo a Passo Completo em Português'
                  : 'Official Walkthrough: Complete Step-by-Step in English'}
              </span>
              <span className="text-gray-400 font-mono text-[11px]">
                ({currentVideoId})
              </span>
            </div>

            {/* Toggle Done Button */}
            <button
              onClick={toggleCompletion}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                isCompleted
                  ? 'bg-green-100 text-green-800 border border-green-300 hover:bg-green-200'
                  : 'bg-green-500 hover:bg-green-600 text-white shadow-md shadow-green-500/20'
              }`}
            >
              <CheckCircle2 className={`w-4 h-4 ${isCompleted ? 'text-green-700' : 'text-white'}`} />
              <span>{isCompleted ? t.installedBadge : t.markInstalled}</span>
            </button>
          </div>

        </section>

        {/* ============================================================== */}
        {/* NEW FEATURE: AI INSTALLATION HERO CARD (CODEX, CLAUDE, CURSOR) */}
        {/* ============================================================== */}
        <section className="bg-gradient-to-br from-indigo-50/90 via-purple-50/50 to-white rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-indigo-200 space-y-6 max-w-5xl mx-auto relative overflow-hidden">
          
          {/* Subtle decorative glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* AI Banner Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-indigo-100 pb-5">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-600 text-white text-xs font-extrabold shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>{t.aiBannerBadge}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2.5">
                <Bot className="w-6 h-6 text-indigo-600 shrink-0" />
                <span>{t.aiBannerTitle}</span>
              </h2>
              <p className="text-sm text-gray-600 font-medium max-w-3xl leading-relaxed">
                {t.aiBannerDesc}
              </p>
            </div>

            {/* Quick Links to GitHub */}
            <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-2 shrink-0 text-xs">
              <a 
                href="https://github.com/sellpayclub/gerador-legendas-e-cortes" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-300 hover:border-gray-400 rounded-xl text-gray-700 hover:text-gray-900 font-bold transition-all shadow-sm"
              >
                <Github className="w-4 h-4" />
                <span>{t.officialRepoLink}</span>
                <ExternalLink className="w-3 h-3 text-gray-400" />
              </a>
              <a 
                href="https://github.com/sellpayclub/gerador-legendas-e-cortes/blob/main/GUIA-INSTALACAO.md" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-300 hover:border-gray-400 rounded-xl text-indigo-600 hover:text-indigo-800 font-bold transition-all shadow-sm"
              >
                <BookOpen className="w-4 h-4 text-indigo-500" />
                <span>{t.officialManualLink}</span>
                <ExternalLink className="w-3 h-3 text-indigo-400" />
              </a>
            </div>
          </div>

          {/* AI ACTION BUTTONS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* BUTTON 1: COPY PROMPT 1-CLICK */}
            <button
              onClick={() => copyToClipboard(currentAiPrompt, 'main-ai-prompt')}
              className={`py-4 px-5 rounded-2xl font-extrabold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all shadow-lg ${
                copiedIndex === 'main-ai-prompt'
                  ? 'bg-emerald-600 text-white shadow-emerald-600/30 scale-[1.02]'
                  : 'bg-green-500 hover:bg-green-600 text-white shadow-green-500/25 hover:scale-[1.01]'
              }`}
            >
              {copiedIndex === 'main-ai-prompt' ? (
                <>
                  <Check className="w-5 h-5 text-white" />
                  <span>{t.promptCopied}</span>
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5" />
                  <span>{t.copyPromptBtn}</span>
                </>
              )}
            </button>

            {/* BUTTON 2: OPEN CHATGPT DIRECTLY */}
            <button
              onClick={handleOpenChatGPT}
              className="py-4 px-5 bg-white hover:bg-gray-50 border-2 border-emerald-500/40 hover:border-emerald-500 rounded-2xl text-emerald-800 font-extrabold text-sm flex items-center justify-center gap-2.5 transition-all shadow-md group"
              title="Abre o ChatGPT com o prompt preenchido para instalar"
            >
              <Bot className="w-5 h-5 text-emerald-600 group-hover:scale-110 transition-transform" />
              <span>{t.openChatGPTBtn}</span>
              <ExternalLink className="w-4 h-4 text-emerald-500 ml-1" />
            </button>

            {/* BUTTON 3: OPEN CLAUDE DIRECTLY */}
            <button
              onClick={handleOpenClaude}
              className="py-4 px-5 bg-white hover:bg-gray-50 border-2 border-purple-500/40 hover:border-purple-500 rounded-2xl text-purple-900 font-extrabold text-sm flex items-center justify-center gap-2.5 transition-all shadow-md group"
              title="Copia o prompt e abre o Claude.ai"
            >
              <Sparkles className="w-5 h-5 text-purple-600 group-hover:scale-110 transition-transform" />
              <span>{t.openClaudeBtn}</span>
              <ExternalLink className="w-4 h-4 text-purple-500 ml-1" />
            </button>
          </div>

          {/* AI INSTRUCTIONS BOX */}
          <div className="bg-white/80 backdrop-blur border border-indigo-100 rounded-2xl p-4 sm:p-5 space-y-3">
            <h3 className="text-xs font-extrabold text-indigo-900 uppercase tracking-wider flex items-center gap-2">
              <Cpu className="w-4 h-4 text-indigo-600" />
              <span>{t.aiInstructionsTitle}</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-gray-700 font-medium">
              <div className="flex items-start gap-2.5 bg-gray-50 p-3 rounded-xl border border-gray-200/80">
                <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                  1
                </span>
                <span>{t.aiStep1}</span>
              </div>
              <div className="flex items-start gap-2.5 bg-gray-50 p-3 rounded-xl border border-gray-200/80">
                <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                  2
                </span>
                <span>{t.aiStep2}</span>
              </div>
              <div className="flex items-start gap-2.5 bg-gray-50 p-3 rounded-xl border border-gray-200/80">
                <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                  3
                </span>
                <span>{t.aiStep3}</span>
              </div>
              <div className="flex items-start gap-2.5 bg-gray-50 p-3 rounded-xl border border-gray-200/80">
                <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                  4
                </span>
                <span>{t.aiStep4}</span>
              </div>
            </div>
          </div>

          {/* PROMPT PREVIEW BOX (COLLAPSIBLE / EXPANDABLE) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5 text-indigo-600" />
                <span>{lang === 'pt' ? 'Prévia do Prompt Pronto para IA:' : 'Ready-to-use AI Prompt Preview:'}</span>
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowPromptDetails(!showPromptDetails)}
                  className="text-xs text-indigo-600 hover:text-indigo-800 font-bold hover:underline"
                >
                  {showPromptDetails ? (lang === 'pt' ? 'Recolher texto' : 'Collapse') : (lang === 'pt' ? 'Expandir texto completo' : 'Expand full')}
                </button>
                <button
                  onClick={() => copyToClipboard(currentAiPrompt, 'preview-prompt-copy')}
                  className="px-2.5 py-1 bg-white hover:bg-gray-100 border border-gray-300 rounded-lg text-xs font-bold text-gray-700 flex items-center gap-1 transition-all"
                >
                  {copiedIndex === 'preview-prompt-copy' ? <Check className="w-3 h-3 text-green-600" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedIndex === 'preview-prompt-copy' ? (lang === 'pt' ? 'Copiado!' : 'Copied!') : (lang === 'pt' ? 'Copiar' : 'Copy')}</span>
                </button>
              </div>
            </div>

            {showPromptDetails && (
              <div className="bg-gray-950 text-emerald-400 border border-gray-800 rounded-2xl p-4 font-mono text-xs leading-relaxed max-h-56 overflow-y-auto whitespace-pre-wrap select-all scrollbar-thin">
                {currentAiPrompt}
              </div>
            )}
          </div>

        </section>

        {/* TWO-COLUMN WORKBENCH: QUICK ACCESS (LEFT) + DETAILED TABS (RIGHT) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: QUICK SHORTCUTS & SCRIPTS (4 COLS) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* QUICK AI PROMPT SHORTCUT CARD */}
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border-2 border-indigo-200 rounded-2xl p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between border-b border-indigo-100 pb-2.5">
                <h3 className="text-xs font-extrabold text-indigo-950 uppercase tracking-wider flex items-center gap-1.5">
                  <Bot className="w-4 h-4 text-indigo-600" />
                  <span>{lang === 'pt' ? 'Prompt para IA' : 'Prompt for AI'}</span>
                </h3>
                <span className="text-[10px] text-indigo-700 font-bold bg-white px-2 py-0.5 rounded-full border border-indigo-200">
                  1-Clique
                </span>
              </div>

              <p className="text-xs text-gray-600 font-medium">
                {lang === 'pt'
                  ? 'Copie o prompt e envie para o Claude Code ou Cursor para instalar automaticamente.'
                  : 'Copy the prompt and send it to Claude Code or Cursor for automatic setup.'}
              </p>

              <button
                onClick={() => copyToClipboard(currentAiPrompt, 'sidebar-ai-prompt')}
                className={`w-full py-2.5 px-3 rounded-xl font-extrabold text-xs flex items-center justify-center gap-2 transition-all shadow-sm ${
                  copiedIndex === 'sidebar-ai-prompt'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                }`}
              >
                {copiedIndex === 'sidebar-ai-prompt' ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>{lang === 'pt' ? 'Prompt Copiado!' : 'Prompt Copied!'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>{lang === 'pt' ? 'Copiar Prompt para IA' : 'Copy AI Prompt'}</span>
                  </>
                )}
              </button>
            </div>

            {/* INSTANT DOWNLOADS CARD */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider flex items-center gap-2">
                  <Download className="w-4 h-4 text-indigo-600" />
                  <span>{lang === 'pt' ? 'Arquivos Prontos' : 'Setup Files'}</span>
                </h3>
                <span className="text-[11px] text-green-700 font-bold bg-green-50 px-2.5 py-0.5 rounded-full border border-green-200">
                  {lang === 'pt' ? 'Download Direto' : 'Direct Download'}
                </span>
              </div>

              <div className="space-y-2.5 text-xs">
                {/* Windows installer */}
                <button
                  onClick={() => handleDownloadFile('instalar_windows.bat', windowsBatInstaller)}
                  className="w-full py-3 px-3.5 bg-green-50 hover:bg-green-100 border border-green-200 rounded-xl text-green-800 flex items-center justify-between transition-colors font-bold"
                >
                  <span className="flex items-center gap-2 truncate">
                    <Terminal className="w-4 h-4 text-green-600 shrink-0" />
                    <span>{lang === 'pt' ? 'Instalador Windows (.bat)' : 'Windows Installer (.bat)'}</span>
                  </span>
                  <Download className="w-4 h-4 text-green-700 shrink-0" />
                </button>

                {/* Windows launcher */}
                <button
                  onClick={() => handleDownloadFile('iniciar_software.bat', startBatContent)}
                  className="w-full py-2.5 px-3.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl text-gray-800 flex items-center justify-between transition-colors font-semibold"
                >
                  <span className="flex items-center gap-2 truncate">
                    <Zap className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>{lang === 'pt' ? 'Iniciar Programa (.bat)' : 'Launch Script (.bat)'}</span>
                  </span>
                  <Download className="w-4 h-4 text-gray-500 shrink-0" />
                </button>

                {/* Mac/Linux installer */}
                <button
                  onClick={() => handleDownloadFile('install_mac_linux.sh', macLinuxInstaller)}
                  className="w-full py-2.5 px-3.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl text-gray-800 flex items-center justify-between transition-colors font-semibold"
                >
                  <span className="flex items-center gap-2 truncate">
                    <Laptop className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>{lang === 'pt' ? 'Instalador Mac/Linux (.sh)' : 'Mac/Linux Script (.sh)'}</span>
                  </span>
                  <Download className="w-4 h-4 text-gray-500 shrink-0" />
                </button>

                {/* .env template */}
                <button
                  onClick={() => handleDownloadFile('.env.example', envExampleContent)}
                  className="w-full py-2.5 px-3.5 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-xl text-indigo-800 flex items-center justify-between transition-colors font-semibold"
                >
                  <span className="flex items-center gap-2 truncate">
                    <FileText className="w-4 h-4 text-indigo-600 shrink-0" />
                    <span>{lang === 'pt' ? 'Modelo de Chave (.env)' : 'Key Template (.env)'}</span>
                  </span>
                  <Download className="w-4 h-4 text-indigo-600 shrink-0" />
                </button>

                {/* requirements.txt */}
                <button
                  onClick={() => handleDownloadFile('requirements.txt', requirementsTxtContent)}
                  className="w-full py-2.5 px-3.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl text-gray-800 flex items-center justify-between transition-colors font-semibold"
                >
                  <span className="flex items-center gap-2 truncate">
                    <Code className="w-4 h-4 text-gray-600 shrink-0" />
                    <span>requirements.txt</span>
                  </span>
                  <Download className="w-4 h-4 text-gray-500 shrink-0" />
                </button>
              </div>
            </div>

            {/* QUICK TERMINAL SHORTCUTS */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
              <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider flex items-center gap-2 border-b border-gray-100 pb-3">
                <Terminal className="w-4 h-4 text-indigo-600" />
                <span>{lang === 'pt' ? 'Comandos Mais Usados' : 'Common Commands'}</span>
              </h3>

              <div className="space-y-2.5 text-xs">
                {/* FFmpeg winget */}
                <div className="bg-gray-900 text-emerald-400 border border-gray-800 rounded-xl p-3 flex items-center justify-between font-mono">
                  <div className="truncate mr-2">
                    <span className="text-[10px] text-gray-400 block font-sans">FFmpeg Windows:</span>
                    <span className="text-emerald-400 text-xs">winget install Gyan.FFmpeg</span>
                  </div>
                  <button
                    onClick={() => copyToClipboard('winget install Gyan.FFmpeg', 'sidebar-ffmpeg')}
                    className="p-1.5 hover:text-white text-gray-400 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors shrink-0"
                    title="Copiar"
                  >
                    {copiedIndex === 'sidebar-ffmpeg' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Venv */}
                <div className="bg-gray-900 text-purple-300 border border-gray-800 rounded-xl p-3 flex items-center justify-between font-mono">
                  <div className="truncate mr-2">
                    <span className="text-[10px] text-gray-400 block font-sans">Criar venv:</span>
                    <span className="text-indigo-300 text-xs">python -m venv venv</span>
                  </div>
                  <button
                    onClick={() => copyToClipboard('python -m venv venv', 'sidebar-venv')}
                    className="p-1.5 hover:text-white text-gray-400 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors shrink-0"
                    title="Copiar"
                  >
                    {copiedIndex === 'sidebar-venv' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Pip requirements */}
                <div className="bg-gray-900 text-emerald-400 border border-gray-800 rounded-xl p-3 flex items-center justify-between font-mono">
                  <div className="truncate mr-2">
                    <span className="text-[10px] text-gray-400 block font-sans">Instalar bibliotecas:</span>
                    <span className="text-emerald-400 text-xs">pip install -r requirements.txt</span>
                  </div>
                  <button
                    onClick={() => copyToClipboard('pip install -r requirements.txt', 'sidebar-pip')}
                    className="p-1.5 hover:text-white text-gray-400 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors shrink-0"
                    title="Copiar"
                  >
                    {copiedIndex === 'sidebar-pip' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: DETAILED TABS & INSTRUCTIONS (8 COLS) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* CLEAN TAB NAVIGATION (LIGHT PILL DESIGN) */}
            <div className="flex p-1.5 bg-gray-200/80 rounded-2xl border border-gray-300/80 gap-1 overflow-x-auto scrollbar-thin">
              <button
                onClick={() => setActiveTab('ai')}
                className={`py-2.5 px-4 font-bold text-xs sm:text-sm rounded-xl flex items-center gap-2 whitespace-nowrap transition-all ${
                  activeTab === 'ai'
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Bot className="w-4 h-4 text-indigo-600" />
                <span>{t.tabs.ai}</span>
              </button>

              <button
                onClick={() => setActiveTab('install')}
                className={`py-2.5 px-4 font-bold text-xs sm:text-sm rounded-xl flex items-center gap-2 whitespace-nowrap transition-all ${
                  activeTab === 'install'
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>{t.tabs.install}</span>
              </button>

              <button
                onClick={() => setActiveTab('downloads')}
                className={`py-2.5 px-4 font-bold text-xs sm:text-sm rounded-xl flex items-center gap-2 whitespace-nowrap transition-all ${
                  activeTab === 'downloads'
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Download className="w-4 h-4" />
                <span>{t.tabs.downloads}</span>
              </button>

              <button
                onClick={() => setActiveTab('commands')}
                className={`py-2.5 px-4 font-bold text-xs sm:text-sm rounded-xl flex items-center gap-2 whitespace-nowrap transition-all ${
                  activeTab === 'commands'
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Terminal className="w-4 h-4" />
                <span>{t.tabs.commands}</span>
              </button>

              <button
                onClick={() => setActiveTab('troubleshoot')}
                className={`py-2.5 px-4 font-bold text-xs sm:text-sm rounded-xl flex items-center gap-2 whitespace-nowrap transition-all ${
                  activeTab === 'troubleshoot'
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <HelpCircle className="w-4 h-4" />
                <span>{t.tabs.troubleshoot}</span>
              </button>
            </div>

            {/* TAB CONTENTS CARD */}
            <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              
              {/* TAB 0: AI AUTO-INSTALLATION */}
              {activeTab === 'ai' && (
                <div className="space-y-6">
                  <div className="border-l-4 border-indigo-600 pl-4 py-1">
                    <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-indigo-600" />
                      <span>{lang === 'pt' ? 'Instalação Automática através de IA' : 'Automated Installation through AI'}</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                      {lang === 'pt'
                        ? 'Envie este prompt para o seu agente de IA com acesso ao terminal (Claude Code, Cursor Composer, Windsurf, Codex ou ChatGPT).'
                        : 'Send this prompt to your AI coding agent with terminal access (Claude Code, Cursor Composer, Windsurf, Codex, or ChatGPT).'}
                    </p>
                  </div>

                  {/* Quick Copy Box */}
                  <div className="bg-indigo-50/70 border border-indigo-200 rounded-2xl p-5 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <span className="text-xs font-black text-indigo-900 uppercase tracking-wider block">
                          {lang === 'pt' ? 'Prompt Oficial de Instalação' : 'Official Installation Prompt'}
                        </span>
                        <span className="text-xs text-gray-600">
                          {lang === 'pt' ? 'Testado e validado com o repositório oficial' : 'Tested and verified with official repo'}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 flex-wrap">
                        <button
                          onClick={() => copyToClipboard(currentAiPrompt, 'tab-ai-prompt')}
                          className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition-all shadow-sm ${
                            copiedIndex === 'tab-ai-prompt'
                              ? 'bg-emerald-600 text-white'
                              : 'bg-green-500 hover:bg-green-600 text-white'
                          }`}
                        >
                          {copiedIndex === 'tab-ai-prompt' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                          <span>{copiedIndex === 'tab-ai-prompt' ? (lang === 'pt' ? 'Copiado!' : 'Copied!') : (lang === 'pt' ? 'Copiar Prompt' : 'Copy Prompt')}</span>
                        </button>
                        <button
                          onClick={handleOpenChatGPT}
                          className="px-3 py-2 bg-white hover:bg-gray-100 border border-gray-300 rounded-xl text-xs font-bold text-gray-700 flex items-center gap-1.5 transition-all shadow-sm"
                        >
                          <Bot className="w-3.5 h-3.5 text-emerald-600" />
                          <span>ChatGPT</span>
                        </button>
                        <button
                          onClick={handleOpenClaude}
                          className="px-3 py-2 bg-white hover:bg-gray-100 border border-gray-300 rounded-xl text-xs font-bold text-gray-700 flex items-center gap-1.5 transition-all shadow-sm"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                          <span>Claude</span>
                        </button>
                      </div>
                    </div>

                    <div className="bg-gray-950 text-emerald-400 border border-gray-800 rounded-xl p-4 font-mono text-xs leading-relaxed max-h-60 overflow-y-auto whitespace-pre-wrap select-all scrollbar-thin">
                      {currentAiPrompt}
                    </div>
                  </div>

                  {/* Step by step for AI tools */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 space-y-2">
                      <h4 className="text-sm font-extrabold text-gray-900 flex items-center gap-2">
                        <Terminal className="w-4 h-4 text-indigo-600" />
                        <span>Claude Code (Terminal)</span>
                      </h4>
                      <p className="text-xs text-gray-600 leading-relaxed font-medium">
                        {lang === 'pt'
                          ? 'Abra o terminal na pasta onde deseja instalar o projeto, digite "claude", cole o prompt copiado e aperte Enter. O Claude cuidará de tudo.'
                          : 'Open terminal where you want to install, type "claude", paste the copied prompt, and hit Enter. Claude handles everything.'}
                      </p>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 space-y-2">
                      <h4 className="text-sm font-extrabold text-gray-900 flex items-center gap-2">
                        <Code className="w-4 h-4 text-purple-600" />
                        <span>Cursor Composer / Windsurf</span>
                      </h4>
                      <p className="text-xs text-gray-600 leading-relaxed font-medium">
                        {lang === 'pt'
                          ? 'Pressione Ctrl+I (ou Cmd+I no Mac) para abrir o Composer em modo Agent, cole o prompt e aperte Enter para dar início.'
                          : 'Press Ctrl+I (or Cmd+I on Mac) to open Composer in Agent mode, paste the prompt, and press Enter to start.'}
                      </p>
                    </div>
                  </div>

                  {/* Official Repository references */}
                  <div className="bg-gray-100/80 border border-gray-200 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2 text-gray-700 font-medium">
                      <Github className="w-4 h-4 text-gray-900" />
                      <span>{lang === 'pt' ? 'Repositório GitHub e Documentação Oficial:' : 'Official GitHub Repository & Documentation:'}</span>
                    </div>
                    <div className="flex items-center gap-3 font-bold">
                      <a 
                        href="https://github.com/sellpayclub/gerador-legendas-e-cortes" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-indigo-600 hover:text-indigo-800 underline flex items-center gap-1"
                      >
                        <span>GitHub</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      <span>•</span>
                      <a 
                        href="https://github.com/sellpayclub/gerador-legendas-e-cortes/blob/main/GUIA-INSTALACAO.md" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-indigo-600 hover:text-indigo-800 underline flex items-center gap-1"
                      >
                        <span>Manual</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 1: STEP-BY-STEP INSTALLATION */}
              {activeTab === 'install' && (
                <div className="space-y-6">
                  <div className="border-l-4 border-indigo-600 pl-4 py-1">
                    <h3 className="text-lg sm:text-xl font-extrabold text-gray-900">
                      {lang === 'pt' ? 'Como Instalar em 4 Passos Rápidos' : '4-Step Fast Installation Blueprint'}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                      {lang === 'pt'
                        ? 'Siga os passos abaixo na ordem para deixar o software funcionando no seu computador:'
                        : 'Follow these steps in order to get your clip software ready:'}
                    </p>
                  </div>

                  {/* STEP 1: PYTHON */}
                  <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-indigo-600 text-white font-extrabold text-sm flex items-center justify-center shadow-sm shrink-0">
                        1
                      </span>
                      <h4 className="text-base font-extrabold text-gray-900">
                        {lang === 'pt' ? 'Instalar o Python (3.10 ou superior)' : 'Install Python (3.10 or higher)'}
                      </h4>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed font-medium">
                      {lang === 'pt' ? (
                        <>
                          Baixe o instalador no site oficial:{' '}
                          <a 
                            href="https://www.python.org/downloads/" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-indigo-600 underline font-bold hover:text-indigo-800"
                          >
                            python.org/downloads
                          </a>.
                          <br />
                          <strong className="text-red-700 block mt-2.5 p-3 bg-red-50 border border-red-200 rounded-xl text-xs sm:text-sm">
                            ⚠️ ATENÇÃO OBRIGATÓRIA: Na PRIMEIRA tela do instalador do Python, marque a caixinha "Add Python to PATH" antes de clicar no botão Install Now!
                          </strong>
                        </>
                      ) : (
                        <>
                          Download the official installer at:{' '}
                          <a 
                            href="https://www.python.org/downloads/" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-indigo-600 underline font-bold hover:text-indigo-800"
                          >
                            python.org/downloads
                          </a>.
                          <br />
                          <strong className="text-red-700 block mt-2.5 p-3 bg-red-50 border border-red-200 rounded-xl text-xs sm:text-sm">
                            ⚠️ CRITICAL: On the VERY FIRST screen of the Python installer, check the box "Add Python to PATH" before clicking Install Now!
                          </strong>
                        </>
                      )}
                    </p>
                  </div>

                  {/* STEP 2: FFMPEG */}
                  <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-indigo-600 text-white font-extrabold text-sm flex items-center justify-center shadow-sm shrink-0">
                        2
                      </span>
                      <h4 className="text-base font-extrabold text-gray-900">
                        {lang === 'pt' ? 'Instalar o FFmpeg (1 Comando)' : 'Install FFmpeg (1 Command)'}
                      </h4>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed font-medium">
                      {lang === 'pt'
                        ? 'O FFmpeg é a biblioteca que processa áudio, corta os vídeos e sincroniza legendas. No Windows, abra o PowerShell e execute:'
                        : 'FFmpeg cuts videos and syncs subtitles. On Windows, open PowerShell and run:'}
                    </p>
                    
                    <div className="bg-gray-900 text-emerald-400 border border-gray-800 rounded-xl p-3.5 font-mono text-xs sm:text-sm flex items-center justify-between">
                      <code>winget install Gyan.FFmpeg</code>
                      <button
                        onClick={() => copyToClipboard('winget install Gyan.FFmpeg', 'cmd-ffmpeg')}
                        className="p-1.5 hover:text-white text-gray-400 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors ml-2 shrink-0"
                        title="Copiar comando"
                      >
                        {copiedIndex === 'cmd-ffmpeg' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                    <span className="text-xs text-gray-500 block font-medium">
                      {lang === 'pt' ? 'No Mac (Terminal): ' : 'On Mac (Terminal): '}
                      <code className="text-indigo-600 font-mono font-bold">brew install ffmpeg</code>
                    </span>
                  </div>

                  {/* STEP 3: AUTOMATIC INSTALLER */}
                  <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-indigo-600 text-white font-extrabold text-sm flex items-center justify-center shadow-sm shrink-0">
                        3
                      </span>
                      <h4 className="text-base font-extrabold text-gray-900">
                        {lang === 'pt' ? 'Executar o Script Instalador Automático' : 'Run the Automated Installer Script'}
                      </h4>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed font-medium">
                      {lang === 'pt'
                        ? 'Coloque o arquivo "instalar_windows.bat" na mesma pasta dos arquivos do software e dê dois cliques nele. Ele criará o ambiente virtual isolado e baixará todas as dependências automaticamente.'
                        : 'Put the "instalar_windows.bat" script in the software directory and double-click it. It creates the virtual environment and installs all dependencies automatically.'}
                    </p>
                    <div className="pt-1">
                      <button
                        onClick={() => handleDownloadFile('instalar_windows.bat', windowsBatInstaller)}
                        className="bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 shadow-md shadow-green-500/20 transition-all"
                      >
                        <Download className="w-4 h-4" />
                        <span>{lang === 'pt' ? 'Baixar instalador_windows.bat' : 'Download Windows Installer (.bat)'}</span>
                      </button>
                    </div>
                  </div>

                  {/* STEP 4: OPENAI KEY */}
                  <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-indigo-600 text-white font-extrabold text-sm flex items-center justify-center shadow-sm shrink-0">
                        4
                      </span>
                      <h4 className="text-base font-extrabold text-gray-900">
                        {lang === 'pt' ? 'Configurar a Chave OpenAI no arquivo .env' : 'Configure OpenAI Key in .env'}
                      </h4>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed font-medium">
                      {lang === 'pt' ? (
                        <>
                          1. Acesse{' '}
                          <a 
                            href="https://platform.openai.com/api-keys" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-indigo-600 underline font-bold hover:text-indigo-800"
                          >
                            platform.openai.com/api-keys
                          </a>{' '}
                          e crie sua chave secreta.
                          <br />
                          2. Abra o arquivo <code className="bg-gray-200 px-1.5 py-0.5 rounded text-indigo-700 font-mono text-xs">.env</code> com o Bloco de Notas e cole a sua chave:
                        </>
                      ) : (
                        <>
                          1. Go to{' '}
                          <a 
                            href="https://platform.openai.com/api-keys" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-indigo-600 underline font-bold hover:text-indigo-800"
                          >
                            platform.openai.com/api-keys
                          </a>{' '}
                          and create your secret API key.
                          <br />
                          2. Open the <code className="bg-gray-200 px-1.5 py-0.5 rounded text-indigo-700 font-mono text-xs">.env</code> file with Notepad and paste the key:
                        </>
                      )}
                    </p>

                    <div className="bg-gray-900 text-indigo-300 border border-gray-800 rounded-xl p-3.5 font-mono text-xs sm:text-sm flex items-center justify-between">
                      <code>OPENAI_API_KEY=sk-proj-sua_chave_aqui</code>
                      <button
                        onClick={() => copyToClipboard('OPENAI_API_KEY=sk-proj-sua_chave_aqui', 'cmd-env')}
                        className="p-1.5 hover:text-white text-gray-400 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors ml-2 shrink-0"
                      >
                        {copiedIndex === 'cmd-env' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>

                    <p className="text-xs text-gray-500 font-medium">
                      {lang === 'pt'
                        ? 'Lembre-se de colocar ao menos $5 de recarga pré-paga em platform.openai.com/billing para a API de desenvolvedor ficar ativa.'
                        : 'Remember to deposit at least $5 prepaid credits in platform.openai.com/billing to activate the developer API.'}
                    </p>
                  </div>

                  {/* READY / LAUNCH SUCCESS CARD */}
                  <div className="bg-green-50 border border-green-200 rounded-2xl p-5 space-y-2">
                    <h4 className="text-base font-extrabold text-green-900 flex items-center gap-2">
                      <Zap className="w-5 h-5 text-amber-500" />
                      <span>{lang === 'pt' ? 'Tudo Pronto! Como Abrir e Usar:' : 'All Done! How to Launch the Software:'}</span>
                    </h4>
                    <p className="text-sm text-green-800 font-medium">
                      {lang === 'pt'
                        ? 'Basta dar dois cliques no arquivo "iniciar_software.bat" (ou rodar ./run_software.sh no Mac). A interface do gerador abrirá imediatamente na sua máquina!'
                        : 'Simply double-click the "iniciar_software.bat" file (or run ./run_software.sh on Mac). The software dashboard will launch immediately on your screen!'}
                    </p>
                  </div>

                </div>
              )}

              {/* TAB 2: DOWNLOADS */}
              {activeTab === 'downloads' && (
                <div className="space-y-5">
                  <div>
                    <h3 className="text-lg font-extrabold text-gray-900">
                      {lang === 'pt' ? 'Arquivos Prontos para Download' : 'Ready Files for Download'}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                      {lang === 'pt'
                        ? 'Clique em qualquer botão para salvar o arquivo de configuração no seu computador:'
                        : 'Click to download all required scripts and setup files:'}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    
                    {/* DOWNLOAD 1: Windows installer */}
                    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="flex items-center gap-2 text-green-700 font-bold text-sm mb-1">
                          <Terminal className="w-4 h-4" />
                          <span>instalar_windows.bat</span>
                        </div>
                        <p className="text-xs text-gray-600 font-medium">
                          {lang === 'pt' 
                            ? 'Script automático que checa Python, FFmpeg, cria o venv e instala as dependências no Windows com 2 cliques.' 
                            : 'Automated 2-click script to install dependencies, Python checks, and venv on Windows.'}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDownloadFile('instalar_windows.bat', windowsBatInstaller)}
                        className="w-full py-2.5 bg-green-500 hover:bg-green-600 text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-colors shadow-sm"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{lang === 'pt' ? 'Baixar instalador_windows.bat' : 'Download Windows Script'}</span>
                      </button>
                    </div>

                    {/* DOWNLOAD 2: Windows launcher */}
                    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="flex items-center gap-2 text-amber-600 font-bold text-sm mb-1">
                          <Zap className="w-4 h-4" />
                          <span>iniciar_software.bat</span>
                        </div>
                        <p className="text-xs text-gray-600 font-medium">
                          {lang === 'pt' 
                            ? 'Atalho para dar 2 cliques e abrir o software diretamente no seu computador sem digitar nada no prompt.' 
                            : 'Quick 2-click launcher to run the software locally without typing in command prompt.'}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDownloadFile('iniciar_software.bat', startBatContent)}
                        className="w-full py-2.5 bg-gray-800 hover:bg-gray-900 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-sm"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{lang === 'pt' ? 'Baixar iniciar_software.bat' : 'Download Launcher (.bat)'}</span>
                      </button>
                    </div>

                    {/* DOWNLOAD 3: Mac/Linux installer */}
                    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="flex items-center gap-2 text-sky-700 font-bold text-sm mb-1">
                          <Laptop className="w-4 h-4" />
                          <span>install_mac_linux.sh</span>
                        </div>
                        <p className="text-xs text-gray-600 font-medium">
                          {lang === 'pt' 
                            ? 'Script em bash para configurar o ambiente e instalar dependências em macOS e distribuições Linux.' 
                            : 'Bash installer script to set up virtual environment and install dependencies on macOS / Linux.'}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDownloadFile('install_mac_linux.sh', macLinuxInstaller)}
                        className="w-full py-2.5 bg-gray-800 hover:bg-gray-900 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-sm"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{lang === 'pt' ? 'Baixar install_mac_linux.sh' : 'Download Mac/Linux (.sh)'}</span>
                      </button>
                    </div>

                    {/* DOWNLOAD 4: .env.example */}
                    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="flex items-center gap-2 text-indigo-700 font-bold text-sm mb-1">
                          <FileText className="w-4 h-4" />
                          <span>.env.example</span>
                        </div>
                        <p className="text-xs text-gray-600 font-medium">
                          {lang === 'pt' 
                            ? 'Modelo das variáveis de ambiente com campo pronto para inserir sua chave OPENAI_API_KEY.' 
                            : 'Preconfigured environment variables template ready for your OPENAI_API_KEY.'}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDownloadFile('.env.example', envExampleContent)}
                        className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-sm"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{lang === 'pt' ? 'Baixar .env.example' : 'Download .env.example'}</span>
                      </button>
                    </div>

                    {/* DOWNLOAD 5: requirements.txt */}
                    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="flex items-center gap-2 text-gray-800 font-bold text-sm mb-1">
                          <Code className="w-4 h-4 text-indigo-600" />
                          <span>requirements.txt</span>
                        </div>
                        <p className="text-xs text-gray-600 font-medium">
                          {lang === 'pt' 
                            ? 'Lista oficial de bibliotecas Python com versões testadas e compatíveis.' 
                            : 'Official list of Python dependencies with verified version compatibility.'}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDownloadFile('requirements.txt', requirementsTxtContent)}
                        className="w-full py-2.5 bg-gray-800 hover:bg-gray-900 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-sm"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{lang === 'pt' ? 'Baixar requirements.txt' : 'Download requirements.txt'}</span>
                      </button>
                    </div>

                    {/* DOWNLOAD 6: Quick Guide Text */}
                    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="flex items-center gap-2 text-amber-700 font-bold text-sm mb-1">
                          <BookOpen className="w-4 h-4 text-amber-500" />
                          <span>Guia_Instalacao.txt</span>
                        </div>
                        <p className="text-xs text-gray-600 font-medium">
                          {lang === 'pt' 
                            ? 'Manual rápido em texto puro com instruções resumidas para ler sem internet.' 
                            : 'Quick plain text manual with summary instructions for offline reference.'}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDownloadFile(
                          lang === 'pt' ? 'Guia_Instalacao_ClipSaaS.txt' : 'ClipSaaS_Install_Guide.txt',
                          quickGuideContent
                        )}
                        className="w-full py-2.5 bg-gray-800 hover:bg-gray-900 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-sm"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{lang === 'pt' ? 'Baixar Guia (.txt)' : 'Download Guide (.txt)'}</span>
                      </button>
                    </div>

                  </div>
                </div>
              )}

              {/* TAB 3: COMMANDS */}
              {activeTab === 'commands' && (
                <div className="space-y-5">
                  <div>
                    <h3 className="text-lg font-extrabold text-gray-900">
                      {lang === 'pt' ? 'Comandos do Terminal (Copiar com 1 Clique)' : 'Terminal Commands (1-Click Copy)'}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                      {lang === 'pt'
                        ? 'Se preferir executar manualmente no seu terminal, copie os comandos abaixo:'
                        : 'If you prefer executing manually via terminal, use the commands below:'}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2">
                    
                    {/* Command 1: FFmpeg */}
                    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-gray-800">
                          {lang === 'pt' ? '1. Instalar FFmpeg no Windows (PowerShell):' : '1. Install FFmpeg on Windows (PowerShell):'}
                        </span>
                        <span className="text-[11px] text-gray-500 font-mono">Windows</span>
                      </div>
                      <div className="bg-gray-900 text-emerald-400 border border-gray-800 rounded-xl p-3 font-mono text-xs sm:text-sm flex items-center justify-between">
                        <code>winget install Gyan.FFmpeg</code>
                        <button
                          onClick={() => copyToClipboard('winget install Gyan.FFmpeg', 'cmd-tab-ffmpeg')}
                          className="p-1.5 hover:text-white text-gray-400 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors ml-2"
                        >
                          {copiedIndex === 'cmd-tab-ffmpeg' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {/* Command 2: Create Venv */}
                    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-gray-800">
                          {lang === 'pt' ? '2. Criar ambiente virtual Python (venv):' : '2. Create Python virtual environment (venv):'}
                        </span>
                        <span className="text-[11px] text-gray-500 font-mono">Universal</span>
                      </div>
                      <div className="bg-gray-900 text-indigo-300 border border-gray-800 rounded-xl p-3 font-mono text-xs sm:text-sm flex items-center justify-between">
                        <code>python -m venv venv</code>
                        <button
                          onClick={() => copyToClipboard('python -m venv venv', 'cmd-tab-venv')}
                          className="p-1.5 hover:text-white text-gray-400 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors ml-2"
                        >
                          {copiedIndex === 'cmd-tab-venv' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {/* Command 3: Activate Venv */}
                    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-gray-800">
                          {lang === 'pt' ? '3. Ativar o ambiente virtual (Windows):' : '3. Activate virtual environment (Windows):'}
                        </span>
                        <span className="text-[11px] text-gray-500 font-mono">Windows</span>
                      </div>
                      <div className="bg-gray-900 text-indigo-300 border border-gray-800 rounded-xl p-3 font-mono text-xs sm:text-sm flex items-center justify-between">
                        <code>venv\Scripts\activate</code>
                        <button
                          onClick={() => copyToClipboard('venv\\Scripts\\activate', 'cmd-tab-act-win')}
                          className="p-1.5 hover:text-white text-gray-400 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors ml-2"
                        >
                          {copiedIndex === 'cmd-tab-act-win' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {/* Command 4: Activate Venv Mac */}
                    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-gray-800">
                          {lang === 'pt' ? '4. Ativar o ambiente virtual (Mac / Linux):' : '4. Activate virtual environment (Mac / Linux):'}
                        </span>
                        <span className="text-[11px] text-gray-500 font-mono">macOS / Linux</span>
                      </div>
                      <div className="bg-gray-900 text-indigo-300 border border-gray-800 rounded-xl p-3 font-mono text-xs sm:text-sm flex items-center justify-between">
                        <code>source venv/bin/activate</code>
                        <button
                          onClick={() => copyToClipboard('source venv/bin/activate', 'cmd-tab-act-mac')}
                          className="p-1.5 hover:text-white text-gray-400 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors ml-2"
                        >
                          {copiedIndex === 'cmd-tab-act-mac' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {/* Command 5: Install Requirements */}
                    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-gray-800">
                          {lang === 'pt' ? '5. Instalar bibliotecas necessárias:' : '5. Install required packages:'}
                        </span>
                        <span className="text-[11px] text-gray-500 font-mono">Pip</span>
                      </div>
                      <div className="bg-gray-900 text-emerald-400 border border-gray-800 rounded-xl p-3 font-mono text-xs sm:text-sm flex items-center justify-between">
                        <code>pip install -r requirements.txt</code>
                        <button
                          onClick={() => copyToClipboard('pip install -r requirements.txt', 'cmd-tab-req')}
                          className="p-1.5 hover:text-white text-gray-400 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors ml-2"
                        >
                          {copiedIndex === 'cmd-tab-req' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {/* Command 6: Start App */}
                    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-gray-800">
                          {lang === 'pt' ? '6. Iniciar o gerador de cortes:' : '6. Start the clip generator:'}
                        </span>
                        <span className="text-[11px] text-gray-500 font-mono">Executar</span>
                      </div>
                      <div className="bg-gray-900 text-amber-300 border border-gray-800 rounded-xl p-3 font-mono text-xs sm:text-sm flex items-center justify-between">
                        <code>python app.py</code>
                        <button
                          onClick={() => copyToClipboard('python app.py', 'cmd-tab-run')}
                          className="p-1.5 hover:text-white text-gray-400 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors ml-2"
                        >
                          {copiedIndex === 'cmd-tab-run' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {/* TAB 4: TROUBLESHOOTING (COMMON PROBLEMS & SIMPLE FIXES) */}
              {activeTab === 'troubleshoot' && (
                <div className="space-y-5">
                  <div>
                    <h3 className="text-lg font-extrabold text-gray-900">
                      {lang === 'pt' ? 'Solução Direta para Erros Comuns' : 'Direct Solutions for Common Errors'}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                      {lang === 'pt'
                        ? 'Como resolver rapidamente os 3 imprevistos mais comuns de configuração:'
                        : 'How to quickly resolve the 3 most common installation hiccups:'}
                    </p>
                  </div>

                  <div className="space-y-4 pt-2">
                    
                    {/* ERROR 1 */}
                    <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-5 space-y-2">
                      <h4 className="text-sm sm:text-base font-extrabold text-amber-900 flex items-center gap-2">
                        <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                        <span>{lang === 'pt' ? '1. "ffmpeg não é reconhecido como um comando interno"' : '1. "ffmpeg is not recognized as an internal or external command"'}</span>
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-medium">
                        {lang === 'pt' ? (
                          <>
                            <strong>Motivo:</strong> O prompt ou terminal estava aberto antes da instalação do FFmpeg finalizar.
                            <br />
                            <strong>Solução:</strong> Feche todas as janelas do terminal, instale digitando <code className="bg-white border border-gray-300 px-1.5 py-0.5 text-emerald-700 font-mono text-xs rounded">winget install Gyan.FFmpeg</code> e abra um novo terminal. Se ainda persistir, reinicie o computador para o Windows atualizar as variáveis de ambiente.
                          </>
                        ) : (
                          <>
                            <strong>Cause:</strong> Terminal was open before FFmpeg finished installing.
                            <br />
                            <strong>Fix:</strong> Close all terminal windows, run <code className="bg-white border border-gray-300 px-1.5 py-0.5 text-emerald-700 font-mono text-xs rounded">winget install Gyan.FFmpeg</code> and open a fresh terminal. If needed, restart your PC to refresh system environment variables.
                          </>
                        )}
                      </p>
                    </div>

                    {/* ERROR 2 */}
                    <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-5 space-y-2">
                      <h4 className="text-sm sm:text-base font-extrabold text-amber-900 flex items-center gap-2">
                        <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                        <span>{lang === 'pt' ? '2. Quando digito "python", abre a Microsoft Store' : '2. Typing "python" opens the Microsoft Store'}</span>
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-medium">
                        {lang === 'pt' ? (
                          <>
                            <strong>Motivo:</strong> O Windows possui um atalho padrão que redireciona chamadas do python para a loja.
                            <br />
                            <strong>Solução:</strong> No Iniciar do Windows, pesquise por "Aliases de execução de aplicativo" (App execution aliases) e desative as chaves de "Python" e "Python3". Depois instale o Python marcando a caixinha "Add Python to PATH".
                          </>
                        ) : (
                          <>
                            <strong>Cause:</strong> Windows default alias redirects unlinked python calls to the Microsoft Store.
                            <br />
                            <strong>Fix:</strong> In Windows Start search, type "Manage app execution aliases" and toggle OFF both "Python" and "Python3". Then reinstall Python with "Add Python to PATH" checked.
                          </>
                        )}
                      </p>
                    </div>

                    {/* ERROR 3 */}
                    <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-5 space-y-2">
                      <h4 className="text-sm sm:text-base font-extrabold text-amber-900 flex items-center gap-2">
                        <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                        <span>{lang === 'pt' ? '3. Erro na OpenAI: "insufficient_quota"' : '3. OpenAI API Error: "insufficient_quota"'}</span>
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-medium">
                        {lang === 'pt' ? (
                          <>
                            <strong>Motivo:</strong> A API de desenvolvedor da OpenAI requer recarga pré-paga ativa (a assinatura do ChatGPT Plus mensal de $20 é separada e não cobre a API).
                            <br />
                            <strong>Solução:</strong> Acesse <a href="https://platform.openai.com/billing" target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline font-bold hover:text-indigo-800">platform.openai.com/billing</a> e adicione $5 de créditos. Com $5 você processa e corta mais de 25 horas de vídeo.
                          </>
                        ) : (
                          <>
                            <strong>Cause:</strong> Developer API requires prepaid API credits (ChatGPT Plus subscription is separate from developer API billing).
                            <br />
                            <strong>Fix:</strong> Go to <a href="https://platform.openai.com/billing" target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline font-bold hover:text-indigo-800">platform.openai.com/billing</a> and deposit $5. $5 is enough to transcribe and clip over 25 hours of video.
                          </>
                        )}
                      </p>
                    </div>

                  </div>
                </div>
              )}

            </div>

          </div>

        </div>
      </main>

      {/* FOOTER (MATCHES SALES PAGE STYLE) */}
      <footer className="mt-16 border-t border-gray-200 bg-white py-8 text-center text-xs text-gray-500 font-medium">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} CLIPSAAS. {lang === 'pt' ? 'Todos os direitos reservados.' : 'All rights reserved.'}</p>
          <div className="flex items-center gap-4">
            <button onClick={() => switchLanguage(lang === 'pt' ? 'en' : 'pt')} className="text-gray-600 hover:text-indigo-600 underline">
              {lang === 'pt' ? 'Switch to English' : 'Mudar para Português'}
            </button>
            <span>•</span>
            <a href="/" className="text-gray-600 hover:text-indigo-600 underline">
              {lang === 'pt' ? 'Página Principal' : 'Home'}
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}
