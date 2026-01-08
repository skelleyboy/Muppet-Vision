import { useState, useEffect, useCallback, useRef, useMemo } from "react";

const FACE_COLORS = [
  { bg: "from-purple-500 to-purple-700" },
  { bg: "from-blue-500 to-blue-700" },
  { bg: "from-pink-500 to-pink-700" },
  { bg: "from-orange-500 to-orange-700" },
  { bg: "from-green-500 to-green-700" },
  { bg: "from-red-500 to-red-700" },
  { bg: "from-teal-500 to-teal-700" },
  { bg: "from-yellow-500 to-yellow-600" },
  { bg: "from-indigo-500 to-indigo-700" },
  { bg: "from-cyan-400 to-cyan-600" },
];

const EYE_STYLES = [
  { size: "w-[30vmin] h-[30vmin]", pupilSize: "w-[50%] h-[50%]" },
  { size: "w-[35vmin] h-[25vmin]", pupilSize: "w-[40%] h-[55%]" },
  { size: "w-[28vmin] h-[32vmin]", pupilSize: "w-[45%] h-[45%]" },
  { size: "w-[32vmin] h-[28vmin]", pupilSize: "w-[48%] h-[48%]" },
];

const MOUTH_STYLES = ["wide-smile", "fangs", "open", "silly"] as const;

export default function Home() {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [mouthOpen, setMouthOpen] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const { colorIndex, eyeStyleIndex, mouthStyle } = useMemo(() => ({
    colorIndex: Math.floor(Math.random() * FACE_COLORS.length),
    eyeStyleIndex: Math.floor(Math.random() * EYE_STYLES.length),
    mouthStyle: MOUTH_STYLES[Math.floor(Math.random() * MOUTH_STYLES.length)],
  }), []);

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

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;
    
    const animateMouth = () => {
      const talkDuration = 500 + Math.random() * 1500;
      const startTime = Date.now();
      
      const animate = () => {
        const elapsed = Date.now() - startTime;
        if (elapsed < talkDuration) {
          setMouthOpen(Math.sin(elapsed / 50) * 0.5 + 0.5);
          requestAnimationFrame(animate);
        } else {
          setMouthOpen(0);
          timeoutId = setTimeout(animateMouth, 1000 + Math.random() * 3000);
        }
      };
      
      animate();
    };
    
    timeoutId = setTimeout(animateMouth, 500 + Math.random() * 1000);
    
    return () => clearTimeout(timeoutId);
  }, []);

  const calculatePupilPosition = (eyeX: number) => {
    const dx = mousePos.x - eyeX;
    const dy = mousePos.y - 0.4;
    const maxOffset = 20;
    const offsetX = dx * maxOffset * 2.5;
    const offsetY = dy * maxOffset * 2;
    return { x: offsetX, y: offsetY };
  };

  const leftPupil = calculatePupilPosition(0.32);
  const rightPupil = calculatePupilPosition(0.68);

  const currentColor = FACE_COLORS[colorIndex];
  const currentEyeStyle = EYE_STYLES[eyeStyleIndex];

  const renderMouth = () => {
    const openAmount = 30 + mouthOpen * 40;
    
    switch (mouthStyle) {
      case "wide-smile":
        return (
          <svg viewBox="0 0 200 100" className="w-[40vmin] h-[20vmin]">
            <path
              d={`M 20 30 Q 100 ${30 + openAmount} 180 30`}
              fill="#1a1a1a"
              stroke="#0a0a0a"
              strokeWidth="4"
            />
            {mouthOpen > 0.3 && (
              <ellipse cx="100" cy={45 + openAmount * 0.3} rx="30" ry={10 + mouthOpen * 15} fill="#ff6b8a" />
            )}
          </svg>
        );
      case "fangs":
        return (
          <svg viewBox="0 0 200 120" className="w-[40vmin] h-[22vmin]">
            <path
              d={`M 15 35 Q 100 ${35 + openAmount} 185 35`}
              fill="#2a0a0a"
              stroke="#1a0505"
              strokeWidth="3"
            />
            <polygon points="35,35 50,70 65,35" fill="white" />
            <polygon points="135,35 150,70 165,35" fill="white" />
            {mouthOpen > 0.2 && (
              <ellipse cx="100" cy={55 + openAmount * 0.4} rx="35" ry={15 + mouthOpen * 10} fill="#ff5577" />
            )}
          </svg>
        );
      case "open":
        return (
          <svg viewBox="0 0 200 120" className="w-[38vmin] h-[20vmin]">
            <ellipse
              cx="100"
              cy="60"
              rx="70"
              ry={30 + mouthOpen * 25}
              fill="#1a0505"
              stroke="#0a0a0a"
              strokeWidth="4"
            />
            <ellipse cx="100" cy={65 + mouthOpen * 15} rx="30" ry={15 + mouthOpen * 12} fill="#ff6688" />
            <rect x="40" y="20" width="15" height="18" rx="3" fill="white" />
            <rect x="60" y="18" width="15" height="22" rx="3" fill="white" />
            <rect x="80" y="16" width="15" height="24" rx="3" fill="white" />
            <rect x="105" y="16" width="15" height="24" rx="3" fill="white" />
            <rect x="125" y="18" width="15" height="22" rx="3" fill="white" />
            <rect x="145" y="20" width="15" height="18" rx="3" fill="white" />
          </svg>
        );
      case "silly":
        return (
          <svg viewBox="0 0 200 100" className="w-[35vmin] h-[18vmin]">
            <path
              d={`M 30 ${50 - mouthOpen * 10} Q 60 ${20 + mouthOpen * 20} 100 ${50 + mouthOpen * 10} Q 140 ${80 - mouthOpen * 10} 170 ${50 - mouthOpen * 5}`}
              fill="none"
              stroke="#1a0505"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <ellipse cx="170" cy={50 - mouthOpen * 5} rx={15 + mouthOpen * 5} ry={20 + mouthOpen * 8} fill="#ff6688" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div
      ref={containerRef}
      className="w-screen h-screen bg-black overflow-hidden cursor-none flex flex-col items-center justify-center relative"
      data-testid="muppet-container"
    >
      <div className={`absolute inset-0 bg-gradient-to-b ${currentColor.bg} opacity-15`} />

      <div className="flex items-center justify-center gap-[4vw] mb-[2vh]">
        <div
          className={`${currentEyeStyle.size} bg-white rounded-full shadow-2xl flex items-center justify-center relative transition-all duration-150`}
          style={{
            transform: isBlinking ? "scaleY(0.08)" : "scaleY(1)",
            boxShadow: "0 0 60px rgba(255,255,255,0.3), inset 0 -10px 30px rgba(0,0,0,0.1)",
          }}
          data-testid="eye-left"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-white to-gray-100 rounded-full" />
          
          <div
            className={`${currentEyeStyle.pupilSize} bg-gray-900 rounded-full relative transition-all duration-150 ease-out`}
            style={{
              transform: `translate(${leftPupil.x}px, ${leftPupil.y}px)`,
            }}
            data-testid="pupil-left"
          >
            <div className="absolute top-[10%] right-[12%] w-[35%] h-[35%] bg-white rounded-full" />
            <div className="absolute bottom-[20%] left-[20%] w-[15%] h-[15%] bg-white rounded-full opacity-50" />
          </div>
        </div>

        <div
          className={`${currentEyeStyle.size} bg-white rounded-full shadow-2xl flex items-center justify-center relative transition-all duration-150`}
          style={{
            transform: isBlinking ? "scaleY(0.08)" : "scaleY(1)",
            boxShadow: "0 0 60px rgba(255,255,255,0.3), inset 0 -10px 30px rgba(0,0,0,0.1)",
          }}
          data-testid="eye-right"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-white to-gray-100 rounded-full" />
          
          <div
            className={`${currentEyeStyle.pupilSize} bg-gray-900 rounded-full relative transition-all duration-150 ease-out`}
            style={{
              transform: `translate(${rightPupil.x}px, ${rightPupil.y}px)`,
            }}
            data-testid="pupil-right"
          >
            <div className="absolute top-[10%] right-[12%] w-[35%] h-[35%] bg-white rounded-full" />
            <div className="absolute bottom-[20%] left-[20%] w-[15%] h-[15%] bg-white rounded-full opacity-50" />
          </div>
        </div>
      </div>

      <div className="mt-[2vh]" data-testid="mouth">
        {renderMouth()}
      </div>
    </div>
  );
}
