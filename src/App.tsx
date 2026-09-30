import { useEffect, useState } from 'react';
import HomePT from './pages/HomePT';
import HomeProdutorPT from './pages/HomeProdutorPT';
import HomeClipperEN from './pages/HomeClipperEN';
import HomeCreatorEN from './pages/HomeCreatorEN';
import QuizEN from './pages/QuizEN';
import HomeES from './pages/HomeES';
import Quiz from './pages/Quiz';
import MembersArea from './pages/MembersArea';
import EnzoGabriel from './pages/EnzoGabriel';
import QuizEnzo from './pages/QuizEnzo';
import { trackPixelEvent } from './pixel';

export default function App() {
  const [path, setPath] = useState(window.location.pathname.replace(/\/+$/, '') || '/');

  useEffect(() => {
    const handlePopState = () => {
      setPath(window.location.pathname.replace(/\/+$/, '') || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    trackPixelEvent('PageView');
  }, [path]);

  // Spanish route
  if (path === '/esp') {
    return <HomeES />;
  }

  // Members Area Routes (English)
  if (
    path === '/members' || 
    path === '/en/members' || 
    path === '/members-area' || 
    path === '/en/members-area' ||
    path === '/member' ||
    path === '/en/member'
  ) {
    return <MembersArea initialLang="en" />;
  }

  // Members Area Routes (Portuguese)
  if (
    path === '/membros' || 
    path === '/pt/membros' || 
    path === '/area-membros' || 
    path === '/area-de-membros' ||
    path === '/aluno' ||
    path === '/alunos' ||
    path === '/membro'
  ) {
    return <MembersArea initialLang="pt" />;
  }

  // English Quiz routes
  if (path === '/en' || path === '/en/quiz' || path === '/quiz-en' || path === '/en-quiz') {
    return <QuizEN />;
  }

  // English Clipper Sales Page routes
  if (path === '/en/clipper' || path === '/en/clippers' || path === '/en/offer' || path === '/en-clipper') {
    return <HomeClipperEN />;
  }

  // English Creator/Producer Sales Page routes
  if (
    path === '/en/creator' ||
    path === '/en/creators' ||
    path === '/en/producer' ||
    path === '/en/producers' ||
    path === '/en-creator' ||
    path === '/en-producer'
  ) {
    return <HomeCreatorEN />;
  }

  // Portuguese Sales Page routes
  if (path === '/oferta') {
    return <HomePT />;
  }

  if (path === '/produtor') {
    return <HomeProdutorPT />;
  }

  // Enzo Gabriel Pre-VSL Quiz routes
  if (
    path === '/enzo' || 
    path === '/quiz-enzo' || 
    path === '/enzo-quiz' || 
    path === '/quizenzo' ||
    path === '/aula-enzo' ||
    path === '/aula'
  ) {
    return <QuizEnzo />;
  }

  // Enzo Gabriel VSL + Clipadores Delayed Sales Page route
  if (path === '/enzogabriel' || path === '/enzo-gabriel') {
    return <EnzoGabriel />;
  }

  // Default route is the Portuguese quiz
  return <Quiz />;
}

