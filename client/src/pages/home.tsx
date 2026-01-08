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

export default function Home() {
  const [lookTarget, setLookTarget] = useState({ x: 0.5, y: 0.5 });
  const [currentLook, setCurrentLook] = useState({ x: 0.5, y: 0.5 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [mouthOpen, setMouthOpen] = useState(0);
  const [eyeSquash, setEyeSquash] = useState(1);

  const { colorIndex, eyeStyleIndex } = useMemo(() => ({
    colorIndex: Math.floor(Math.random() * FACE_COLORS.length),
    eyeStyleIndex: Math.floor(Math.random() * EYE_STYLES.length),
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

  const mouthHeight = 20 + mouthOpen * 35;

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
        <svg 
          viewBox="0 0 200 80" 
          className="w-[35vmin] h-[18vmin]"
          style={{ 
            filter: "drop-shadow(0 10px 25px rgba(0,0,0,0.6))",
          }}
        >
          <defs>
            <linearGradient id="mouthInterior" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1a0808" />
              <stop offset="50%" stopColor="#0a0202" />
              <stop offset="100%" stopColor="#000000" />
            </linearGradient>
            <linearGradient id="lipTop" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2a1515" />
              <stop offset="100%" stopColor="#1a0a0a" />
            </linearGradient>
            <radialGradient id="mouthDepth" cx="50%" cy="20%" r="80%">
              <stop offset="0%" stopColor="#150505" />
              <stop offset="100%" stopColor="#000000" />
            </radialGradient>
          </defs>
          
          <ellipse
            cx="100"
            cy="40"
            rx="75"
            ry={mouthHeight}
            fill="url(#mouthDepth)"
          />
          
          <ellipse
            cx="100"
            cy="40"
            rx="75"
            ry={mouthHeight}
            fill="none"
            stroke="url(#lipTop)"
            strokeWidth="6"
          />
          
          <ellipse
            cx="100"
            cy={38 - mouthHeight * 0.1}
            rx="65"
            ry={Math.max(3, mouthHeight * 0.15)}
            fill="rgba(255,255,255,0.03)"
          />
        </svg>
      </div>
    </div>
  );
}
