import { useState } from 'react';
import { motion } from 'framer-motion';

const Heart = ({ x, y, delay, size = 30 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: [0.3, 0.8, 0.3], y: [0, -100, -200] }}
      transition={{
        duration: 4,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      style={{
        position: 'absolute',
        left: x,
        top: y,
        fontSize: size,
      }}
    >
      ❤️
    </motion.div>
  );
};

const FloatingRose = ({ delay, color1, color2, color3 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.5 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.8, type: 'spring', stiffness: 100 }}
      whileHover={{ scale: 1.15, rotate: 15 }}
      style={{ cursor: 'pointer' }}
    >
      <motion.div
        animate={{
          y: [0, -25, 0],
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          duration: 4 + delay,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <svg width="120" height="150" viewBox="0 0 100 120" fill="none">
          {/* Petals - outer ring */}
          <motion.circle cx="50" cy="20" r="12" fill={color1} />
          <motion.circle cx="65" cy="28" r="10" fill={color2} />
          <motion.circle cx="35" cy="28" r="10" fill={color2} />
          <motion.circle cx="75" cy="45" r="9" fill={color3} />
          <motion.circle cx="25" cy="45" r="9" fill={color3} />
          
          {/* Center petals */}
          <motion.circle cx="50" cy="48" r="11" fill={color1} />
          <motion.circle cx="55" cy="35" r="8" fill={color1} opacity="0.8" />
          <motion.circle cx="45" cy="35" r="8" fill={color1} opacity="0.8" />
          
          {/* Stem */}
          <line x1="50" y1="60" x2="48" y2="110" stroke="#1b5e20" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="50" y1="60" x2="52" y2="110" stroke="#2d5016" strokeWidth="2.5" strokeLinecap="round" />
          
          {/* Leaves */}
          <ellipse cx="42" cy="85" rx="7" ry="5" fill="#43a047" opacity="0.9" transform="rotate(-40 42 85)" />
          <ellipse cx="58" cy="95" rx="7" ry="5" fill="#66bb6a" opacity="0.9" transform="rotate(40 58 95)" />
        </svg>
      </motion.div>
    </motion.div>
  );
};

export default function Home() {
  const [magic, setMagic] = useState(false);
  const [loading, setLoading] = useState(false);
  const [noClickCount, setNoClickCount] = useState(0);
  const [showPopup, setShowPopup] = useState(false);

  const handleMagicClick = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setMagic(true);
    }, 5000);
  };

  const handleNoClick = () => {
    const newCount = noClickCount + 1;
    setNoClickCount(newCount);
    if (newCount >= 6) {
      setShowPopup(true);
    }
  };

  const handleReset = () => {
    setMagic(false);
    setLoading(false);
    setNoClickCount(0);
    setShowPopup(false);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'background 800ms ease, color 600ms ease',
        background: magic
          ? `
            radial-gradient(circle at 5% 10%, #ff1493 0%, transparent 15%),
            radial-gradient(circle at 95% 5%, #ff69b4 0%, transparent 15%),
            radial-gradient(circle at 50% 15%, #ffb6d9 0%, transparent 18%),
            radial-gradient(circle at 15% 45%, #ff1493 0%, transparent 15%),
            radial-gradient(circle at 85% 35%, #ff69b4 0%, transparent 15%),
            radial-gradient(circle at 30% 75%, #ffb6d9 0%, transparent 18%),
            radial-gradient(circle at 70% 65%, #ff1493 0%, transparent 15%),
            radial-gradient(circle at 50% 85%, #ff69b4 0%, transparent 15%),
            radial-gradient(circle at 10% 90%, #ffb6d9 0%, transparent 18%),
            radial-gradient(circle at 90% 75%, #ff1493 0%, transparent 15%),
            radial-gradient(circle at 45% 45%, #ff69b4 0%, transparent 12%),
            radial-gradient(circle at 75% 20%, #ffb6d9 0%, transparent 15%),
            linear-gradient(135deg, #ffe4e1 0%, #fff0f5 50%, #ffc0cb 100%)
          `
          : `
            radial-gradient(2px 2px at 20px 30px, #eee, rgba(0,0,0,0.2)),
            radial-gradient(2px 2px at 60px 70px, #fff, rgba(0,0,0,0.3)),
            radial-gradient(1px 1px at 50px 50px, #fff, rgba(0,0,0,0.2)),
            radial-gradient(1px 1px at 130px 80px, #fff, rgba(0,0,0,0.2)),
            radial-gradient(2px 2px at 90px 10px, #fff, rgba(0,0,0,0.2)),
            linear-gradient(135deg, #0f172a 0%, #020617 50%, #000000 100%)
          `,
        backgroundSize: magic ? 'auto' : '200px 200px, 150px 150px, 170px 170px, 210px 210px, 100px 100px, 100% 100%',
        backgroundPosition: magic ? 'center' : '0 0, 40px 60px, 130px 270px, 70px 100px, 0 0, 0 0',
        color: magic ? '#111827' : '#f8fafc',
        padding: '2rem',
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
      }}
    >
      <div style={{ textAlign: 'center', maxWidth: '600px', position: 'relative', zIndex: 10 }}>
        {magic && (
          <>
            <Heart x="5%" y="10%" delay={0} size={24} />
            <Heart x="15%" y="20%" delay={0.2} size={32} />
            <Heart x="25%" y="5%" delay={0.4} size={28} />
            <Heart x="35%" y="25%" delay={0.6} size={26} />
            <Heart x="50%" y="15%" delay={0.8} size={30} />
            <Heart x="65%" y="20%" delay={1} size={28} />
            <Heart x="75%" y="10%" delay={1.2} size={32} />
            <Heart x="85%" y="25%" delay={1.4} size={26} />
            <Heart x="95%" y="18%" delay={1.6} size={28} />
            <Heart x="10%" y="60%" delay={0.3} size={30} />
            <Heart x="40%" y="70%" delay={0.9} size={28} />
            <Heart x="70%" y="65%" delay={1.5} size={32} />
            <Heart x="90%" y="75%" delay={2} size={26} />
          </>
        )}

        {loading && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>YIPPIEEEEEEEE! <br></br> Preparing ... ✨</p>
            <motion.div
              animate={{ scale: [1, 1.3, 1], y: [0, -20, 0] }}
              transition={{ duration: 0.6, repeat: Infinity }}
              style={{ fontSize: '4rem' }}
            >
              ❤️
            </motion.div>
          </div>
        )}

        {!magic && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
          >

            <motion.p
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                fontSize: '1.5rem',
                opacity: 0.85,
                marginBottom: '2rem',
                lineHeight: '1.8',
              }}
            >
              Look at the stars, look how they shine for you
              <br></br>
              <motion.span
                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                style={{ display: 'inline-block', fontSize: '2.5rem' }}
              >
                🌟🌟🌟🌟
              </motion.span>
              <br></br>
              And everything you do, yeah, they were all yellow 
              <br></br>
              <motion.span
                animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                style={{ display: 'inline-block', fontSize: '2.5rem' }}
              >
                💛💛💛
              </motion.span>

              <br></br>
              <br></br>

              
                Wanna see some magic Sabi-san?🎩
              <br></br>
            </motion.p>

            <motion.button
              onClick={handleMagicClick}
              animate={{ scale: 1 + noClickCount * 0.08 }}
              whileHover={{ scale: 1.05 + noClickCount * 0.08, boxShadow: '0 10px 30px rgba(255, 71, 111, 0.4)' }}
              whileTap={{ scale: 0.95 + noClickCount * 0.08 }}
              style={{
                padding: '16px 40px',
                fontSize: (1.1 + noClickCount * 0.1) + 'rem',
                fontWeight: '600',
                border: 'none',
                borderRadius: '9999px',
                background: '#ff476f',
                color: 'white',
                cursor: 'pointer',
                boxShadow: '0 6px 24px rgba(255, 71, 111, 0.3)',
              }}
            >
                Haaiii
            </motion.button>

            <motion.button
              onClick={handleNoClick}
              animate={{ scale: Math.max(0.3, 1 - noClickCount * 0.15) }}
              whileHover={{ scale: Math.max(0.3, 1 - noClickCount * 0.15) * 1.05 }}
              whileTap={{ scale: Math.max(0.3, 1 - noClickCount * 0.15) * 0.95 }}
              style={{
                marginTop: '1rem',
                padding: '10px 24px',
                fontSize: Math.max(0.5, 1 - noClickCount * 0.15) + 'rem',
                fontWeight: '600',
                border: 'none',
                borderRadius: '9999px',
                background: '#999',
                color: 'white',
                cursor: 'pointer',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
              }}
            >
                Noi
            </motion.button>

            {showPopup && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  marginTop: '2rem',
                  padding: '2rem',
                  background: 'rgba(255, 255, 255, 0.95)',
                  borderRadius: '1rem',
                  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)',
                  textAlign: 'center',
                }}
              >
                <p style={{ fontSize: '1.3rem', color: '#111827', marginBottom: '1.5rem', fontWeight: '600' }}>pleaseeeee 🥺</p>
                <motion.button
                  onClick={handleMagicClick}
                  whileHover={{ scale: 1.1, boxShadow: '0 10px 30px rgba(255, 71, 111, 0.4)' }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    padding: '12px 28px',
                    fontSize: '1rem',
                    fontWeight: '600',
                    border: 'none',
                    borderRadius: '9999px',
                    background: '#ff476f',
                    color: 'white',
                    cursor: 'pointer',
                    boxShadow: '0 6px 24px rgba(255, 71, 111, 0.3)',
                  }}
                >
                    pleaseeeee
                </motion.button>
              </motion.div>
            )}
          </motion.div>
        )}

        {!loading && magic && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
          >
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '1.5rem' }}
            >
              Happy Rose Day My Baby!
            </motion.h1>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              style={{
                marginTop: '1rem',
                display: 'flex',
                gap: '1.5rem',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <FloatingRose delay={0} color1="#ff1744" color2="#ff5252" color3="#ff6e40" />
              <FloatingRose delay={0.15} color1="#e91e63" color2="#f06292" color3="#ec407a" />
              <FloatingRose delay={0.3} color1="#c2185b" color2="#e91e63" color3="#d81b60" />
            </motion.div>
          </motion.div>
        )}

        {!loading && magic && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            style={{
              marginTop: '3rem',
              fontSize: '1.5rem',
              fontWeight: '600',
              color: '#ff476f',
            }}
          >
            You da real magic my darling ✨
          </motion.div>
        )}

        {!loading && magic && (
          <motion.button
            onClick={handleReset}
            whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(255, 71, 111, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            style={{
              marginTop: '2rem',
              padding: '12px 28px',
              fontSize: '1rem',
              fontWeight: '600',
              border: 'none',
              borderRadius: '9999px',
              background: '#ff476f',
              color: 'white',
              cursor: 'pointer',
              boxShadow: '0 6px 24px rgba(255, 71, 111, 0.3)',
            }}
          >
            Experience again!
          </motion.button>
        )}
      </div>
    </div>
  );
}
