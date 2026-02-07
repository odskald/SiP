'use client';

import { motion } from 'framer-motion';
import { Mic, Users, Heart } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-red-900 selection:text-white">
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden px-4">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-800 via-black to-black opacity-50" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10 text-center"
        >
          <h1 className="text-6xl md:text-9xl font-bold tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-600">
            SiP
          </h1>
          <h2 className="text-2xl md:text-4xl font-light tracking-widest uppercase text-zinc-400">
            Suffering is the Price
          </h2>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 animate-bounce"
        >
          <span className="text-zinc-500 text-sm">Scroll to discover</span>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 md:px-20 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h3 className="text-3xl font-bold mb-6 border-l-4 border-red-800 pl-4">Who We Are</h3>
            <p className="text-lg text-zinc-300 leading-relaxed mb-6">
              SiP (Suffering is the Price) is a community dedicated to those who understand that growth often comes through struggle. 
              We are a group of individuals who share our stories, our pains, and our triumphs.
            </p>
            <p className="text-lg text-zinc-300 leading-relaxed">
              We believe in the power of voice and the strength found in shared experiences.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-zinc-900 p-6 rounded-lg border border-zinc-800 flex flex-col items-center text-center">
              <Users className="w-8 h-8 mb-4 text-red-500" />
              <h4 className="font-bold">Community</h4>
            </div>
            <div className="bg-zinc-900 p-6 rounded-lg border border-zinc-800 flex flex-col items-center text-center">
              <Mic className="w-8 h-8 mb-4 text-red-500" />
              <h4 className="font-bold">Speak Up</h4>
            </div>
            <div className="bg-zinc-900 p-6 rounded-lg border border-zinc-800 flex flex-col items-center text-center col-span-2">
              <Heart className="w-8 h-8 mb-4 text-red-500" />
              <h4 className="font-bold">Connection</h4>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Speakers Section */}
      <section className="py-20 px-4 md:px-20 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h3 className="text-4xl font-bold mb-4">Our Voices</h3>
            <p className="text-zinc-400">Those who know us, speak for us.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Placeholder Speaker Cards */}
            {[1, 2, 3].map((i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-red-900/50 transition-colors group"
              >
                <div className="h-48 bg-zinc-800 flex items-center justify-center">
                  <Users className="w-16 h-16 text-zinc-600 group-hover:text-red-500 transition-colors" />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-bold mb-2">Speaker Name {i}</h4>
                  <p className="text-zinc-400 text-sm mb-4">Community Member</p>
                  <p className="text-zinc-500 text-sm">
                    "Sharing my journey of overcoming obstacles and finding strength in the struggle."
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button className="px-8 py-3 bg-red-900 hover:bg-red-800 text-white font-bold rounded-full transition-colors">
              Join the Conversation
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-zinc-600 text-sm border-t border-zinc-900">
        <p>&copy; {new Date().getFullYear()} SiP - Suffering is the Price. All rights reserved.</p>
      </footer>
    </main>
  );
}
