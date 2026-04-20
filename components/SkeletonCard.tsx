'use client';

import { motion } from 'framer-motion';

export default function SkeletonCard() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-surface rounded-xl p-4 border border-border"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-surfaceLight animate-pulse" />
          <div className="w-24 h-4 rounded bg-surfaceLight animate-pulse" />
        </div>
        <div className="w-12 h-6 rounded-full bg-surfaceLight animate-pulse" />
      </div>

      <div className="flex items-center justify-between">
        <div className="flex flex-col items-center gap-2 flex-1">
          <div className="w-10 h-10 rounded-full bg-surfaceLight animate-pulse" />
          <div className="w-12 h-4 rounded bg-surfaceLight animate-pulse" />
        </div>

        <div className="flex items-center gap-3 px-4">
          <div className="w-8 h-8 rounded bg-surfaceLight animate-pulse" />
          <div className="w-4 h-6 rounded bg-surfaceLight animate-pulse" />
          <div className="w-8 h-8 rounded bg-surfaceLight animate-pulse" />
        </div>

        <div className="flex flex-col items-center gap-2 flex-1">
          <div className="w-10 h-10 rounded-full bg-surfaceLight animate-pulse" />
          <div className="w-12 h-4 rounded bg-surfaceLight animate-pulse" />
        </div>
      </div>
    </motion.div>
  );
}