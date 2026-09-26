import { useState, useEffect } from 'react';
import { Timer } from 'lucide-react';

interface CountdownTimerProps {
  label?: string;
  nextPrice?: string;
}

export default function CountdownTimer({ label, nextPrice }: CountdownTimerProps) {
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

  const displayNextPrice = nextPrice ?? "R$ 97,00";

  return (
    <div className="flex flex-col items-center justify-center gap-2 sm:gap-3 bg-red-50 text-red-700 p-4 sm:p-5 rounded-2xl border border-red-200 mt-4 sm:mt-6 w-full shadow-sm">
      <div className="flex items-center justify-center gap-2 font-bold text-base sm:text-lg md:text-xl text-center leading-tight">
        <Timer className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse shrink-0 text-red-600" />
        {label ? (
          <span>{label} <span className="font-black text-red-700">{displayNextPrice}</span>:</span>
        ) : (
          <span>O lote vira amanhã e o preço sobe para <span className="font-black text-red-700">{displayNextPrice}</span> em:</span>
        )}
      </div>
      <span className="font-black text-3xl sm:text-4xl md:text-5xl tabular-nums tracking-tight text-red-600 drop-shadow-sm">{timeLeft}</span>
    </div>
  );
}
