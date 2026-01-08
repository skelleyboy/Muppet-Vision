import { useState, useEffect, useCallback, useRef } from "react";

export default function Home() {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [isBlinking, setIsBlinking] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      setMousePos({ x: Math.max(0, Math.min(1, x)), y: Math.max(0, Math.min(1, y)) });
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    setMousePos({ x: 0.5, y: 0.5 });
    setIsBlinking(true);
    setTimeout(() => setIsBlinking(false), 150);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
      container.addEventListener("mouseleave", handleMouseLeave);
      return () => {
        container.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("mouseleave", handleMouseLeave);
      };
    }
  }, [handleMouseMove, handleMouseLeave]);

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 3000 + Math.random() * 2000);

    return () => clearInterval(blinkInterval);
  }, []);

  const calculatePupilPosition = (eyeX: number) => {
    const dx = mousePos.x - eyeX;
    const dy = mousePos.y - 0.5;
    const maxOffset = 25;
    const offsetX = dx * maxOffset * 2;
    const offsetY = dy * maxOffset * 2;
    return { x: offsetX, y: offsetY };
  };

  const leftPupil = calculatePupilPosition(0.3);
  const rightPupil = calculatePupilPosition(0.7);

  return (
    <div
      ref={containerRef}
      className="w-screen h-screen bg-black overflow-hidden cursor-none flex items-center justify-center gap-[8vw]"
      data-testid="muppet-container"
    >
      <div
        className="w-[28vmin] h-[28vmin] bg-white rounded-full shadow-2xl flex items-center justify-center relative transition-all duration-150"
        style={{
          transform: isBlinking ? "scaleY(0.08)" : "scaleY(1)",
        }}
        data-testid="eye-left"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-gray-100 to-white rounded-full" />
        
        <div
          className="w-[45%] h-[45%] bg-gray-900 rounded-full relative transition-all duration-150 ease-out"
          style={{
            transform: `translate(${leftPupil.x}px, ${leftPupil.y}px)`,
          }}
          data-testid="pupil-left"
        >
          <div className="absolute top-[12%] right-[15%] w-[30%] h-[30%] bg-white rounded-full" />
        </div>
      </div>

      <div
        className="w-[28vmin] h-[28vmin] bg-white rounded-full shadow-2xl flex items-center justify-center relative transition-all duration-150"
        style={{
          transform: isBlinking ? "scaleY(0.08)" : "scaleY(1)",
        }}
        data-testid="eye-right"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-gray-100 to-white rounded-full" />
        
        <div
          className="w-[45%] h-[45%] bg-gray-900 rounded-full relative transition-all duration-150 ease-out"
          style={{
            transform: `translate(${rightPupil.x}px, ${rightPupil.y}px)`,
          }}
          data-testid="pupil-right"
        >
          <div className="absolute top-[12%] right-[15%] w-[30%] h-[30%] bg-white rounded-full" />
        </div>
      </div>
    </div>
  );
}
