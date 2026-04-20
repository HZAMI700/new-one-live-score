'use client';

import { motion } from 'framer-motion';
import type { SportFilter, SportType } from '@/lib/types';

interface SportFilterProps {
  filters: SportFilter[];
  activeSport: SportType | null;
  onSportChange: (sport: SportType | null) => void;
}

const sportColors: Record<SportType, string> = {
  football: '#22c55e',
  basketball: '#f97316',
  tennis: '#eab308',
  cricket: '#06b6d4',
  volleyball: '#ec4899',
  default: '#6366f1',
};

export default function SportFilterPills({ filters, activeSport, onSportChange }: SportFilterProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto py-3 px-4 scrollbar-hide">
      <motion.button
        onClick={() => onSportChange(null)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
          activeSport === null
            ? 'bg-accent-default text-white'
            : 'bg-surfaceLight text-text-secondary hover:bg-surface'
        }`}
      >
        All Sports
      </motion.button>
      
      {filters.map((filter) => {
        const isActive = activeSport === filter.id;
        const color = sportColors[filter.id] || sportColors.default;
        
        return (
          <motion.button
            key={filter.id}
            onClick={() => onSportChange(filter.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all flex items-center gap-2 ${
              isActive
                ? 'text-white'
                : 'bg-surfaceLight text-text-secondary hover:bg-surface'
            }`}
            style={isActive ? { backgroundColor: color } : {}}
          >
            <span>{filter.icon}</span>
            <span>{filter.name}</span>
          </motion.button>
        );
      })}
    </div>
  );
}