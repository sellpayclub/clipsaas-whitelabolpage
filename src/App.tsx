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
      
      // Send Server-Side Event (CAPI)
      const em = localStorage.getItem('user_em') || undefined;
      const ph = localStorage.getItem('user_ph') || undefined;
      
      fetch('/api/pixel/event', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          eventName: 'PageView',
          eventUrl: window.location.href,
          userData: {
            em,
            ph
          }
        })
      }).catch(err => console.error('Failed to send CAPI event', err));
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
