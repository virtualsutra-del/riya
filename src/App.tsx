import { useState, useEffect, useRef } from 'react';

// Sparkle component for floating particles
const Sparkle = ({ delay, left, size }: { delay: number; left: string; size: number }) => (
  <div
    className="absolute animate-sparkle pointer-events-none"
    style={{
      left,
      top: `${Math.random() * 100}%`,
      animationDelay: `${delay}s`,
      animationDuration: `${2 + Math.random() * 2}s`,
    }}
  >
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10L12 0Z"
        fill="rgba(255,255,255,0.8)"
      />
    </svg>
  </div>
);

// Floating heart component
const FloatingHeart = ({ delay, left }: { delay: number; left: string }) => (
  <div
    className="absolute bottom-0 text-pink-300 opacity-60 animate-float-heart pointer-events-none"
    style={{
      left,
      animationDelay: `${delay}s`,
      fontSize: `${16 + Math.random() * 20}px`,
    }}
  >
    ❤️
  </div>
);

// Butterfly component
const Butterfly = ({ delay, startX, startY, color }: { delay: number; startX: number; startY: number; color: string }) => (
  <div
    className="absolute pointer-events-none animate-butterfly"
    style={{
      left: `${startX}%`,
      top: `${startY}%`,
      animationDelay: `${delay}s`,
      animationDuration: `${6 + Math.random() * 4}s`,
    }}
  >
    <div className="relative animate-butterfly-wings">
      <span style={{ fontSize: '20px', filter: `hue-rotate(${color})` }}>🦋</span>
    </div>
  </div>
);

// Magic particle component
const MagicParticle = ({ delay, x, y }: { delay: number; x: number; y: number }) => (
  <div
    className="absolute pointer-events-none animate-particle-rise"
    style={{
      left: `${x}px`,
      bottom: `${y}px`,
      animationDelay: `${delay}s`,
      ['--drift' as string]: `${(Math.random() - 0.5) * 40}px`,
    }}
  >
    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-pink-300 to-yellow-200 opacity-80 animate-twinkle" />
  </div>
);

// Leaf component with SVG
const LeafSVG = ({ side, bottom, animDelay, size = 1 }: { side: 'left' | 'right'; bottom: number; animDelay: number; size?: number }) => (
  <div
    className="absolute animate-leaf-bloom animate-leaf-float"
    style={{
      [side]: side === 'left' ? '-40px' : '-40px',
      bottom: `${bottom}px`,
      transform: side === 'left' ? 'rotate(-30deg)' : 'rotate(30deg) scaleX(-1)',
      animationDelay: `${animDelay}s`,
      transformOrigin: side === 'left' ? 'right center' : 'left center',
    }}
  >
    <svg width={50 * size} height={30 * size} viewBox="0 0 50 30" className="animate-sway-leaf" style={{ animationDelay: `${animDelay + 1}s` }}>
      <defs>
        <linearGradient id={`leafGrad-${side}-${bottom}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="50%" stopColor="#4ade80" />
          <stop offset="100%" stopColor="#86efac" />
        </linearGradient>
      </defs>
      <path
        d="M0 15 Q 25 -10 50 15 Q 25 40 0 15"
        fill={`url(#leafGrad-${side}-${bottom})`}
        className="animate-magical-glow"
      />
      <path
        d="M0 15 Q 25 15 50 15"
        stroke="#166534"
        strokeWidth="1"
        fill="none"
        opacity="0.5"
      />
      <path d="M15 15 Q 20 10 25 15" stroke="#166534" strokeWidth="0.5" fill="none" opacity="0.3" />
      <path d="M25 15 Q 30 10 35 15" stroke="#166534" strokeWidth="0.5" fill="none" opacity="0.3" />
    </svg>
  </div>
);

// Flower component
const Flower = ({ x, y, delay, size = 1 }: { x: number; y: number; delay: number; size?: number }) => (
  <div
    className="absolute animate-flower-bloom"
    style={{
      left: `${x}px`,
      bottom: `${y}px`,
      animationDelay: `${delay}s`,
      transform: `scale(${size})`,
    }}
  >
    <div className="relative animate-petal-sway" style={{ animationDelay: `${delay + 0.5}s` }}>
      {[0, 72, 144, 216, 288].map((rotation, i) => (
        <div
          key={i}
          className="absolute w-3 h-5 rounded-full bg-gradient-to-t from-pink-400 to-pink-200"
          style={{
            transform: `rotate(${rotation}deg) translateY(-8px)`,
            transformOrigin: 'center bottom',
          }}
        />
      ))}
      <div className="absolute w-3 h-3 rounded-full bg-yellow-300 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 shadow-lg" />
    </div>
  </div>
);

// Letters data
const letters = [
  {
    title: "Open it when you feel like crying",
    content: `If you're reading this with heavy eyes, pause for a second.
You don't need to be strong right now.

Crying doesn't mean you're weak. It means you cared enough for something to hurt. And that's rare.

If I were there, I wouldn't tell you to stop. I'd just sit quietly and let the moment pass with you.

Whatever made you feel this way, it doesn't get to decide your worth.

You're allowed to feel. You're allowed to rest.

And even if today feels unbearable, it will not always feel like this.

Breathe. Slowly.

You're not alone. Not now. Not ever.`,
  },
  {
    title: "Open it when you feel insecure",
    content: `I wish you could see yourself the way the world does when you walk into a room.

The things you overthink about? Most people never notice them.

The flaws you magnify? They fade next to your presence.

You don't need to be perfect to be loved.
You don't need to change to be enough.

If today your mind is being unkind to you, trust this instead:

You are more than what you fear you are lacking.

And you are already enough. Completely.`,
  },
  {
    title: "Open it when you are sad",
    content: `Some days don't come with reasons. They just feel heavy for no clear explanation.

On those days, don't force yourself to be okay.

Sadness isn't failure. It's just a pause.

Let yourself move slowly today.

Drink water. Sit near a window. Let time do its quiet work.

This feeling will pass. They always do.

And when it does, you'll still be you. Still kind. Still strong. Still here.`,
  },
  {
    title: "Open it when you need a shoulder",
    content: `You don't have to carry everything on your own.

It's okay to lean.
It's okay to say "I'm tired."
It's okay to need someone.

If I were there, I wouldn't try to fix anything.
I'd just stay. That's it. That's enough.

Rest for a moment.

You deserve support as much as you give it.`,
  },
  {
    title: "Open it when you are hungry",
    content: `This is your sign to eat something properly.

Not snacks. Not excuses. Real food.

You can't run on empty and still expect yourself to shine.

Take care of your body. It's been working hard for you.

Eat slowly. Enjoy it.

And yes, drink water too. You know you forget.`,
  },
  {
    title: "Open it when you are angry",
    content: `Anger usually means something mattered more than you expected.

Before reacting, pause.

Not forever. Just long enough to breathe.

You don't need to say everything right now.

Silence can be stronger than words spoken in heat.

This feeling will settle.

And when it does, you'll be glad you chose calm over regret.`,
  },
  {
    title: "Open it when you feel guilty",
    content: `Guilt means you have a conscience. That already says something good about you.

But don't punish yourself endlessly.

Learn. Apologize if needed. Grow.

You are allowed to make mistakes.

They don't erase the good in you.

Forgive yourself.

You deserve the same kindness you give others.`,
  },
];

// Main App Component
export function App() {
  const [plantGrown, setPlantGrown] = useState(false);
  const [plantStage, setPlantStage] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [openLetter, setOpenLetter] = useState<number | null>(null);
  const [noBtnPosition, setNoBtnPosition] = useState({ x: 0, y: 0 });
  const [wiggleNo, setWiggleNo] = useState(false);
  const diaryRef = useRef<HTMLDivElement>(null);
  const [floatingHearts, setFloatingHearts] = useState<{ id: number; left: string; delay: number }[]>([]);
  const [hasScrolledToDiary, setHasScrolledToDiary] = useState(false);

  // Generate sparkles
  const sparkles = Array.from({ length: 20 }, () => ({
    delay: Math.random() * 5,
    left: `${Math.random() * 100}%`,
    size: 8 + Math.random() * 12,
  }));

  // Handle seed tap
  const handleSeedTap = () => {
    if (plantGrown) return;
    setPlantGrown(true);
    // Animate plant growth stages
    setTimeout(() => setPlantStage(1), 500);
    setTimeout(() => setPlantStage(2), 1200);
    setTimeout(() => setPlantStage(3), 2000);
    setTimeout(() => setPlantStage(4), 2800);
  };

  // Handle fruit click
  const handleFruitClick = () => {
    setShowPopup(true);
  };

  // Handle No button click
  const handleNoClick = () => {
    setNoCount((prev) => prev + 1);
    setWiggleNo(true);
    setTimeout(() => setWiggleNo(false), 500);
    // Move no button to random position
    const x = (Math.random() - 0.5) * 200;
    const y = (Math.random() - 0.5) * 100;
    setNoBtnPosition({ x, y });
  };

  // Handle Yes button click
  const handleYesClick = () => {
    setAccepted(true);
  };

  // Scroll to diary section
  const scrollToDiary = () => {
    setHasScrolledToDiary(true);
    setShowPopup(false);
    setTimeout(() => {
      diaryRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  };

  // Add floating hearts when accepted
  useEffect(() => {
    if (accepted) {
      const interval = setInterval(() => {
        setFloatingHearts((prev) => [
          ...prev.slice(-20),
          { id: Date.now(), left: `${Math.random() * 100}%`, delay: 0 },
        ]);
      }, 500);
      return () => clearInterval(interval);
    }
  }, [accepted]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 via-rose-50 to-lavender-100 overflow-x-hidden">
      {/* Landing Scene */}
      <section className="min-h-screen relative flex flex-col items-center justify-center px-4 overflow-hidden">
        {/* Dreamy gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-pink-200 via-rose-100 to-purple-100 opacity-80" />
        
        {/* Sparkles */}
        {sparkles.map((s, idx) => (
          <Sparkle key={idx} {...s} />
        ))}

        {/* Floating Hearts when accepted */}
        {floatingHearts.map((h) => (
          <FloatingHeart key={h.id} left={h.left} delay={h.delay} />
        ))}

        {/* Main content */}
        <div className="relative z-10 text-center">
          {!plantGrown && (
            <h1 className="text-2xl md:text-4xl font-serif text-rose-700 mb-12 animate-pulse">
              ✨ TAP THE SEED TO GROW A PLANT ✨
            </h1>
          )}

          {/* Plant container */}
          <div className="relative w-80 h-[450px] mx-auto">
            {/* Ground glow */}
            <div 
              className="absolute bottom-2 left-1/2 -translate-x-1/2 w-48 h-8 rounded-full blur-xl opacity-50"
              style={{ background: 'radial-gradient(ellipse, rgba(180, 83, 9, 0.4), transparent)' }}
            />
            {/* Soil with texture */}
            <div className="absolute bottom-0 w-full h-20 overflow-hidden">
              {/* Soil base */}
              <div className="absolute bottom-0 w-full h-16 bg-gradient-to-t from-amber-900 via-amber-800 to-amber-600 rounded-t-full shadow-2xl" />
              {/* Soil texture dots */}
              <div className="absolute bottom-2 left-1/4 w-2 h-2 bg-amber-700 rounded-full opacity-50" />
              <div className="absolute bottom-4 left-1/3 w-1.5 h-1.5 bg-amber-900 rounded-full opacity-40" />
              <div className="absolute bottom-3 right-1/4 w-2 h-2 bg-amber-700 rounded-full opacity-50" />
              <div className="absolute bottom-5 right-1/3 w-1 h-1 bg-amber-950 rounded-full opacity-40" />
              {/* Grass blades */}
              <div className="absolute bottom-12 left-8 w-1 h-6 bg-gradient-to-t from-green-700 to-green-500 rounded-full transform -rotate-12 animate-sway" style={{ animationDelay: '0.2s' }} />
              <div className="absolute bottom-12 left-12 w-0.5 h-4 bg-gradient-to-t from-green-600 to-green-400 rounded-full transform rotate-6 animate-sway" style={{ animationDelay: '0.5s' }} />
              <div className="absolute bottom-12 right-8 w-1 h-5 bg-gradient-to-t from-green-700 to-green-500 rounded-full transform rotate-12 animate-sway" style={{ animationDelay: '0.8s' }} />
              <div className="absolute bottom-12 right-14 w-0.5 h-4 bg-gradient-to-t from-green-600 to-green-400 rounded-full transform -rotate-6 animate-sway" style={{ animationDelay: '1.1s' }} />
            </div>

            {/* Seed / Plant */}
            {!plantGrown ? (
              <button
                onClick={handleSeedTap}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 cursor-pointer hover:scale-110 transition-transform animate-seed-pulse group"
              >
                {/* Seed with glow */}
                <div className="relative">
                  <div 
                    className="w-10 h-8 bg-gradient-to-br from-amber-500 via-amber-600 to-amber-800 shadow-2xl"
                    style={{ borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%' }}
                  />
                  {/* Seed shine */}
                  <div 
                    className="absolute top-1 left-2 w-3 h-2 bg-gradient-to-br from-amber-300 to-transparent rounded-full opacity-60"
                  />
                  {/* Magical sparkles around seed */}
                  <div className="absolute -top-2 -left-2 text-xs animate-twinkle">✨</div>
                  <div className="absolute -top-1 -right-2 text-xs animate-twinkle" style={{ animationDelay: '0.5s' }}>✨</div>
                  <div className="absolute -bottom-1 left-0 text-xs animate-twinkle" style={{ animationDelay: '1s' }}>✨</div>
                </div>
                {/* Tap hint */}
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-rose-400 text-xs whitespace-nowrap animate-pulse">
                  tap me! 💕
                </div>
              </button>
            ) : (
              <div className="absolute bottom-14 left-1/2 -translate-x-1/2 animate-sway">
                {/* Magical glow behind plant */}
                <div 
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-64 rounded-full opacity-30 animate-pulse"
                  style={{
                    background: 'radial-gradient(ellipse, rgba(134, 239, 172, 0.5) 0%, rgba(74, 222, 128, 0.2) 50%, transparent 70%)',
                  }}
                />

                {/* Main Stem with gradient */}
                <div
                  className={`relative mx-auto transition-all duration-1000 animate-magical-glow ${
                    plantStage >= 1 ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{ transformOrigin: 'bottom', width: '8px', height: plantStage >= 1 ? '200px' : '0px' }}
                >
                  {/* Stem SVG for better look */}
                  <svg width="8" height="200" className="absolute bottom-0">
                    <defs>
                      <linearGradient id="stemGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                        <stop offset="0%" stopColor="#166534" />
                        <stop offset="50%" stopColor="#22c55e" />
                        <stop offset="100%" stopColor="#4ade80" />
                      </linearGradient>
                    </defs>
                    <rect x="0" y="0" width="8" height="200" rx="4" fill="url(#stemGrad)" />
                    {/* Stem texture lines */}
                    <line x1="2" y1="30" x2="2" y2="50" stroke="#166534" strokeWidth="0.5" opacity="0.3" />
                    <line x1="6" y1="80" x2="6" y2="100" stroke="#166534" strokeWidth="0.5" opacity="0.3" />
                    <line x1="2" y1="130" x2="2" y2="150" stroke="#166534" strokeWidth="0.5" opacity="0.3" />
                  </svg>
                </div>

                {/* Branches/Vines */}
                {plantStage >= 2 && (
                  <>
                    {/* Left branch */}
                    <svg className="absolute bottom-24 -left-12 animate-branch-grow" width="50" height="30" style={{ animationDelay: '0.2s' }}>
                      <path d="M50 25 Q 30 20 15 10 Q 5 5 0 15" stroke="#22c55e" strokeWidth="3" fill="none" strokeLinecap="round" />
                    </svg>
                    {/* Right branch */}
                    <svg className="absolute bottom-24 -right-8 animate-branch-grow" width="50" height="30" style={{ animationDelay: '0.4s' }}>
                      <path d="M0 25 Q 20 20 35 10 Q 45 5 50 15" stroke="#22c55e" strokeWidth="3" fill="none" strokeLinecap="round" />
                    </svg>
                    {/* Left branch 2 */}
                    <svg className="absolute bottom-36 -left-10 animate-branch-grow" width="40" height="25" style={{ animationDelay: '0.6s' }}>
                      <path d="M40 20 Q 25 15 10 8 Q 5 5 0 12" stroke="#16a34a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                    </svg>
                    {/* Right branch 2 */}
                    <svg className="absolute bottom-36 -right-6 animate-branch-grow" width="40" height="25" style={{ animationDelay: '0.8s' }}>
                      <path d="M0 20 Q 15 15 30 8 Q 35 5 40 12" stroke="#16a34a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                    </svg>
                  </>
                )}

                {/* Beautiful SVG Leaves */}
                {plantStage >= 2 && (
                  <>
                    <LeafSVG side="left" bottom={80} animDelay={0.3} size={1.2} />
                    <LeafSVG side="right" bottom={80} animDelay={0.5} size={1.2} />
                    <LeafSVG side="left" bottom={120} animDelay={0.7} size={1} />
                    <LeafSVG side="right" bottom={120} animDelay={0.9} size={1} />
                  </>
                )}

                {/* More leaves at top */}
                {plantStage >= 3 && (
                  <>
                    <LeafSVG side="left" bottom={150} animDelay={0.2} size={0.9} />
                    <LeafSVG side="right" bottom={150} animDelay={0.4} size={0.9} />
                    <LeafSVG side="left" bottom={175} animDelay={0.6} size={0.7} />
                    <LeafSVG side="right" bottom={175} animDelay={0.8} size={0.7} />
                  </>
                )}

                {/* Small flowers on branches */}
                {plantStage >= 3 && (
                  <>
                    <Flower x={-45} y={95} delay={0.5} size={0.8} />
                    <Flower x={35} y={95} delay={0.7} size={0.8} />
                    <Flower x={-35} y={140} delay={0.9} size={0.6} />
                    <Flower x={25} y={140} delay={1.1} size={0.6} />
                  </>
                )}

                {/* Magic particles rising */}
                {plantStage >= 2 && (
                  <>
                    <MagicParticle delay={0} x={-20} y={60} />
                    <MagicParticle delay={0.5} x={15} y={80} />
                    <MagicParticle delay={1} x={-10} y={100} />
                    <MagicParticle delay={1.5} x={5} y={120} />
                    <MagicParticle delay={2} x={-15} y={140} />
                    <MagicParticle delay={2.5} x={10} y={160} />
                  </>
                )}

                {/* Heart Fruits with enhanced animations */}
                {plantStage >= 4 && (
                  <>
                    {/* Top crown fruit */}
                    <button
                      onClick={handleFruitClick}
                      className="absolute -top-4 left-1/2 -translate-x-1/2 text-5xl animate-fruit-appear cursor-pointer hover:scale-125 transition-transform animate-fruit-bounce animate-fruit-glow"
                    >
                      🍓
                    </button>
                    {/* Left fruits */}
                    <button
                      onClick={handleFruitClick}
                      className="absolute bottom-40 -left-14 text-4xl animate-fruit-appear cursor-pointer hover:scale-125 transition-transform animate-fruit-bounce animate-fruit-glow"
                      style={{ animationDelay: '0.3s' }}
                    >
                      💖
                    </button>
                    <button
                      onClick={handleFruitClick}
                      className="absolute bottom-28 -left-16 text-3xl animate-fruit-appear cursor-pointer hover:scale-125 transition-transform animate-fruit-bounce"
                      style={{ animationDelay: '0.7s' }}
                    >
                      💝
                    </button>
                    {/* Right fruits */}
                    <button
                      onClick={handleFruitClick}
                      className="absolute bottom-40 -right-10 text-4xl animate-fruit-appear cursor-pointer hover:scale-125 transition-transform animate-fruit-bounce animate-fruit-glow"
                      style={{ animationDelay: '0.5s' }}
                    >
                      🍒
                    </button>
                    <button
                      onClick={handleFruitClick}
                      className="absolute bottom-28 -right-12 text-3xl animate-fruit-appear cursor-pointer hover:scale-125 transition-transform animate-fruit-bounce"
                      style={{ animationDelay: '0.9s' }}
                    >
                      🌸
                    </button>
                    {/* Extra decorative fruits */}
                    <button
                      onClick={handleFruitClick}
                      className="absolute bottom-16 -left-10 text-2xl animate-fruit-appear cursor-pointer hover:scale-125 transition-transform animate-fruit-bounce"
                      style={{ animationDelay: '1.1s' }}
                    >
                      🫐
                    </button>
                    <button
                      onClick={handleFruitClick}
                      className="absolute bottom-16 -right-8 text-2xl animate-fruit-appear cursor-pointer hover:scale-125 transition-transform animate-fruit-bounce"
                      style={{ animationDelay: '1.3s' }}
                    >
                      🍑
                    </button>
                  </>
                )}

                {/* Butterflies */}
                {plantStage >= 4 && (
                  <>
                    <Butterfly delay={0} startX={-30} startY={20} color="0deg" />
                    <Butterfly delay={2} startX={70} startY={40} color="60deg" />
                    <Butterfly delay={4} startX={20} startY={10} color="120deg" />
                  </>
                )}
              </div>
            )}
          </div>

          {plantStage >= 4 && !showPopup && (
            <p className="mt-8 text-lg text-rose-600 animate-pulse font-serif">
              ✨ Tap a fruit to see something special ✨
            </p>
          )}
        </div>
      </section>

      {/* Popup Modal */}
      {showPopup && !hasScrolledToDiary && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-pink-50 to-rose-100 rounded-3xl p-8 max-w-md w-full shadow-2xl animate-fade-in-up border-2 border-pink-200">
            {!accepted ? (
              <>
                {/* Hugging GIF placeholder */}
                <div className="w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden bg-pink-200 flex items-center justify-center">
                  <img 
                    src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcDZ5Y3RtdHR5ZGt1NXY4N3R5dXVqMHZ1dzVhZ2lqaGVlY2JhaTN0ZCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3oEdv6sy3ulljPMGdy/giphy.gif" 
                    alt="Hugging bears"
                    className="w-full h-full object-cover"
                  />
                </div>

                <h2 className="text-2xl md:text-3xl font-serif text-rose-700 text-center mb-8 leading-relaxed">
                  Riya… will you be the love of my life? 💕
                </h2>

                <div className="flex flex-wrap justify-center gap-4 items-center">
                  <button
                    onClick={handleYesClick}
                    className="px-8 py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all animate-pulse-glow"
                    style={{
                      fontSize: `${16 + noCount * 4}px`,
                      padding: `${12 + noCount * 4}px ${32 + noCount * 8}px`,
                    }}
                  >
                    Yes 💖
                  </button>
                  <button
                    onClick={handleNoClick}
                    className={`px-6 py-2 bg-gray-300 text-gray-600 rounded-full font-semibold transition-all ${
                      wiggleNo ? 'animate-wiggle' : ''
                    }`}
                    style={{
                      transform: `translate(${noBtnPosition.x}px, ${noBtnPosition.y}px)`,
                      fontSize: `${Math.max(12 - noCount * 2, 8)}px`,
                      opacity: Math.max(1 - noCount * 0.15, 0.3),
                    }}
                  >
                    No
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center animate-fade-in-up">
                <div className="text-6xl mb-6">🥰💕✨</div>
                <h2 className="text-2xl md:text-3xl font-serif text-rose-700 mb-4">
                  I KNEW YOU LOVE ME TOO
                </h2>
                <p className="text-xl text-rose-600 mb-8">... HEHE {'>'}.{'<'}</p>
                <button
                  onClick={scrollToDiary}
                  className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105 animate-glow"
                >
                  Move to the Garden of Letters 💌
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Diary Section */}
      <section
        ref={diaryRef}
        className="min-h-screen py-20 px-4 bg-gradient-to-b from-rose-50 via-pink-50 to-purple-50 paper-texture relative"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-serif text-rose-700 text-center mb-4 animate-heartbeat">
            📖 Letters for You, Riya 💌
          </h2>
          <p className="text-center text-rose-500 mb-12 font-serif">
            Each letter holds a piece of my heart...
          </p>

          {/* Letters Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {letters.map((letter, letterIdx) => (
              <button
                key={letterIdx}
                onClick={() => setOpenLetter(letterIdx)}
                className="group relative bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg p-6 shadow-lg hover:shadow-2xl transition-all hover:scale-105 cursor-pointer border border-amber-200 animate-glow"
                style={{ animationDelay: `${letterIdx * 0.1}s` }}
              >
                {/* Envelope */}
                <div className="relative">
                  <div className="w-full h-24 bg-gradient-to-br from-rose-200 to-pink-300 rounded-t-lg relative overflow-hidden">
                    {/* Envelope flap */}
                    <div
                      className="absolute inset-0 bg-gradient-to-br from-rose-300 to-pink-400"
                      style={{
                        clipPath: 'polygon(0 0, 50% 60%, 100% 0)',
                      }}
                    />
                    {/* Heart seal */}
                    <div className="absolute top-8 left-1/2 -translate-x-1/2 text-2xl group-hover:animate-heartbeat">
                      💝
                    </div>
                  </div>
                  <div className="w-full h-16 bg-gradient-to-br from-rose-100 to-pink-200 rounded-b-lg" />
                </div>
                <p className="mt-4 text-rose-700 font-serif text-sm text-center leading-relaxed">
                  {letter.title}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Letter Modal */}
      {openLetter !== null && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setOpenLetter(null)}
        >
          <div
            className="bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 rounded-2xl p-8 max-w-lg w-full shadow-2xl animate-unfold paper-texture border-2 border-amber-200 max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center mb-6">
              <span className="text-4xl">💌</span>
            </div>
            <h3 className="text-xl font-serif text-rose-700 text-center mb-6 border-b border-rose-200 pb-4">
              {letters[openLetter].title}
            </h3>
            <div className="text-rose-800 font-serif leading-relaxed whitespace-pre-line text-center">
              {letters[openLetter].content}
            </div>
            <button
              onClick={() => setOpenLetter(null)}
              className="mt-8 w-full py-3 bg-gradient-to-r from-rose-400 to-pink-400 text-white rounded-full font-semibold hover:shadow-lg transition-all"
            >
              Close with Love 💕
            </button>
          </div>
        </div>
      )}

      {/* Photo Corner Section */}
<section className="py-20 px-4 bg-gradient-to-b from-purple-50 via-pink-50 to-rose-50 relative">
  <div className="max-w-4xl mx-auto">
    
    {/* Heading */}
    <h2 className="text-3xl md:text-4xl font-serif text-rose-700 text-center mb-4">
      🌷 Little Moments of You 🌷
    </h2>

    <p className="text-center text-rose-500 mb-12 font-serif">
      Every memory with you is treasured...
    </p>

    {/* Polaroid Photos */}
    <div className="flex flex-wrap justify-center gap-8">
      {[
        {
          img: p1,
          text: "Every time I see you, my day feels lighter.",
        },
        {
          img: p2,
          text: "Your smile is my favorite view.",
        },
        {
          img: p3,
          text: "In every moment, I find you.",
        },
      ].map((photo, index) => (
        <div
          key={index}
          className="bg-white p-4 shadow-xl rounded-sm transform hover:rotate-0 transition-all duration-500 animate-float"
          style={{
            transform: `rotate(${(index - 1) * 6}deg)`,
            animationDelay: `${index * 0.5}s`,
          }}
        >
          {/* Image Box */}
          <div className="w-48 h-48 overflow-hidden rounded-sm">
            <img
              src={photo.img}
              alt={`Memory ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Caption */}
          <p className="mt-4 text-center text-rose-600 font-serif text-sm italic">
            {photo.text}
          </p>
        </div>
      ))}
    </div>

    {/* Footer Note */}
    <p className="text-center text-rose-400 mt-8 text-sm font-serif italic">
      (Add your photos here to make it even more special 💕)
    </p>
  </div>
</section>
