'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import type { MatchDetail, MatchPreview, MatchEvent } from '@/lib/types';
import { generateMatchPreview } from '@/lib/matchPreview';
import { AdSlot } from '@/components';

function generateMockMatchDetail(id: string): MatchDetail {
  const leagues = [
    { id: '1', name: 'Premier League', country: 'England', flag: '🇬🇧', logo: '' },
  ];
  
  const teams = [
    { id: '1', name: 'Manchester United', shortName: 'MUN', logo: '' },
    { id: '2', name: 'Liverpool FC', shortName: 'LIV', logo: '' },
  ];
  
  const baseTime = new Date();
  const minute = Math.floor(Math.random() * 90) + 1;
  const matchTime = new Date(baseTime.getTime() - minute * 60000);
  
  const events: MatchEvent[] = [];
  for (let i = 0; i < Math.floor(Math.random() * 5) + 1; i++) {
    events.push({
      id: `event-${i}`,
      type: i === 0 ? 'goal' : (Math.random() > 0.5 ? 'goal' : 'yellow_card'),
      minute: Math.floor(Math.random() * minute) + 1,
      team: Math.random() > 0.5 ? 'home' : 'away',
      player: `Player ${i + 1}`,
    });
  }
  
  return {
    id,
    sport: 'football',
    league: leagues[0],
    homeTeam: teams[0],
    awayTeam: teams[1],
    homeScore: { home: Math.floor(Math.random() * 3), away: Math.floor(Math.random() * 3) },
    awayScore: { home: Math.floor(Math.random() * 3), away: Math.floor(Math.random() * 3) },
    status: { code: 'live', minute },
    startTime: matchTime.toISOString(),
    events,
    stats: {
      possession: { home: 55, away: 45 },
      shots: { home: 12, away: 8 },
      shotsOnTarget: { home: 5, away: 3 },
      corners: { home: 6, away: 4 },
      fouls: { home: 10, away: 12 },
      yellowCards: { home: 1, away: 2 },
      redCards: { home: 0, away: 0 },
    },
    h2h: [
      { date: '2025-01-15', homeTeam: 'MUN', awayTeam: 'LIV', homeScore: 2, awayScore: 1, competition: 'Premier League' },
      { date: '2024-11-20', homeTeam: 'LIV', awayTeam: 'MUN', homeScore: 1, awayScore: 1, competition: 'Premier League' },
      { date: '2024-08-10', homeTeam: 'MUN', awayTeam: 'LIV', homeScore: 0, awayScore: 3, competition: 'Community Shield' },
    ],
  };
}

interface StatBarProps {
  label: string;
  home: number;
  away: number;
}

function StatBar({ label, home, away }: StatBarProps) {
  const total = home + away;
  const homePercent = total > 0 ? (home / total) * 100 : 50;
  const awayPercent = total > 0 ? (away / total) * 100 : 50;
  
  return (
    <div className="py-3 border-b border-border last:border-0">
      <div className="flex items-center justify-between text-sm mb-2">
        <span className="text-text-primary w-16 text-right">{home}</span>
        <span className="text-text-muted flex-1 text-center">{label}</span>
        <span className="text-text-primary w-16">{away}</span>
      </div>
      <div className="flex h-2 rounded-full overflow-hidden bg-surfaceLight">
        <div 
          className="bg-accent-default" 
          style={{ width: `${homePercent}%` }}
        />
        <div 
          className="bg-surface" 
          style={{ width: `${100 - homePercent - awayPercent}%` }}
        />
        <div 
          className="bg-accent-basketball" 
          style={{ width: `${awayPercent}%` }}
        />
      </div>
    </div>
  );
}

function EventItem({ event }: { event: MatchEvent }) {
  const getEventIcon = (type: string) => {
    switch (type) {
      case 'goal': return '⚽';
      case 'yellow_card': return '🟨';
      case 'red_card': return '🟥';
      case 'penalty': return '⚽';
      case 'substitution': return '🔄';
      default: return '•';
    }
  };
  
  return (
    <div className="flex items-center gap-3 py-3 border-b border-border last:border-0">
      <span className="text-text-muted w-8">{event.minute}'</span>
      <span className="text-lg">{getEventIcon(event.type)}</span>
      <div className="flex-1">
        <span className="text-text-primary">{event.player}</span>
        {event.assist && (
          <span className="text-text-muted text-sm ml-2">assist: {event.assist}</span>
        )}
      </div>
    </div>
  );
}

export default function MatchDetailClient({ matchId }: { matchId: string }) {
  const [match, setMatch] = useState<MatchDetail | null>(null);
  const [preview, setPreview] = useState<MatchPreview | null>(null);
  const [loading, setLoading] = useState(true);
  const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
  
  useEffect(() => {
    async function fetchMatch() {
      setLoading(true);
      try {
        const response = await fetch(`/api/scores?match=${matchId}`);
        const data = await response.json();
        
        if (data.match) {
          setMatch(data.match);
        } else {
          const mockMatch = generateMockMatchDetail(matchId);
          setMatch(mockMatch);
          setPreview(generateMatchPreview({
            homeTeam: mockMatch.homeTeam,
            awayTeam: mockMatch.awayTeam,
            stats: mockMatch.stats,
            h2h: mockMatch.h2h,
          }));
        }
      } catch {
        const mockMatch = generateMockMatchDetail(matchId);
        setMatch(mockMatch);
        setPreview(generateMatchPreview({
          homeTeam: mockMatch.homeTeam,
          awayTeam: mockMatch.awayTeam,
          stats: mockMatch.stats,
          h2h: mockMatch.h2h,
        }));
      } finally {
        setLoading(false);
      }
    }
    
    fetchMatch();
  }, [matchId]);
  
  if (loading || !match) {
    return (
      <div className="p-4 space-y-4">
        <div className="h-8 w-48 rounded bg-surfaceLight animate-pulse" />
        <div className="h-32 rounded bg-surfaceLight animate-pulse" />
        <div className="h-64 rounded bg-surfaceLight animate-pulse" />
      </div>
    );
  }
  
  const accentColor = sportColors[match.sport] || sportColors.default;
  
  return (
    <div className="min-h-screen pb-20">
      <header className="sticky top-0 bg-surface/95 backdrop-blur-sm border-b border-border z-40">
        <div className="p-4">
          <Link href="/" className="text-text-muted text-sm hover:text-text-primary">
            ← Back to scores
          </Link>
        </div>
      </header>
      
      <div className="p-4">
        <div className="bg-surface rounded-xl p-4 border border-border mb-4">
          <div className="text-center mb-4">
            <span className="text-text-muted text-sm">
              {match.league.flag} {match.league.name}
            </span>
          </div>
          
          <div className="flex items-center justify-between mb-4">
            <div className="flex flex-col items-center gap-2 flex-1">
              <div className="w-16 h-16 rounded-full bg-surfaceLight flex items-center justify-center">
                <span className="text-2xl font-bold text-text-secondary">
                  {match.homeTeam.shortName.substring(0, 3)}
                </span>
              </div>
              <span className="text-text-primary font-medium">{match.homeTeam.name}</span>
            </div>
            
            <div className="flex flex-col items-center gap-2 px-4">
              <motion.span
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="text-4xl font-bold text-text-primary"
              >
                {match.homeScore.home} - {match.homeScore.away}
              </motion.span>
              {match.status.code === 'live' && match.status.minute && (
                <motion.span
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-live text-sm font-medium"
                >
                  {match.status.minute}'
                </motion.span>
              )}
            </div>
            
            <div className="flex flex-col items-center gap-2 flex-1">
              <div className="w-16 h-16 rounded-full bg-surfaceLight flex items-center justify-center">
                <span className="text-2xl font-bold text-text-secondary">
                  {match.awayTeam.shortName.substring(0, 3)}
                </span>
              </div>
              <span className="text-text-primary font-medium">{match.awayTeam.name}</span>
            </div>
          </div>
        </div>
        
        {adsenseClient && (
          <div className="mb-4">
            <AdSlot slotId="match-detail-top" adClient={adsenseClient} />
          </div>
        )}
        
        <div className="bg-surface rounded-xl border border-border overflow-hidden mb-4">
          <div className="p-4 border-b border-border">
            <h2 className="text-lg font-semibold text-text-primary">Match Preview</h2>
          </div>
          <div className="p-4">
            {preview ? (
              <div className="space-y-4 text-text-secondary text-sm">
                <p>{preview.intro}</p>
                <div>
                  <h3 className="text-text-primary font-medium mb-1">Form</h3>
                  <p>{preview.homeForm}</p>
                  <p>{preview.awayForm}</p>
                </div>
                <div>
                  <h3 className="text-text-primary font-medium mb-1">Head-to-Head</h3>
                  <p>{preview.h2hRecord}</p>
                </div>
                <div>
                  <h3 className="text-text-primary font-medium mb-1">Key Players</h3>
                  <p>{preview.keyPlayers}</p>
                </div>
                <div>
                  <h3 className="text-text-primary font-medium mb-1">Prediction</h3>
                  <p>{preview.prediction}</p>
                </div>
              </div>
            ) : (
              <p className="text-text-muted text-sm">
                Match preview will be available closer to kickoff.
              </p>
            )}
          </div>
        </div>
        
        {match.events && match.events.length > 0 && (
          <div className="bg-surface rounded-xl border border-border overflow-hidden mb-4">
            <div className="p-4 border-b border-border">
              <h2 className="text-lg font-semibold text-text-primary">Match Events</h2>
            </div>
            <div className="p-4">
              {match.events.map(event => (
                <EventItem key={event.id} event={event} />
              ))}
            </div>
          </div>
        )}
        
        {match.stats && (
          <div className="bg-surface rounded-xl border border-border overflow-hidden mb-4">
            <div className="p-4 border-b border-border">
              <h2 className="text-lg font-semibold text-text-primary">Statistics</h2>
            </div>
            <div className="p-4">
              <StatBar label="Possession" home={match.stats.possession.home} away={match.stats.possession.away} />
              <StatBar label="Shots" home={match.stats.shots.home} away={match.stats.shots.away} />
              <StatBar label="On Target" home={match.stats.shotsOnTarget.home} away={match.stats.shotsOnTarget.away} />
              <StatBar label="Corners" home={match.stats.corners.home} away={match.stats.corners.away} />
              <StatBar label="Fouls" home={match.stats.fouls.home} away={match.stats.fouls.away} />
              <StatBar label="Yellow Cards" home={match.stats.yellowCards.home} away={match.stats.yellowCards.away} />
              <StatBar label="Red Cards" home={match.stats.redCards.home} away={match.stats.redCards.away} />
            </div>
          </div>
        )}
        
        {match.h2h && match.h2h.length > 0 && (
          <div className="bg-surface rounded-xl border border-border overflow-hidden mb-4">
            <div className="p-4 border-b border-border">
              <h2 className="text-lg font-semibold text-text-primary">Head-to-Head</h2>
            </div>
            <div className="p-4 space-y-3">
              {match.h2h.map((h2h, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <span className="text-text-muted text-sm">{h2h.date}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-text-primary font-medium">{h2h.homeTeam}</span>
                    <span className="text-text-secondary">{h2h.homeScore} - {h2h.awayScore}</span>
                    <span className="text-text-primary font-medium">{h2h.awayTeam}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}