import { useEffect, useState } from 'react';
import HomePT from './pages/HomePT';
import HomeEN from './pages/HomeEN';
import HomeES from './pages/HomeES';

export default function App() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => setPath(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  if (path === '/esp') {
    return <HomeES />;
  }
  
  if (path === '/en') {
    return <HomeEN />;
  }

  return <HomePT />;
}

