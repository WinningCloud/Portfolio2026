import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNotification } from '../context/NotificationContext';

const DISCS = [
  {
    id: 'wundergrl',
    name: 'wundergrl',
    url: '/music/Invex - wundergrl [NCS Release].mp3',
    texture: 'https://raw.githubusercontent.com/InventivetalentDev/minecraft-assets/1.19.2/assets/minecraft/textures/item/music_disc_13.png'
  },
  {
    id: 'earth',
    name: 'Earth',
    url: '/music/K-391 - Earth [NCS Release].mp3',
    texture: 'https://raw.githubusercontent.com/InventivetalentDev/minecraft-assets/1.19.2/assets/minecraft/textures/item/music_disc_cat.png'
  },
  {
    id: 'hit_the_ground',
    name: 'Hit The Ground',
    url: '/music/LULO, kaya! - Hit The Ground [NCS Release].mp3',
    texture: 'https://raw.githubusercontent.com/InventivetalentDev/minecraft-assets/1.19.2/assets/minecraft/textures/item/music_disc_blocks.png'
  },
  {
    id: 'fade',
    name: 'fade',
    url: '/music/dashie - fade [NCS Release].mp3',
    texture: 'https://raw.githubusercontent.com/InventivetalentDev/minecraft-assets/1.19.2/assets/minecraft/textures/item/music_disc_chirp.png'
  }
];


const Jukebox = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [loadedDisc, setLoadedDisc] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const { triggerNotification } = useNotification();
  const [hasAchieved, setHasAchieved] = useState(false);
  const [hasClickedJukebox, setHasClickedJukebox] = useState(false);
  const [isBumping, setIsBumping] = useState(false);

  // Floating Notes State
  const [notes, setNotes] = useState([]);
  const noteIdRef = useRef(0);

  useEffect(() => {
    if (!isPlaying) return;

    const colors = ['#55FF55', '#FF55FF', '#55FFFF', '#FFFF55', '#FF5555'];
    const symbols = ['♪', '♫'];
    let timeoutId;

    const spawnNote = () => {
      const newNote = {
        id: noteIdRef.current++,
        symbol: symbols[Math.floor(Math.random() * symbols.length)],
        color: colors[Math.floor(Math.random() * colors.length)],
        left: 20 + Math.random() * 60, // 20% to 80% left
        size: 16 + Math.random() * 10, // 16px to 26px
        duration: 3 + Math.random() * 2, // 3 to 5 seconds
        targetY: -100 - Math.random() * 80,
        targetX: (Math.random() - 0.5) * 60
      };
      setNotes(prev => [...prev, newNote]);

      // Schedule next spawn randomly between 600ms and 1500ms
      timeoutId = setTimeout(spawnNote, 600 + Math.random() * 900);
    };

    timeoutId = setTimeout(spawnNote, 500);

    return () => clearTimeout(timeoutId);
  }, [isPlaying]);

  const removeNote = (id) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  useEffect(() => {
    if (hasClickedJukebox) return;

    const interval = setInterval(() => {
      setIsBumping(true);
      setTimeout(() => setIsBumping(false), 250);
    }, 15000);

    return () => clearInterval(interval);
  }, [hasClickedJukebox]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, loadedDisc]);

  const loadDisc = (disc) => {
    setLoadedDisc(disc);
    setIsPlaying(true);
    setIsOpen(false);

    if (!hasAchieved) {
      triggerNotification({
        heading: "Advancement Made!",
        headingColor: "#FFFF55", // Minecraft Yellow
        subtext: "Those Were the Days",
        icon: <img src="/images/jukebox.png" alt="Jukebox" className="w-10 h-10 drop-shadow-md object-contain" style={{ imageRendering: 'pixelated' }} />
      });
      setHasAchieved(true);
    }
  };

  const stopMusic = () => {
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setLoadedDisc(null);
  };

  return (
    <div className="fixed left-10 bottom-6 z-50 flex flex-col items-center">

      {/* Audio Element */}
      {loadedDisc && (
        <audio
          ref={audioRef}
          src={loadedDisc.url}
          loop
          onEnded={() => setIsPlaying(false)}
        />
      )}

      {/* Pop-up Inventory (Now Above) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="absolute bottom-full mb-6 bg-[#C6C6C6] border-[3px] border-t-white border-l-white border-b-[#555] border-r-[#555] p-2 flex flex-col gap-2 shadow-[0_10px_30px_rgba(0,0,0,0.5)] z-20"
          >
            <div className="text-[#333] font-pixel text-[10px] mb-1">Music Discs</div>
            <div className="grid grid-cols-2 gap-2">
              {DISCS.map((disc) => (
                <button
                  key={disc.id}
                  onClick={() => loadDisc(disc)}
                  className={`w-[40px] h-[40px] bg-[#8B8B8B] border-[2px] border-t-[#373737] border-l-[#373737] border-b-white border-r-white flex items-center justify-center hover:bg-[#A0A0A0] transition-colors ${loadedDisc?.id === disc.id ? 'bg-[#A0A0A0] shadow-[inset_0_0_5px_rgba(0,0,0,0.5)]' : ''}`}
                >
                  <img src={disc.texture} alt={disc.name} className="w-[24px] h-[24px] hover:scale-110 transition-transform" style={{ imageRendering: 'pixelated' }} title={disc.name} />
                </button>
              ))}
            </div>
            {/* Eject current disc option */}
            {loadedDisc && (
              <button
                onClick={stopMusic}
                className="mt-1 w-full bg-[#8B8B8B] text-[#333] font-pixel text-[8px] py-1 border-[2px] border-t-[#373737] border-l-[#373737] border-b-white border-r-white hover:bg-[#A0A0A0] active:border-t-white active:border-l-white active:border-b-[#373737] active:border-r-[#373737]"
              >
                Eject
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Illustration Overlay */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute -top-[80px] left-[-10px] w-[180px] pointer-events-none flex flex-col items-center z-10"
          >
            <span className="font-pixel text-white text-[13px] leading-relaxed drop-shadow-[2px_2px_0_#000] -rotate-2 text-center mb-1">
              {/* Enjoy some music while you go through my profile! */}
              Insert a disc before you dive into the portfolio!
            </span>
            <svg width="24" height="30" viewBox="0 0 24 30" className="drop-shadow-[2px_2px_0_#000]" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 0 V26" strokeDasharray="4 4" />
              <path d="M6 20 L12 26 L18 20" />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Jukebox Block */}
      <div className="relative group cursor-pointer z-10" onClick={() => { setIsOpen(!isOpen); setHasClickedJukebox(true); }}>
        <motion.div
          animate={isBumping ? { scale: [1, 1.05, 1], y: [0, -4, 0] } : { scale: 1, y: 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="relative"
        >
          {/* Floating Notes */}
          <AnimatePresence>
            {notes.map(note => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 20, x: 0 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  y: [20, note.targetY],
                  x: [0, note.targetX / 2, note.targetX]
                }}
                transition={{ duration: note.duration, ease: "linear" }}
                onAnimationComplete={() => removeNote(note.id)}
                className="absolute pointer-events-none font-pixel z-0"
                style={{
                  left: `${note.left}%`,
                  top: '20px',
                  color: note.color,
                  fontSize: `${note.size}px`,
                  textShadow: '2px 2px 0px #000',
                }}
              >
                {note.symbol}
              </motion.div>
            ))}
          </AnimatePresence>

          <div className="w-[172px] h-[172px] relative transform transition-transform hover:scale-105 drop-shadow-2xl z-10">
            <img src="/images/jukebox.png" alt="Minecraft Jukebox" className="w-full h-full object-contain relative z-10" style={{ imageRendering: 'pixelated' }} />

            {/* Spinning disc indicator if playing */}
            {isPlaying && loadedDisc && (
              <div
                className="absolute top-[16px] left-[32%] w-[60px] h-[60px] pointer-events-none z-20"
                style={{ transform: 'rotateX(60deg) rotateZ(45deg)' }}
              >
                <motion.img
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                  src={loadedDisc.texture}
                  className="w-full h-full drop-shadow-[0_0_10px_rgba(85,255,85,0.6)]"
                  style={{ imageRendering: 'pixelated' }}
                />
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Now Playing Tag (Fixed Space Placeholder to prevent layout shift) */}
      <div className="h-[20px] mt-2 flex items-center justify-center">
        <AnimatePresence>
          {isPlaying && loadedDisc && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-[160px] text-center overflow-hidden text-ellipsis whitespace-nowrap text-[#55FF55] font-pixel text-[10px] drop-shadow-[2px_2px_0_#000] tracking-wider"
              title={`Playing: ${loadedDisc.name}`}
            >
              {loadedDisc.name}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="flex gap-2 mt-2 z-10 bg-[#C6C6C6] p-1 border-[2px] border-t-white border-l-white border-b-[#555] border-r-[#555]">
        <button
          onClick={() => { if (loadedDisc) setIsPlaying(true); }}
          className={`w-[28px] h-[28px] flex items-center justify-center bg-[#8B8B8B] border-[2px] ${isPlaying ? 'border-t-[#373737] border-l-[#373737] border-b-white border-r-white bg-[#A0A0A0]' : 'border-t-white border-l-white border-b-[#373737] border-r-[#373737]'} active:border-t-[#373737] active:border-l-[#373737] active:border-b-white active:border-r-white`}
          title="Play"
        >
          <div className="w-0 h-0 border-t-[4px] border-t-transparent border-l-[6px] border-l-[#333] border-b-[4px] border-b-transparent ml-[2px]"></div>
        </button>
        <button
          onClick={() => setIsPlaying(false)}
          className={`w-[28px] h-[28px] flex items-center justify-center bg-[#8B8B8B] border-[2px] ${!isPlaying && loadedDisc ? 'border-t-[#373737] border-l-[#373737] border-b-white border-r-white bg-[#A0A0A0]' : 'border-t-white border-l-white border-b-[#373737] border-r-[#373737]'} active:border-t-[#373737] active:border-l-[#373737] active:border-b-white active:border-r-white`}
          title="Pause"
        >
          <div className="flex gap-[3px]">
            <div className="w-[3px] h-[10px] bg-[#333]"></div>
            <div className="w-[3px] h-[10px] bg-[#333]"></div>
          </div>
        </button>
        <button
          onClick={stopMusic}
          className="w-[28px] h-[28px] flex items-center justify-center bg-[#8B8B8B] border-[2px] border-t-white border-l-white border-b-[#373737] border-r-[#373737] active:border-t-[#373737] active:border-l-[#373737] active:border-b-white active:border-r-white"
          title="Stop"
        >
          <div className="w-[10px] h-[10px] bg-[#333]"></div>
        </button>
      </div>

    </div>
  );
};

export default Jukebox;
