"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { FiMic, FiX } from 'react-icons/fi';

export const VoiceRecordingModal = ({ isOpen, onClose, isListening }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-gray-900/90 p-8 rounded-2xl relative max-w-md w-full mx-4"
          onClick={e => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
          >
            <FiX className="w-6 h-6" />
          </button>

          {/* Mic button with ripple effect */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative">
              {/* Ripple circles */}
              {isListening && (
                <>
                  <motion.div
                    initial={{ scale: 1, opacity: 0.3 }}
                    animate={{ scale: 2, opacity: 0 }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 rounded-full bg-blue-500"
                  />
                  <motion.div
                    initial={{ scale: 1, opacity: 0.3 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
                    className="absolute inset-0 rounded-full bg-blue-500"
                  />
                </>
              )}
              
              {/* Mic button */}
              <motion.button
                whileTap={{ scale: 0.95 }}
                className={`relative z-10 p-8 rounded-full ${
                  isListening 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700'
                } transition-colors`}
              >
                <FiMic className="w-8 h-8" />
              </motion.button>
            </div>

            {/* Sound wave animation */}
            <div className="mt-8 flex items-center justify-center space-x-1">
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 10 }}
                  animate={isListening ? {
                    height: [10, 40, 10],
                    transition: {
                      duration: 1,
                      repeat: Infinity,
                      delay: i * 0.1,
                    }
                  } : { height: 10 }}
                  className="w-1 bg-blue-500 rounded-full"
                />
              ))}
            </div>

            {/* Status text */}
            <p className="mt-6 text-gray-400">
              {isListening ? 'Listening...' : 'Click the microphone to start'}
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}; 