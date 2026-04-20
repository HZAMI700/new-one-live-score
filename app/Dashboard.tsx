'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MatchCard, SkeletonCard, SportFilterPills, AdSlot } from '@/components';
import type { Match, SportType, SportFilter, TabType } from '@/lib/types';

const defaultFilters: SportFilter[] = [
  { id: 'football', name: 'Football', icon: '⚽' },
  { id: 'basketball', name: 'Basketball', icon: '🏀' },
  { id: 'tennis', name: 'Tennis', icon: '🎾' },
  { id: 'cricket', name: 'Cricket', icon: '🏏' },
];

function generateMockMatches(status: TabType, sport?: SportType): Match[] {
  const sports: SportType[] = sport ? [sport] : ['football', 'basketball', 'tennis', 'cricket'];
  const leagues = [
    { id: '1', name: 'Premier League', country: 'England', flag: '🇬🇧', logo: '' },
    { id: '2', name: 'La Liga', country: 'Spain', flag: '🇪🇸', logo: '' },
    { id: '3', name: 'Serie A', country: 'Italy', flag: '🇮🇹', logo: '' },
    { id: '4', name: 'Bundesliga', country: 'Germany', flag: '🇩🇪', logo: '' },
    { id: '5', name: 'Ligue 1', country: 'France', flag: '🇫🇷', logo: '' },
    { id: '6', name: 'NBA', country: 'USA', flag: '🇺🇸', logo: '' },
  ];
  
  const teams = [
    { id: '1', name: 'Manchester United', shortName: 'MUN', logo: '' },
    { id: '2', name: 'Liverpool FC', shortName: 'LIV', logo: '' },
    { id: '3', name: 'Chelsea FC', shortName: 'CHE', logo: '' },
    { id: '4', name: 'Arsenal FC', shortName: 'ARS', logo: '' },
    { id: '5', name: 'Manchester City', shortName: 'MCI', logo: '' },
    { id: '6', name: 'Tottenham Hotspur', shortName: 'TOT', logo: '' },
    { id: '7', name: 'Real Madrid', shortName: 'RMA', logo: '' },
    { id: '8', name: 'Barcelona FC', shortName: 'BAR', logo: '' },
    { id: '9', name: 'Bayern Munich', shortName: 'BAY', slot: '' },
    { id: '10', name: 'Juventus FC', shortName: 'JUV', logo: '' },
    { id: '11', name: 'Paris Saint-Germain', shortName: 'PSG', logo: '' },
    { id: '12', name: 'AC Milan', shortName: 'ACM', logo: '' },
  ];
  
  const matches: Match[] = [];
  const baseTime = new Date();
  
  for (let i = 0; i < 15; i++) {
    const currentSport = sports[i % sports.length];
    const league = leagues[i % leagues.length];
    const homeTeam = teams[i % teams.length];
    const awayTeam = teams[(i + 1) % teams.length];
    
    let matchStatus: Match['status'];
    let startTime: string;
    let homeScore = { home: 0, away: 0 };
    
    if (status === 'live') {
      matchStatus = { code: 'live', minute: Math.floor(Math.random() * 90) + 1 };
      homeScore = {
        home: Math.floor(Math.random() * 4),
        away: Math.floor(Math.random() * 4),
      };
      const matchTime = new Date(baseTime.getTime() - matchStatus.minute * 60000);
      startTime = matchTime.toISOString();
    } else if (status === 'scheduled') {
      const hoursAhead = Math.floor(Math.random() * 48) + 1;
      const scheduledTime = new Date(baseTime.getTime() + hoursAhead * 3600000);
      matchStatus = { 
        code: 'scheduled', 
        label: scheduledTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) 
      };
      startTime = scheduledTime.toISOString();
    } else {
      matchStatus = { code: 'finished' };
      homeScore = {
        home: Math.floor(Math.random() * 5),
        away: Math.floor(Math.random() * 5),
      };
      const finishedTime = new Date(baseTime.getTime() - (24 + i) * 3600000);
      startTime = finishedTime.toISOString();
    }
    
    matches.push({
      id: `${status}-${i}-${currentSport}`,
      sport: currentSport,
      league: {
        id: league.id,
        name: league.name,
        country: league.country,
        flag: league.flag,
        logo: league.logo,
      },
      homeTeam: {
        id: homeTeam.id,
        name: homeTeam.name,
        shortName: homeTeam.shortName,
        logo: homeTeam.logo,
      },
      awayTeam: {
        id: awayTeam.id,
        name: awayTeam.name,
        shortName: awayTeam.shortName,
        logo: awayTeam.logo,
      },
      homeScore,
      awayScore: { home: homeScore.away, away: homeScore.home },
      status: matchStatus,
      startTime,
    });
  }
  
  return matches;
}

function SkeletonGrid() {
  return (
    <div className="space-y-3">
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
    </div>
  );
}

export default function Dashboard() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeSport, setActiveSport] = useState<SportType | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>('live');
  const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  useEffect(() => {
    async function fetchMatches() {
      setLoading(true);
      try {
        const params = new URLSearchParams({
          status: activeTab,
          ...(activeSport && { sport: activeSport }),
        });
        
        const response = await fetch(`/api/scores?${params.toString()}`);
        const data = await response.json();
        
        if (data.matches && data.matches.length > 0) {
          setMatches(data.matches);
        } else {
          setMatches(generateMockMatches(activeTab, activeSport || undefined));
        }
      } catch {
        setMatches(generateMockMatches(activeTab, activeSport || undefined));
      } finally {
        setLoading(false);
      }
    }

    fetchMatches();
    const interval = setInterval(fetchMatches, 60000);
    return () => clearInterval(interval);
  }, [activeTab, activeSport]);

  const filteredMatches = activeSport 
    ? matches.filter(m => m.sport === activeSport)
    : matches;

  const getTitle = () => {
    switch (activeTab) {
      case 'live': return 'Live Scores';
      case 'scheduled': return 'Scheduled Matches';
      case 'finished': return 'Match Results';
      default: return 'Live Scores';
    }
  };

  const liveCount = activeTab === 'live' ? filteredMatches.filter(m => m.status.code === 'live').length : 0;

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 bg-surface/95 backdrop-blur-sm border-b border-border z-40">
        <div className="p-4">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-2xl font-bold text-text-primary">{getTitle()}</h1>
            {activeTab === 'live' && liveCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="bg-live/20 text-live text-sm font-medium px-3 py-1 rounded-full"
              >
                {liveCount} Live
              </motion.span>
            )}
          </div>
          
          <div className="flex gap-2">
            {(['live', 'scheduled', 'finished'] as TabType[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab
                    ? 'bg-accent-default text-white'
                    : 'bg-surfaceLight text-text-secondary hover:text-text-primary'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
        
        <SportFilterPills
          filters={defaultFilters}
          activeSport={activeSport}
          onSportChange={setActiveSport}
        />
      </header>

      {adsenseClient && (
        <div className="px-4 py-2">
          <div className="min-h-[90px] bg-surfaceLight rounded-lg flex items-center justify-center">
            <span className="text-text-muted text-xs">Advertisement</span>
          </div>
        </div>
      )}

      <div className="p-4 space-y-3">
        {loading ? (
          <SkeletonGrid />
        ) : filteredMatches.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-text-muted">No matches found</p>
          </div>
        ) : (
          filteredMatches.map((match, index) => (
            <div key={match.id}>
              <MatchCard match={match} />
              {adsenseClient && (index + 1) % 5 === 0 && index !== filteredMatches.length - 1 && (
                <div className="py-2">
                  <AdSlot
                    slotId={`match-${index}`}
                    adClient={adsenseClient}
                  />
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}