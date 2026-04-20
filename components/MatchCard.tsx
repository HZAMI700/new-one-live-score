'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import type { Match, SportType } from '@/lib/types';

interface MatchCardProps {
  match: Match;
}

const sportColors: Record<SportType, string> = {
  football: '#22c55e',
  basketball: '#f97316',
  tennis: '#eab308',
  cricket: '#06b6d4',
  volleyball: '#ec4899',
  default: '#6366f1',
};

function TeamLogo({ logo, name, size = 40 }: { logo: string; name: string; size?: number }) {
  if (!logo) {
    return (
      <div
        className="rounded-full bg-surfaceLight flex items-center justify-center text-text-secondary font-bold text-sm"
        style={{ width: size, height: size }}
      >
        {name.substring(0, 3).toUpperCase()}
      </div>
    );
  }

  return (
    <Image
      src={logo}
      alt={name}
      width={size}
      height={size}
      className="rounded-full object-contain"
    />
  );
}

function formatTime(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

function getStatusLabel(status: Match['status']): string {
  if (status.code === 'live' && status.minute) {
    return `${status.minute}'`;
  }
  if (status.code === 'scheduled' && status.label) {
    return status.label;
  }
  if (status.code === 'finished') {
    return 'FT';
  }
  return status.code;
}

export default function MatchCard({ match }: MatchCardProps) {
  const accentColor = sportColors[match.sport] || sportColors.default;
  const isLive = match.status.code === 'live';

  return (
    <Link href={`/match/${match.id}`}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.01 }}
        transition={{ duration: 0.2 }}
        className="bg-surface rounded-xl p-4 border border-border hover:border-opacity-50 transition-colors cursor-pointer"
        style={{ borderColor: 'rgba(42, 53, 72, 0.5)' }}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-lg">{match.league.flag}</span>
            <span className="text-sm text-text-secondary truncate max-w-[150px]">
              {match.league.name}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {isLive && (
              <motion.span
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2 h-2 rounded-full bg-live"
              />
            )}
            <span
              className="text-xs font-medium px-2 py-1 rounded-full"
              style={{
                backgroundColor: `${accentColor}20`,
                color: accentColor,
              }}
            >
              {getStatusLabel(match.status)}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex flex-col items-center gap-2 flex-1">
            <TeamLogo logo={match.homeTeam.logo} name={match.homeTeam.name} />
            <span className="text-sm text-text-primary text-center truncate max-w-[80px]">
              {match.homeTeam.shortName}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${match.homeScore.home}-${match.homeScore.away}`}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="flex items-center gap-3 px-4"
            >
              <motion.span
                className="text-3xl font-bold text-text-primary tabular-nums"
                style={{ color: '#f0f4f8' }}
              >
                {match.homeScore.home}
              </motion.span>
              <span className="text-lg text-text-muted">-</span>
              <motion.span
                className="text-3xl font-bold text-text-primary tabular-nums"
                style={{ color: '#f0f4f8' }}
              >
                {match.homeScore.away}
              </motion.span>
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-col items-center gap-2 flex-1">
            <TeamLogo logo={match.awayTeam.logo} name={match.awayTeam.name} />
            <span className="text-sm text-text-primary text-center truncate max-w-[80px]">
              {match.awayTeam.shortName}
            </span>
          </div>
        </div>

        {!isLive && match.status.code === 'scheduled' && (
          <div className="mt-3 text-center">
            <span className="text-xs text-text-muted">
              {formatTime(match.startTime)}
            </span>
          </div>
        )}
      </motion.div>
    </Link>
  );
}