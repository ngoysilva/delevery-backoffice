import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface ThreeDotsLoaderProps {
  open: boolean;
  message?: string;
}

const ThreeDotsLoader: React.FC<ThreeDotsLoaderProps> = ({
  open,
  message = "Loading...",
}) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  if (!mounted || !open) return null;

  const content = (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      {/* Overlay transparent pour voir l'app en arrière-plan */}
      <div
        className="fixed inset-0 bg-black/20 backdrop-blur-[1px] transition-opacity duration-300"
        style={{
          animation: "fade-in 0.3s ease-out",
        }}
      />

      {/* Loader container matching Dialog styling */}
      <div
        className="relative z-[10000] w-auto max-w-md mx-4"
        style={{
          animation: "zoom-in 0.3s ease-out, fade-in 0.3s ease-out",
        }}
      >
        {/* Card-like loader with glass morphism effect */}
        <div className="bg-white/95 dark:bg-primary/95 rounded-xl shadow-2xl  dark:border-gray-600/60 backdrop-blur-md p-6">
          {/* Loader dots */}
          <div className="flex justify-center space-x-2 mb-3">
            <div
              className="h-3 w-3 rounded-full bg-white animate-bounce"
              style={{
                animationDelay: "0ms",
                animationDuration: "1.4s",
                animationIterationCount: "infinite",
              }}
            />
            <div
              className="h-3 w-3 rounded-full bg-white animate-bounce"
              style={{
                animationDelay: "200ms",
                animationDuration: "1.4s",
                animationIterationCount: "infinite",
              }}
            />
            <div
              className="h-3 w-3 rounded-full bg-white animate-bounce"
              style={{
                animationDelay: "400ms",
                animationDuration: "1.4s",
                animationIterationCount: "infinite",
              }}
            />
          </div>

          {/* Loading message */}
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300 text-center">
            {message}
          </p>
        </div>
      </div>
    </div>
  );

  return createPortal(content, document.body);
};

export default ThreeDotsLoader;
