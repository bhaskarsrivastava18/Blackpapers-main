'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-150 to-purple-300 p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-6xl mx-auto">
        <div className="flex flex-col items-center justify-center text-center">
          {/* Logo Section */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative mb-6 sm:mb-8 md:mb-10 mt-30"
          >
            <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 mx-auto flex items-center justify-center bg-black rounded-2xl p-3 sm:p-4 shadow-lg">
              <div className="relative w-full h-full">
                <Image 
                  src="/logo_white.png" 
                  alt="Black Papers Logo" 
                  fill 
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </motion.div>

          {/* 404 Content */}
          <motion.div 
            className="relative w-full mb-8 sm:mb-10 md:mb-12"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-purple-600/20">
              404
            </div>
            <h1 className="absolute inset-0 flex items-center justify-center text-2xl sm:text-3xl md:text-4xl font-bold text-purple-800">
              Page Not Found
            </h1>
          </motion.div>
          
          {/* Message */}
          <motion.p 
            className="text-base sm:text-lg md:text-xl text-purple-700 mb-6 sm:mb-8 w-full max-w-2xl mx-auto px-4"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </motion.p>
          
          {/* Action Button */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="w-full sm:w-auto"
          >
            <Link
              href="/"
              className="inline-flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 text-base sm:text-lg font-semibold text-white bg-purple-600 hover:bg-purple-700 border border-transparent rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-all duration-200 w-full sm:w-auto"
            >
              Return to Homepage
            </Link>
          </motion.div>

          {/* Additional Links - Responsive Grid */}
          <motion.div 
            className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mt-8 sm:mt-12 w-full max-w-3xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            {['About', 'Services', 'Contact', 'Blog', 'Support', 'Careers'].map((item, index) => (
              <Link 
                key={index}
                href={`/${item.toLowerCase()}`}
                className="text-sm sm:text-base text-purple-700 hover:text-purple-900 hover:underline transition-colors"
              >
                {item}
              </Link>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}