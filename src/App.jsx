import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Heart, Music, Phone, Play, Send, Star, Volume2, Globe, Laugh, Ghost } from 'lucide-react';
import confetti from 'canvas-confetti';
import gsap from 'gsap';

// Main App Component
function App() {
  const [showMain, setShowMain] = useState(false);

  const startJourney = () => {
    setShowMain(true);
  };

  return (
    <div className="min-h-screen bg-black text-white font-body overflow-x-hidden selection:bg-pink-500 selection:text-white cursor-none">
      <CustomCursor />
      <AnimatePresence>
        {!showMain ? (
          <LandingPage onStart={startJourney} />
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="flex flex-col"
          >
            <TimelineSection />
            <GallerySection />
            <VoiceMessageSection />
            <HeartGame />
            <LetterSection />
            <ProposalSection />
            <HiddenSurprise />
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Hearts Animation (Global) */}
      <FloatingHearts />
    </div>
  );
}

// 1. Landing Page Component
function LandingPage({ onStart }) {
  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.1 }}
      className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden gradient-bg"
    >
      <div className="absolute inset-0 opacity-40 bg-[url('/images/landing.png')] bg-cover bg-center mix-blend-overlay"></div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="z-10 text-center px-4"
      >
        <h1 className="text-4xl md:text-6xl font-heading mb-6 text-pink-200 drop-shadow-lg">
          Oyeii Piyu Ji, I made something just for you… ❤️
        </h1>

        <motion.button
          whileHover={{ scale: 1.1, backgroundColor: '#db2777' }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="mt-8 px-8 py-4 bg-pink-600 rounded-full text-xl font-semibold flex items-center gap-2 shadow-[0_0_20px_rgba(219,39,119,0.5)] transition-all"
        >
          Click if you love surprises <Star className="w-6 h-6 animate-pulse" />
        </motion.button>
      </motion.div>

      {/* Floating decorations */}
      <div className="absolute top-10 left-10 text-pink-400 opacity-20"><Heart size={80} /></div>
      <div className="absolute bottom-10 right-10 text-pink-400 opacity-20"><Heart size={120} /></div>
    </motion.div>
  );
}

// 2. Love Story Timeline
function TimelineSection() {
  const scrollRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start end", "end start"]
  });

  const milestones = [
    { title: "The Day I First Saw You 👀", text: "The world stopped, and all I could see was you. Your smile changed my life forever.", color: "text-pink-300", img: "/images/First.jpeg" },
    { title: "When We Started Talking 💬", text: "Hours felt like minutes. I knew then that I never wanted to stop talking to you.", color: "text-purple-300", img: "/images/2nd.jpeg" },
    { title: "When I Realized… I Love You ❤️", text: "It wasn't a spark, it was a home. I found my peace in you.", color: "text-red-400", img: "/images/3rd.jpeg" },
    { title: "Holding Your Hand 🤝", text: "That feeling... your hand in mine, was the moment I never wanted to let go. I promise to hold you forever.", color: "text-pink-400", img: "/images/4th.jpeg" },
  ];

  return (
    <section ref={scrollRef} className="py-20 px-4 md:px-20 relative bg-black">
      <h2 className="text-5xl font-heading text-center mb-16 text-pink-500">Our Story</h2>

      <div className="max-w-4xl mx-auto space-y-32">
        {milestones.map((item, index) => (
          <TimelineItem key={index} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}

function TimelineItem({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-10`}
    >
      <div className="w-full md:w-1/2 overflow-hidden rounded-2xl shadow-2xl transition hover:scale-105 duration-500">
        <img src={item.img} alt={item.title} className="w-full h-80 object-cover" />
      </div>
      <div className="w-full md:w-1/2 text-center md:text-left">
        <h3 className={`text-3xl font-heading mb-4 ${item.color}`}>{item.title}</h3>
        <p className="text-lg text-gray-300 leading-relaxed italic">"{item.text}"</p>
      </div>
    </motion.div>
  );
}

// 3. Memory Gallery
function GallerySection() {
  const galleryImages = [
    { src: "/images/5th.jpeg", msg: "You look so beautiful here ✨" },
    { src: "/images/6th.jpeg", msg: "My favorite smile in the world 😊" },
    { src: "/images/7th.jpeg", msg: "I love everything about you ❤️" },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-black to-midnight">
      <h2 className="text-5xl font-heading text-center mb-12 text-pink-400">A Glimpse of the Most Beautiful Soul</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 md:px-20 max-w-7xl mx-auto">
        {galleryImages.map((img, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="relative group overflow-hidden rounded-xl h-64 shadow-lg shadow-pink-500/10"
          >
            <img src={img.src} alt="Memory" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-pink-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
              <p className="text-white text-center font-semibold text-lg italic">{img.msg}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// 4. Voice/Secret Message
function VoiceMessageSection() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  const togglePlay = () => {
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setPlaying(!playing);
  };

  return (
    <section className="py-20 bg-black flex flex-col items-center">
      <audio ref={audioRef} src="/Song/Audio.mpeg" onEnded={() => setPlaying(false)} />
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="p-10 rounded-3xl bg-pink-900/20 border border-pink-500/30 flex flex-col items-center gap-6 max-w-lg mx-4 text-center"
      >
        <Volume2 size={48} className="text-pink-400 animate-pulse" />
        <div>
          <h3 className="text-2xl font-semibold mb-2">Play something special 🎧</h3>
          <p className="text-gray-400 italic">I don’t know kaise bolu… but you are really special to me…</p>
        </div>

        <button
          onClick={togglePlay}
          className={`flex items-center gap-3 px-8 py-3 rounded-full transition-all ${playing ? 'bg-deep-pink ring-4 ring-pink-500/20' : 'bg-pink-600'}`}
        >
          {playing ? 'Listening...' : 'Play Audio'}
          <Play size={20} className={playing ? 'fill-white' : ''} />
        </button>
      </motion.div>
    </section>
  );
}

// 5. Letter Section (Typewriter)
function LetterSection() {
  const [startType, setStartType] = useState(false);

  return (
    <section className="py-20 bg-midnight relative overflow-hidden flex flex-col items-center">
      <div className="absolute top-0 right-0 p-10 opacity-10"><Heart size={200} /></div>

      <motion.div
        onViewportEnter={() => setStartType(true)}
        className="max-w-2xl px-6"
      >
        <h2 className="text-5xl font-heading text-pink-400 mb-10 text-center">My Letter to You</h2>
        <div className="bg-pink-900/10 p-10 rounded-2xl border-l-4 border-pink-500 font-body text-xl md:text-2xl leading-relaxed text-pink-100 italic">
          {startType && (
            <TypewriterText text="From the moment you came into my life, everything started feeling different… You are not just special… you are my peace, my happiness, my everything ❤️" />
          )}
        </div>
      </motion.div>
    </section>
  );
}

function TypewriterText({ text }) {
  const [displayed, setDisplayed] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timer = setTimeout(() => {
        setDisplayed((prev) => prev + text[index]);
        setIndex(index + 1);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [index, text]);

  return <span>{displayed}<span className="animate-pulse">|</span></span>;
}

// 6. Proposal Section (The Big Moment)
function ProposalSection() {
  const [proposed, setProposed] = useState(false);
  const [thinkPos, setThinkPos] = useState({ x: 0, y: 0 });
  const [showResult, setShowResult] = useState(false);

  const moveThinkButton = () => {
    const randomX = Math.random() * (window.innerWidth - 200) - (window.innerWidth / 2 - 100);
    const randomY = Math.random() * (window.innerHeight - 200) - (window.innerHeight / 2 - 100);
    setThinkPos({ x: randomX, y: randomY });
  };

  const handleYes = () => {
    setProposed(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#db2777', '#fbcfe8', '#ffffff']
    });
    setTimeout(() => setShowResult(true), 1000);
  };

  return (
    <section className="h-screen flex flex-col items-center justify-center bg-black relative overflow-hidden">
      {!showResult ? (
        <div className="text-center z-10 px-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            className="mb-10"
          >
            <Heart className="mx-auto text-red-500 fill-red-500 mb-6 float" size={100} />
            <h2 className="text-4xl md:text-6xl font-heading text-pink-200">So… will you be mine forever?</h2>
          </motion.div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-10 mt-10">
            <motion.button
              whileHover={{ scale: 1.2, boxShadow: "0px 0px 30px rgba(255, 0, 100, 0.5)" }}
              onClick={handleYes}
              className="px-12 py-5 bg-gradient-to-r from-pink-600 to-red-600 rounded-full text-2xl font-bold shadow-xl"
            >
              💖 YES
            </motion.button>

            <motion.button
              animate={{ x: thinkPos.x, y: thinkPos.y }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              onMouseEnter={moveThinkButton}
              onClick={moveThinkButton}
              className="px-10 py-4 bg-gray-800/50 rounded-full text-xl text-gray-400"
            >
              😅 THINK AGAIN
            </motion.button>
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center z-10 px-4"
        >
          <h2 className="text-5xl md:text-7xl font-heading text-pink-400 mb-6">You just made me the happiest person alive ❤️</h2>
          <p className="text-2xl text-pink-200 italic font-body">I promise to love you more with every heartbeat.</p>
        </motion.div>
      )}

      {/* Heart Particles Background */}
      <HeartParticles />
    </section>
  );
}

// 7. Hidden Surprise (Secret Area)
function HiddenSurprise() {
  const [open, setOpen] = useState(false);
  const languages = [
    "I Love You (English)", "Te Amo (Spanish)", "Je t'aime (French)", "Ich liebe dich (German)",
    "Ti amo (Italian)", "Aishiteru (Japanese)", "Saranghae (Korean)", "Wo ai ni (Chinese)",
    "Main tumse pyar karta hoon (Hindi)", "Te sakam (Macedonian)", "Naku penda (Swahili)",
    "Eu te amo (Portuguese)", "S'agapo (Greek)", "Ya tebya lyublyu (Russian)", "Miluji tě (Czech)"
  ];

  return (
    <section className="py-20 text-center">
      <button
        onClick={() => setOpen(!open)}
        className="text-gray-600 hover:text-pink-900 transition-colors text-sm"
      >
        Wait, there's a hidden secret... click here
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-10 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 px-4 overflow-hidden"
          >
            {languages.map((l, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="p-3 bg-pink-900/10 rounded-lg text-pink-300 border border-pink-900/20"
              >
                {l}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// Mini Game: Catch the heart
function HeartGame() {
  const [score, setScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [targetPos, setTargetPos] = useState({ x: 50, y: 50 });

  const moveHeart = () => {
    setScore(s => s + 1);
    setTargetPos({
      x: Math.random() * 80 + 10,
      y: Math.random() * 80 + 10
    });
  };

  return (
    <div className="py-20 bg-black text-center">
      <h3 className="text-3xl font-heading text-pink-400 mb-6">Mini Challenge: Catch My Heart</h3>
      <p className="text-gray-400 mb-10">Score to unlock a secret message: {score}/5</p>

      <div className="relative h-64 md:h-96 w-full max-w-3xl mx-auto border border-pink-500/20 rounded-2xl overflow-hidden bg-pink-900/5">
        {score < 5 ? (
          <motion.button
            animate={{ left: `${targetPos.x}%`, top: `${targetPos.y}%` }}
            className="absolute p-4 text-red-500 transition-none"
            onClick={moveHeart}
          >
            <Heart size={48} fill="currentColor" />
          </motion.button>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center h-full gap-4">
            <Star className="text-yellow-400" size={64} fill="currentColor" />
            <p className="text-2xl italic text-white">"You've already caught my heart forever. No game needed."</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

// Utility Components
function FloatingHearts() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          initial={{
            x: Math.random() * window.innerWidth,
            y: window.innerHeight + 100,
            opacity: 0.2 + Math.random() * 0.5,
            scale: 0.5 + Math.random() * 1
          }}
          animate={{
            y: -100,
            x: `+=${Math.sin(i) * 100}px`
          }}
          transition={{
            duration: 10 + Math.random() * 20,
            repeat: Infinity,
            delay: Math.random() * 20
          }}
          className="absolute text-pink-500/30"
        >
          <Heart size={24} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
}

function HeartParticles() {
  return (
    <div className="absolute inset-0 opacity-20 pointer-events-none">
      {[...Array(30)].map((_, i) => (
        <div
          key={i}
          className="absolute animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`
          }}
        >
          <Heart size={Math.random() * 20 + 10} className="text-pink-500" />
        </div>
      ))}
    </div>
  );
}

function CustomCursor() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState([]);

  useEffect(() => {
    const handleMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      setTrail(prev => [{ x: e.clientX, y: e.clientY, id: Date.now() }, ...prev].slice(0, 10));
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-6 h-6 text-pink-500 pointer-events-none z-[9999] flex items-center justify-center"
        animate={{ x: mousePos.x - 12, y: mousePos.y - 12 }}
        transition={{ type: 'spring', damping: 20, stiffness: 250, mass: 0.5 }}
      >
        <Heart size={24} fill="currentColor" />
      </motion.div>
      {trail.map((t, i) => (
        <motion.div
          key={t.id}
          initial={{ opacity: 0.5, scale: 1 }}
          animate={{ opacity: 0, scale: 0.5 }}
          className="fixed top-0 left-0 text-pink-400 pointer-events-none z-[9998]"
          style={{ left: t.x - 8, top: t.y - 8 }}
        >
          <Heart size={16} fill="currentColor" />
        </motion.div>
      ))}
    </>
  );
}

function Footer() {
  return (
    <footer className="py-10 text-center text-gray-500 text-sm border-t border-pink-900/20">
      Made with ❤️ by Subhankar | 2026
    </footer>
  );
}

export default App;
