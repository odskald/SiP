'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Landing() {
  const router = useRouter();
  const [isExiting, setIsExiting] = useState(false);

  const handleEnter = () => {
    setIsExiting(true);
    setTimeout(() => {
      router.push('/home');
    }, 1000);
  };

  return (
    <main 
      onClick={handleEnter}
      className="min-h-screen bg-black text-white flex flex-col items-center justify-center overflow-hidden relative selection:bg-red-900 selection:text-white cursor-pointer"
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-900 via-black to-black opacity-80" />
      
      {/* Content Container */}
      <motion.div 
        className="z-10 flex flex-col items-center gap-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: isExiting ? 0 : 1 }}
        transition={{ duration: 1 }}
      >
        {/* Logo/Title */}
        <div className="text-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="relative"
          >
            <h1 className="text-9xl font-bold tracking-tighter text-zinc-100 font-cinzel mix-blend-difference">
              SiP
            </h1>
            <motion.div 
              className="absolute -inset-4 bg-red-900/20 blur-3xl -z-10 rounded-full"
              animate={{ 
                opacity: [0.2, 0.5, 0.2],
                scale: [1, 1.2, 1]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
            />
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
            className="text-zinc-500 tracking-[0.5em] text-xs mt-4 uppercase font-montserrat"
          >
            Suffering is the Price
          </motion.p>
        </div>
      </motion.div>

      {/* Exit Transition Overlay */}
      {isExiting && (
        <motion.div 
          className="fixed inset-0 bg-black z-50 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />
      )}
    </main>
  );
}
