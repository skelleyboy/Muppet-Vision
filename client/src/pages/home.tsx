import { useState, useEffect, useCallback, useRef } from "react";

export default function Home() {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [mouthState, setMouthState] = useState<"smile" | "open" | "wide" | "oh">("smile");
  const [tiltAngle, setTiltAngle] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isTalkingRef = useRef(false);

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

  const handleClick = useCallback(() => {
    if (isTalkingRef.current) return;
    isTalkingRef.current = true;
    const talkSequence = ["wide", "open", "oh", "smile", "open", "wide", "oh", "open", "smile"] as const;
    let i = 0;
    const interval = setInterval(() => {
      if (i < talkSequence.length) {
        setMouthState(talkSequence[i]);
        i++;
      } else {
        clearInterval(interval);
        setMouthState("smile");
        isTalkingRef.current = false;
      }
    }, 80);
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

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;
    
    const runTalkCycle = () => {
      if (isTalkingRef.current) {
        timeoutId = setTimeout(runTalkCycle, 500);
        return;
      }
      
      isTalkingRef.current = true;
      const sequence = ["open", "wide", "oh", "open", "smile"] as const;
      let i = 0;
      
      const step = () => {
        if (i < sequence.length) {
          setMouthState(sequence[i]);
          i++;
          setTimeout(step, 100 + Math.random() * 100);
        } else {
          setMouthState("smile");
          isTalkingRef.current = false;
          timeoutId = setTimeout(runTalkCycle, 2000 + Math.random() * 3000);
        }
      };
      
      step();
    };
    
    timeoutId = setTimeout(runTalkCycle, 2000 + Math.random() * 2000);
    
    return () => clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    const tiltInterval = setInterval(() => {
      setTiltAngle((Math.random() - 0.5) * 4);
    }, 10000 + Math.random() * 5000);

    return () => clearInterval(tiltInterval);
  }, []);

  const calculatePupilPosition = (eyeX: number, eyeY: number) => {
    const dx = mousePos.x - eyeX;
    const dy = mousePos.y - eyeY;
    const maxOffset = 18;
    const offsetX = dx * maxOffset * 2;
    const offsetY = dy * maxOffset * 1.5;
    return { x: offsetX, y: offsetY };
  };

  const leftPupil = calculatePupilPosition(0.35, 0.35);
  const rightPupil = calculatePupilPosition(0.65, 0.35);

  const getMouthPath = () => {
    switch (mouthState) {
      case "smile":
        return "M 80 120 Q 150 180 220 120";
      case "open":
        return "M 80 130 Q 150 200 220 130 Q 150 160 80 130";
      case "wide":
        return "M 70 120 Q 150 220 230 120 Q 150 170 70 120";
      case "oh":
        return "M 120 100 Q 150 80 180 100 Q 200 150 150 180 Q 100 150 120 100";
      default:
        return "M 80 120 Q 150 180 220 120";
    }
  };

  return (
    <div
      ref={containerRef}
      onClick={handleClick}
      className="w-screen h-screen bg-gradient-to-b from-green-400 to-green-600 dark:from-green-600 dark:to-green-800 overflow-hidden cursor-pointer select-none flex items-center justify-center"
      data-testid="muppet-container"
    >
      <div
        className="relative"
        style={{
          width: "min(90vw, 90vh)",
          height: "min(90vw, 90vh)",
        }}
      >
        <div
          className="absolute inset-0 animate-breathe transition-transform duration-1000 ease-out"
          style={{
            transform: `rotate(${tiltAngle}deg)`,
          }}
        >
        <div className="absolute inset-0 rounded-full bg-green-500 dark:bg-green-700 shadow-2xl" />

        <div className="absolute inset-0 rounded-full opacity-30 bg-gradient-to-br from-green-300 to-transparent" />

        <div className="absolute top-[8%] left-[12%] w-[35%] h-[25%]">
          <div
            className="w-full h-full bg-white rounded-full shadow-lg flex items-center justify-center relative overflow-hidden transition-all duration-150"
            style={{
              transform: isBlinking ? "scaleY(0.1)" : "scaleY(1)",
              borderRadius: "50% / 40%",
            }}
            data-testid="eye-left"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-gray-100 to-white rounded-full" />
            
            <div
              className="w-[40%] h-[55%] bg-gray-900 rounded-full relative transition-all duration-150 ease-out"
              style={{
                transform: `translate(${leftPupil.x}px, ${leftPupil.y}px)`,
              }}
              data-testid="pupil-left"
            >
              <div className="absolute top-[15%] right-[20%] w-[25%] h-[25%] bg-white rounded-full" />
              <div className="absolute bottom-[25%] left-[25%] w-[15%] h-[15%] bg-white rounded-full opacity-60" />
            </div>
          </div>
        </div>

        <div className="absolute top-[8%] right-[12%] w-[35%] h-[25%]">
          <div
            className="w-full h-full bg-white rounded-full shadow-lg flex items-center justify-center relative overflow-hidden transition-all duration-150"
            style={{
              transform: isBlinking ? "scaleY(0.1)" : "scaleY(1)",
              borderRadius: "50% / 40%",
            }}
            data-testid="eye-right"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-gray-100 to-white rounded-full" />
            
            <div
              className="w-[40%] h-[55%] bg-gray-900 rounded-full relative transition-all duration-150 ease-out"
              style={{
                transform: `translate(${rightPupil.x}px, ${rightPupil.y}px)`,
              }}
              data-testid="pupil-right"
            >
              <div className="absolute top-[15%] right-[20%] w-[25%] h-[25%] bg-white rounded-full" />
              <div className="absolute bottom-[25%] left-[25%] w-[15%] h-[15%] bg-white rounded-full opacity-60" />
            </div>
          </div>
        </div>

        <div
          className="absolute top-[35%] left-1/2 -translate-x-1/2 w-[8%] h-[10%] bg-green-600 dark:bg-green-800 rounded-full shadow-inner"
          style={{ borderRadius: "50% / 60%" }}
        />

        <div className="absolute top-[50%] left-1/2 -translate-x-1/2 w-[60%] h-[35%]">
          <svg
            viewBox="0 0 300 200"
            className="w-full h-full"
            data-testid="mouth"
          >
            <defs>
              <linearGradient id="mouthGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#7c2d12" />
                <stop offset="100%" stopColor="#450a0a" />
              </linearGradient>
              <linearGradient id="tongueGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f87171" />
                <stop offset="100%" stopColor="#dc2626" />
              </linearGradient>
            </defs>
            
            <path
              d={getMouthPath()}
              fill="url(#mouthGradient)"
              stroke="#1c1917"
              strokeWidth="4"
              className="transition-all duration-200 ease-out"
            />

            {(mouthState === "open" || mouthState === "wide") && (
              <ellipse
                cx="150"
                cy="165"
                rx="35"
                ry="20"
                fill="url(#tongueGradient)"
                className="transition-all duration-200"
              />
            )}

            {mouthState === "smile" && (
              <>
                <rect x="100" y="115" width="12" height="15" rx="2" fill="white" />
                <rect x="118" y="113" width="12" height="18" rx="2" fill="white" />
                <rect x="136" y="112" width="12" height="20" rx="2" fill="white" />
                <rect x="154" y="112" width="12" height="20" rx="2" fill="white" />
                <rect x="172" y="113" width="12" height="18" rx="2" fill="white" />
                <rect x="190" y="115" width="12" height="15" rx="2" fill="white" />
              </>
            )}
          </svg>
        </div>

        <div
          className="absolute top-[48%] left-[20%] w-[12%] h-[8%] bg-pink-400/40 rounded-full blur-md"
        />
        <div
          className="absolute top-[48%] right-[20%] w-[12%] h-[8%] bg-pink-400/40 rounded-full blur-md"
        />

        <div className="absolute inset-0 rounded-full pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-3 bg-green-700/30 dark:bg-green-900/30 rounded-full"
              style={{
                left: `${15 + Math.random() * 70}%`,
                top: `${10 + Math.random() * 30}%`,
                transform: `rotate(${Math.random() * 360}deg)`,
              }}
            />
          ))}
        </div>
        </div>
      </div>

      <div
        className="absolute bottom-4 right-4 text-green-800/20 dark:text-green-300/20 text-xs font-mono"
        data-testid="text-watermark"
      >
        Watching...
      </div>
    </div>
  );
}
