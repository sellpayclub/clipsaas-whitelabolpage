export function trackPixelEvent(eventName: string) {
  if (typeof window !== 'undefined' && (window as any).fbq) {
    (window as any).fbq('track', eventName);
    
    // Send Server-Side Event (CAPI)
    const em = localStorage.getItem('user_em') || undefined;
    const ph = localStorage.getItem('user_ph') || undefined;
    
    fetch('/api/pixel/event', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        eventName: eventName,
        eventUrl: window.location.href,
        userData: {
          em,
          ph
        }
      })
    }).catch(err => console.error(`Failed to send CAPI event ${eventName}`, err));
  }
}
