import { useState, useEffect } from 'react';
import { Timer } from 'lucide-react';

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const tomorrow = new Date();
      tomorrow.setHours(24, 0, 0, 0); // Midnight
      
      const difference = tomorrow.getTime() - now.getTime();
      
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);
      
      setTimeLeft(
        `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
      );
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center gap-1 sm:gap-1.5 bg-red-50 text-red-600 p-2.5 sm:p-4 rounded-xl border border-red-100 mt-3 sm:mt-5 w-full">
      <div className="flex items-center justify-center gap-1.5 sm:gap-2 font-bold text-xs sm:text-sm md:text-base text-center leading-tight">
        <Timer className="w-4 h-4 sm:w-5 sm:h-5 animate-pulse shrink-0" />
        <span>O lote vira amanhã e o preço sobe para R$ 147,00 em:</span>
      </div>
      <span className="font-black text-xl sm:text-2xl md:text-3xl tabular-nums tracking-tight">{timeLeft}</span>
    </div>
  );
}
