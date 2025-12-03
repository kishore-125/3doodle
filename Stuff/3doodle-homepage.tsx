import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Homepage = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [showParticles, setShowParticles] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const particles = Array.from({ length: 20 }, (_, i) => i);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      
      {/* Animated Background Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((particle) => (
          <motion.div
            key={particle}
            className="absolute w-2 h-2 bg-white rounded-full opacity-20"
            animate={{
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 100 - 50],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Mouse Follower */}
      <motion.div
        className="fixed w-6 h-6 bg-cyan-400 rounded-full pointer-events-none z-50 mix-blend-difference"
        animate={{
          x: mousePos.x - 12,
          y: mousePos.y - 12,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
        }}
      />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        
        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <motion.h1 
            className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 mb-4"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              backgroundSize: "200% 200%",
            }}
          >
            3doodle
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-2xl text-gray-300 font-medium"
          >
            Draw in 3D, Guess with Friends! 🎨🎮
          </motion.p>
        </motion.div>

        {/* Floating 3D Icons */}
        <div className="absolute top-20 left-20">
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="text-6xl"
          >
            🎲
          </motion.div>
        </div>

        <div className="absolute top-32 right-32">
          <motion.div
            animate={{
              y: [0, 15, 0],
              rotate: [0, -15, 15, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="text-5xl"
          >
            ✏️
          </motion.div>
        </div>

        <div className="absolute bottom-32 left-32">
          <motion.div
            animate={{
              y: [0, -10, 0],
              x: [0, 10, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="text-4xl"
          >
            🧩
          </motion.div>
        </div>

        {/* Main Action Button */}
        <motion.button
          className="relative group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowParticles(!showParticles)}
        >
          <motion.div
            className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 p-1 rounded-2xl"
            animate={{
              rotate: isHovered ? 360 : 0,
            }}
            transition={{
              duration: 0.6,
              ease: "easeInOut",
            }}
          >
            <div className="bg-gray-900 px-12 py-6 rounded-xl">
              <span className="text-3xl font-bold text-white flex items-center gap-3">
                🚀 Create Lobby
                <motion.span
                  animate={{
                    x: isHovered ? 5 : 0,
                  }}
                  transition={{
                    duration: 0.2,
                  }}
                >
                  →
                </motion.span>
              </span>
            </div>
          </motion.div>
          
          {/* Button Glow Effect */}
          <motion.div
            className="absolute inset-0 rounded-2xl bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 opacity-0 blur-xl"
            animate={{
              opacity: isHovered ? 0.6 : 0,
            }}
            transition={{
              duration: 0.3,
            }}
          />
        </motion.button>

        {/* Feature Cards */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl"
        >
          {[
            { icon: "🎨", title: "3D Drawing", desc: "Sketch in three dimensions!" },
            { icon: "🎮", title: "Multiplayer", desc: "Play with your squad in real-time" },
            { icon: "🏆", title: "Guess & Win", desc: "Score points for correct guesses" },
          ].map((feature, index) => (
            <motion.div
              key={index}
              className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20"
              whileHover={{
                scale: 1.05,
                backgroundColor: "rgba(255, 255, 255, 0.15)",
              }}
              transition={{
                duration: 0.2,
              }}
            >
              <div className="text-4xl mb-3">{feature.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-300">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Particle Explosion Effect */}
        <AnimatePresence>
          {showParticles && (
            <div className="fixed inset-0 pointer-events-none z-40">
              {Array.from({ length: 50 }, (_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-4 h-4 rounded-full"
                  style={{
                    backgroundColor: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'][i % 5],
                    left: '50%',
                    top: '50%',
                  }}
                  initial={{ scale: 0, x: 0, y: 0 }}
                  animate={{
                    scale: [0, 1, 0],
                    x: (Math.random() - 0.5) * 1000,
                    y: (Math.random() - 0.5) * 1000,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 2,
                    ease: "easeOut",
                  }}
                />
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* Status Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="fixed bottom-8 left-8 bg-black/50 backdrop-blur-lg rounded-lg px-4 py-2 text-green-400 font-mono"
        >
          🟢 Online • Ready to doodle!
        </motion.div>
      </div>
    </div>
  );
};

export default Homepage;