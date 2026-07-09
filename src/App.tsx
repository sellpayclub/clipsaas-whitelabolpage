import { useEffect, useState } from 'react';
import HomePT from './pages/HomePT';
import HomeEN from './pages/HomeEN';
import HomeES from './pages/HomeES';
import HomeProdutorPT from './pages/HomeProdutorPT';
import Quiz from './pages/Quiz';

export default function App() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => setPath(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'PageView');
    }
  }, [path]);

  if (path === '/esp') {
    return <HomeES />;
  }
  
  if (path === '/en') {
    return <HomeEN />;
  }

  if (path === '/oferta') {
    return <HomePT />;
  }

  if (path === '/produtor') {
    return <HomeProdutorPT />;
  }

  // Default route is the quiz
  return <Quiz />;
}
