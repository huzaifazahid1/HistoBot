"use client";

import { motion } from 'framer-motion';
import { FiLoader } from 'react-icons/fi';

export default function ModernPreloader() {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 to-black text-white">
      <motion.div
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
        className="mb-8"
      >
        <FiLoader className="w-16 h-16 text-blue-500 animate-spin" />
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-2xl font-bold tracking-wide"
      >
        Loading HistoBot...
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.7, repeat: Infinity, repeatType: 'reverse' }}
        className="mt-4 text-blue-400 text-lg"
      >
        Please wait
      </motion.p>
    </div>
  );
} 