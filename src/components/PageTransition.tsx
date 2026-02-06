import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

interface PageTransitionProps {
  children: React.ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
  const [isVisible, setIsVisible] = useState(true);
  const location = useLocation();

  useEffect(() => {
    setIsVisible(false);
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 300);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <div
      className={`transition-all duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <style>{`
        @keyframes pageTransitionIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .page-enter {
          animation: pageTransitionIn 0.3s ease-out;
        }
      `}</style>
      <div className={isVisible ? 'page-enter' : ''}>
        {children}
      </div>
    </div>
  );
}
