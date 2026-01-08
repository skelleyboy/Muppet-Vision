import { useState, useEffect, useMemo } from "react";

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

const MOUTH_TYPES = [
  "buck-teeth",
  "vampire",
  "goofy-grin",
  "missing-tooth",
  "overbite", 
  "big-smile",
  "wonky",
  "dracula",
] as const;

export default function Home() {
  const [lookTarget, setLookTarget] = useState({ x: 0.5, y: 0.5 });
  const [currentLook, setCurrentLook] = useState({ x: 0.5, y: 0.5 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [mouthOpen, setMouthOpen] = useState(0);
  const [eyeSquash, setEyeSquash] = useState(1);

  const { colorIndex, eyeStyleIndex, mouthType } = useMemo(() => ({
    colorIndex: Math.floor(Math.random() * FACE_COLORS.length),
    eyeStyleIndex: Math.floor(Math.random() * EYE_STYLES.length),
    mouthType: MOUTH_TYPES[Math.floor(Math.random() * MOUTH_TYPES.length)],
  }), []);

  useEffect(() => {
    const lookAround = () => {
      const newX = 0.2 + Math.random() * 0.6;
      const newY = 0.3 + Math.random() * 0.4;
      setLookTarget({ x: newX, y: newY });
      
      setEyeSquash(0.92);
      setTimeout(() => setEyeSquash(1.05), 100);
      setTimeout(() => setEyeSquash(1), 250);
    };

    const interval = setInterval(lookAround, 1500 + Math.random() * 2500);
    lookAround();

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let animationId: number;
    
    const smoothLook = () => {
      setCurrentLook(prev => ({
        x: prev.x + (lookTarget.x - prev.x) * 0.08,
        y: prev.y + (lookTarget.y - prev.y) * 0.08,
      }));
      animationId = requestAnimationFrame(smoothLook);
    };
    
    animationId = requestAnimationFrame(smoothLook);
    return () => cancelAnimationFrame(animationId);
  }, [lookTarget]);

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 120);
    }, 5000 + Math.random() * 4000);

    return () => clearInterval(blinkInterval);
  }, []);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;
    
    const animateMouth = () => {
      const talkDuration = 600 + Math.random() * 1200;
      const startTime = Date.now();
      
      const animate = () => {
        const elapsed = Date.now() - startTime;
        if (elapsed < talkDuration) {
          const wave = Math.sin(elapsed / 60) * Math.sin(elapsed / 120);
          setMouthOpen(Math.max(0, wave * 0.6 + 0.3));
          requestAnimationFrame(animate);
        } else {
          setMouthOpen(0);
          timeoutId = setTimeout(animateMouth, 1500 + Math.random() * 3000);
        }
      };
      
      animate();
    };
    
    timeoutId = setTimeout(animateMouth, 800 + Math.random() * 1000);
    
    return () => clearTimeout(timeoutId);
  }, []);

  const calculatePupilPosition = (eyeX: number) => {
    const dx = currentLook.x - eyeX;
    const dy = currentLook.y - 0.4;
    const maxOffset = 22;
    const offsetX = dx * maxOffset * 2.5;
    const offsetY = dy * maxOffset * 2;
    return { x: offsetX, y: offsetY };
  };

  const leftPupil = calculatePupilPosition(0.32);
  const rightPupil = calculatePupilPosition(0.68);

  const currentColor = FACE_COLORS[colorIndex];
  const currentEyeStyle = EYE_STYLES[eyeStyleIndex];

  const mouthHeight = 18 + mouthOpen * 40;

  const renderMouth = () => {
    const baseY = 45;
    
    switch (mouthType) {
      case "buck-teeth":
        return (
          <svg viewBox="0 0 200 100" className="w-[38vmin] h-[20vmin]" style={{ filter: "drop-shadow(0 10px 25px rgba(0,0,0,0.6))" }}>
            <defs>
              <radialGradient id="mouth1" cx="50%" cy="20%" r="80%">
                <stop offset="0%" stopColor="#200808" />
                <stop offset="100%" stopColor="#000000" />
              </radialGradient>
              <linearGradient id="tooth1" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#e0e0e0" />
              </linearGradient>
            </defs>
            <ellipse cx="100" cy={baseY} rx="70" ry={mouthHeight} fill="url(#mouth1)" stroke="#1a0808" strokeWidth="4" />
            <rect x="75" y={baseY - mouthHeight + 5} width="22" height={Math.min(35, mouthHeight * 1.2)} rx="4" fill="url(#tooth1)" />
            <rect x="103" y={baseY - mouthHeight + 5} width="22" height={Math.min(35, mouthHeight * 1.2)} rx="4" fill="url(#tooth1)" />
          </svg>
        );
      
      case "vampire":
        return (
          <svg viewBox="0 0 200 100" className="w-[38vmin] h-[20vmin]" style={{ filter: "drop-shadow(0 10px 25px rgba(0,0,0,0.6))" }}>
            <defs>
              <radialGradient id="mouth2" cx="50%" cy="20%" r="80%">
                <stop offset="0%" stopColor="#200808" />
                <stop offset="100%" stopColor="#000000" />
              </radialGradient>
              <linearGradient id="fang" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#dddddd" />
              </linearGradient>
            </defs>
            <ellipse cx="100" cy={baseY} rx="65" ry={mouthHeight} fill="url(#mouth2)" stroke="#1a0808" strokeWidth="4" />
            <polygon points={`45,${baseY - mouthHeight + 8} 55,${baseY - mouthHeight + 8} 50,${baseY - mouthHeight + 8 + Math.min(40, mouthHeight * 1.5)}`} fill="url(#fang)" />
            <polygon points={`145,${baseY - mouthHeight + 8} 155,${baseY - mouthHeight + 8} 150,${baseY - mouthHeight + 8 + Math.min(40, mouthHeight * 1.5)}`} fill="url(#fang)" />
          </svg>
        );
      
      case "goofy-grin":
        return (
          <svg viewBox="0 0 200 100" className="w-[40vmin] h-[22vmin]" style={{ filter: "drop-shadow(0 10px 25px rgba(0,0,0,0.6))" }}>
            <defs>
              <radialGradient id="mouth3" cx="50%" cy="20%" r="80%">
                <stop offset="0%" stopColor="#200808" />
                <stop offset="100%" stopColor="#000000" />
              </radialGradient>
              <linearGradient id="tooth3" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#e8e8e8" />
              </linearGradient>
            </defs>
            <ellipse cx="100" cy={baseY} rx="80" ry={mouthHeight} fill="url(#mouth3)" stroke="#1a0808" strokeWidth="4" />
            {[30, 50, 70, 90, 110, 130, 150].map((x, i) => (
              <rect key={i} x={x} y={baseY - mouthHeight + 4} width="14" height={Math.min(18 + (i % 2) * 6, mouthHeight * 0.8)} rx="3" fill="url(#tooth3)" />
            ))}
          </svg>
        );
      
      case "missing-tooth":
        return (
          <svg viewBox="0 0 200 100" className="w-[38vmin] h-[20vmin]" style={{ filter: "drop-shadow(0 10px 25px rgba(0,0,0,0.6))" }}>
            <defs>
              <radialGradient id="mouth4" cx="50%" cy="20%" r="80%">
                <stop offset="0%" stopColor="#200808" />
                <stop offset="100%" stopColor="#000000" />
              </radialGradient>
              <linearGradient id="tooth4" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#e0e0e0" />
              </linearGradient>
            </defs>
            <ellipse cx="100" cy={baseY} rx="70" ry={mouthHeight} fill="url(#mouth4)" stroke="#1a0808" strokeWidth="4" />
            <rect x="45" y={baseY - mouthHeight + 4} width="16" height={Math.min(22, mouthHeight * 0.9)} rx="3" fill="url(#tooth4)" />
            <rect x="65" y={baseY - mouthHeight + 4} width="16" height={Math.min(24, mouthHeight * 0.95)} rx="3" fill="url(#tooth4)" />
            <rect x="120" y={baseY - mouthHeight + 4} width="16" height={Math.min(24, mouthHeight * 0.95)} rx="3" fill="url(#tooth4)" />
            <rect x="140" y={baseY - mouthHeight + 4} width="16" height={Math.min(22, mouthHeight * 0.9)} rx="3" fill="url(#tooth4)" />
          </svg>
        );
      
      case "overbite":
        return (
          <svg viewBox="0 0 200 100" className="w-[36vmin] h-[20vmin]" style={{ filter: "drop-shadow(0 10px 25px rgba(0,0,0,0.6))" }}>
            <defs>
              <radialGradient id="mouth5" cx="50%" cy="20%" r="80%">
                <stop offset="0%" stopColor="#200808" />
                <stop offset="100%" stopColor="#000000" />
              </radialGradient>
              <linearGradient id="tooth5" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#e0e0e0" />
              </linearGradient>
            </defs>
            <ellipse cx="100" cy={baseY} rx="60" ry={mouthHeight} fill="url(#mouth5)" stroke="#1a0808" strokeWidth="4" />
            {[55, 72, 89, 106, 123].map((x, i) => (
              <rect key={i} x={x} y={baseY - mouthHeight + 3} width="13" height={Math.min(30 + i * 2 - Math.abs(i - 2) * 4, mouthHeight * 1.3)} rx="3" fill="url(#tooth5)" />
            ))}
          </svg>
        );
      
      case "big-smile":
        return (
          <svg viewBox="0 0 200 100" className="w-[42vmin] h-[22vmin]" style={{ filter: "drop-shadow(0 10px 25px rgba(0,0,0,0.6))" }}>
            <defs>
              <radialGradient id="mouth6" cx="50%" cy="20%" r="80%">
                <stop offset="0%" stopColor="#200808" />
                <stop offset="100%" stopColor="#000000" />
              </radialGradient>
              <linearGradient id="tooth6" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#f0f0f0" />
              </linearGradient>
            </defs>
            <ellipse cx="100" cy={baseY} rx="85" ry={mouthHeight} fill="url(#mouth6)" stroke="#1a0808" strokeWidth="5" />
            {[25, 42, 59, 76, 93, 110, 127, 144, 161].map((x, i) => (
              <rect key={i} x={x} y={baseY - mouthHeight + 4} width="13" height={Math.min(16, mouthHeight * 0.7)} rx="2" fill="url(#tooth6)" />
            ))}
          </svg>
        );
      
      case "wonky":
        return (
          <svg viewBox="0 0 200 100" className="w-[38vmin] h-[20vmin]" style={{ filter: "drop-shadow(0 10px 25px rgba(0,0,0,0.6))" }}>
            <defs>
              <radialGradient id="mouth7" cx="50%" cy="20%" r="80%">
                <stop offset="0%" stopColor="#200808" />
                <stop offset="100%" stopColor="#000000" />
              </radialGradient>
              <linearGradient id="tooth7" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#e0e0e0" />
              </linearGradient>
            </defs>
            <ellipse cx="100" cy={baseY} rx="70" ry={mouthHeight} fill="url(#mouth7)" stroke="#1a0808" strokeWidth="4" />
            <rect x="50" y={baseY - mouthHeight + 6} width="14" height={Math.min(18, mouthHeight * 0.75)} rx="2" fill="url(#tooth7)" transform="rotate(-10 57 30)" />
            <rect x="70" y={baseY - mouthHeight + 3} width="16" height={Math.min(28, mouthHeight * 1.1)} rx="3" fill="url(#tooth7)" transform="rotate(5 78 30)" />
            <rect x="95" y={baseY - mouthHeight + 8} width="12" height={Math.min(14, mouthHeight * 0.6)} rx="2" fill="url(#tooth7)" />
            <rect x="115" y={baseY - mouthHeight + 4} width="15" height={Math.min(24, mouthHeight * 0.95)} rx="3" fill="url(#tooth7)" transform="rotate(-8 122 30)" />
            <rect x="138" y={baseY - mouthHeight + 7} width="13" height={Math.min(16, mouthHeight * 0.65)} rx="2" fill="url(#tooth7)" transform="rotate(12 144 30)" />
          </svg>
        );
      
      case "dracula":
        return (
          <svg viewBox="0 0 200 100" className="w-[38vmin] h-[20vmin]" style={{ filter: "drop-shadow(0 10px 25px rgba(0,0,0,0.6))" }}>
            <defs>
              <radialGradient id="mouth8" cx="50%" cy="20%" r="80%">
                <stop offset="0%" stopColor="#300808" />
                <stop offset="100%" stopColor="#000000" />
              </radialGradient>
              <linearGradient id="fang8" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#dddddd" />
              </linearGradient>
            </defs>
            <ellipse cx="100" cy={baseY} rx="70" ry={mouthHeight} fill="url(#mouth8)" stroke="#2a0808" strokeWidth="4" />
            {[45, 62, 79, 96, 113, 130].map((x, i) => (
              <rect key={i} x={x} y={baseY - mouthHeight + 4} width="12" height={Math.min(14, mouthHeight * 0.6)} rx="2" fill="url(#fang8)" />
            ))}
            <polygon points={`55,${baseY - mouthHeight + 4} 67,${baseY - mouthHeight + 4} 61,${baseY - mouthHeight + 4 + Math.min(45, mouthHeight * 1.8)}`} fill="url(#fang8)" />
            <polygon points={`133,${baseY - mouthHeight + 4} 145,${baseY - mouthHeight + 4} 139,${baseY - mouthHeight + 4 + Math.min(45, mouthHeight * 1.8)}`} fill="url(#fang8)" />
          </svg>
        );
      
      default:
        return null;
    }
  };

  const Eye = ({ pupilPos, testId }: { pupilPos: { x: number; y: number }; testId: string }) => (
    <div
      className={`${currentEyeStyle.size} rounded-full flex items-center justify-center relative`}
      style={{
        transform: isBlinking 
          ? "scaleY(0.06) scaleX(1.1)" 
          : `scaleY(${eyeSquash}) scaleX(${2 - eyeSquash})`,
        transition: isBlinking ? "transform 0.08s ease-out" : "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
        background: "radial-gradient(ellipse at 30% 20%, #ffffff 0%, #f8f8f8 30%, #e0e0e0 60%, #c8c8c8 85%, #b0b0b0 100%)",
        boxShadow: `
          0 25px 80px rgba(0,0,0,0.5),
          0 15px 40px rgba(0,0,0,0.4),
          0 5px 15px rgba(0,0,0,0.3),
          inset 0 -20px 50px rgba(0,0,0,0.2),
          inset 0 15px 40px rgba(255,255,255,1),
          inset 0 0 60px rgba(255,255,255,0.5),
          0 0 120px rgba(255,255,255,0.15)
        `,
      }}
      data-testid={testId}
    >
      <div 
        className="absolute rounded-full pointer-events-none"
        style={{
          top: "5%",
          left: "10%",
          width: "50%",
          height: "35%",
          background: "radial-gradient(ellipse at 50% 80%, rgba(255,255,255,0) 0%, rgba(255,255,255,0.95) 100%)",
          filter: "blur(2px)",
        }}
      />
      
      <div
        className={`${currentEyeStyle.pupilSize} rounded-full relative`}
        style={{
          transform: `translate(${pupilPos.x}px, ${pupilPos.y}px) scale(${1 + mouthOpen * 0.05})`,
          transition: "transform 0.1s ease-out",
          background: "radial-gradient(ellipse at 35% 30%, #3a3a3a 0%, #1a1a1a 40%, #080808 70%, #000000 100%)",
          boxShadow: `
            inset 0 8px 20px rgba(255,255,255,0.15),
            inset 0 -8px 20px rgba(0,0,0,0.6),
            0 6px 12px rgba(0,0,0,0.4),
            0 2px 4px rgba(0,0,0,0.3)
          `,
        }}
        data-testid={`${testId.replace('eye', 'pupil')}`}
      >
        <div 
          className="absolute rounded-full"
          style={{
            top: "6%",
            right: "8%",
            width: "42%",
            height: "42%",
            background: "radial-gradient(circle at 40% 40%, rgba(255,255,255,1) 0%, rgba(255,255,255,0.8) 40%, rgba(255,255,255,0) 70%)",
          }}
        />
        <div 
          className="absolute rounded-full"
          style={{
            bottom: "18%",
            left: "15%",
            width: "20%",
            height: "20%",
            background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0) 80%)",
          }}
        />
      </div>
      
      <div 
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background: "linear-gradient(180deg, rgba(255,255,255,0) 60%, rgba(0,0,0,0.08) 100%)",
        }}
      />
    </div>
  );

  return (
    <div
      className="w-screen h-screen overflow-hidden cursor-default flex flex-col items-center justify-center relative"
      style={{
        background: "radial-gradient(ellipse at 50% 30%, #12121a 0%, #08080c 40%, #000000 100%)",
      }}
      data-testid="muppet-container"
    >
      <div className={`absolute inset-0 bg-gradient-to-b ${currentColor.bg} opacity-8`} />
      
      <div 
        className="absolute rounded-full blur-3xl"
        style={{ 
          top: "10%",
          left: "25%",
          width: "50%",
          height: "35%",
          background: "radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="flex items-center justify-center gap-[4vw] mb-[3vh]">
        <Eye pupilPos={leftPupil} testId="eye-left" />
        <Eye pupilPos={rightPupil} testId="eye-right" />
      </div>

      <div className="mt-[1vh]" data-testid="mouth">
        {renderMouth()}
      </div>
    </div>
  );
}
