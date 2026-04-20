import { NextRequest, NextResponse } from 'next/server';
import { getCachedMatches, setCachedMatches } from '@/lib/redis';
import { fetchLiveMatches, fetchScheduledMatches, fetchFinishedMatches } from '@/lib/api';
import type { Match, SportType, TabType } from '@/lib/types';

export const dynamic = 'force-dynamic';
export const revalidate = 60;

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
    { id: '9', name: 'Bayern Munich', shortName: 'BAY', logo: '' },
    { id: '10', name: 'Juventus FC', shortName: 'JUV', logo: '' },
    { id: '11', name: 'Paris Saint-Germain', shortName: 'PSG', logo: '' },
    { id: '12', name: 'AC Milan', shortName: 'ACM', logo: '' },
  ];
  
  const matches: Match[] = [];
  const baseTime = new Date();
  
  for (let i = 0; i < 15; i++) {
    const sport = sports[i % sports.length];
    const league = leagues[i % leagues.length];
    const homeTeam = teams[i % teams.length];
    const awayTeam = teams[(i + 1) % teams.length];
    
    let matchStatus: Match['status'];
    let startTime: string;
    let homeScore = { home: 0, away: 0 };
    
    if (status === 'live') {
      matchStatus = { code: 'live', minute: Math.floor(Math.random() * 90) + 1 };
      homeScore = {
        home: Math.floor(Math.random() * 3),
        away: Math.floor(Math.random() * 3),
      };
      const matchTime = new Date(baseTime.getTime() - matchStatus.minute * 60000);
      startTime = matchTime.toISOString();
    } else if (status === 'scheduled') {
      const hoursAhead = Math.floor(Math.random() * 48) + 1;
      const scheduledTime = new Date(baseTime.getTime() + hoursAhead * 3600000);
      matchStatus = { code: 'scheduled', label: scheduledTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) };
      startTime = scheduledTime.toISOString();
    } else {
      matchStatus = { code: 'finished' };
      homeScore = {
        home: Math.floor(Math.random() * 4),
        away: Math.floor(Math.random() * 4),
      };
      const finishedTime = new Date(baseTime.getTime() - (24 + i) * 3600000);
      startTime = finishedTime.toISOString();
    }
    
    matches.push({
      id: `${status}-${i}-${sport}`,
      sport,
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

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = (searchParams.get('status') || 'live') as TabType;
  const sport = searchParams.get('sport') as SportType | null;
  
  try {
    const cached = await getCachedMatches();
    if (cached) {
      return NextResponse.json({ matches: cached.matches, source: 'cache' });
    }
    
    let matches: Match[];
    
    try {
      if (status === 'live') {
        matches = await fetchLiveMatches(sport || undefined);
      } else if (status === 'scheduled') {
        matches = await fetchScheduledMatches(undefined, sport || undefined);
      } else {
        matches = await fetchFinishedMatches(undefined, sport || undefined);
      }
    } catch (apiError) {
      console.error('API fetch failed, trying scraper:', apiError);
    }
    
    if (!matches || matches.length === 0) {
      matches = generateMockMatches(status, sport || undefined);
      await setCachedMatches(matches);
      return NextResponse.json({ matches, source: 'fallback' });
    }
    
    await setCachedMatches(matches);
    return NextResponse.json({ matches, source: 'api' });
  } catch (error) {
    console.error('Error in scores route:', error);
    
    const mockMatches = generateMockMatches(status, sport || undefined);
    return NextResponse.json({ matches: mockMatches, source: 'mock' });
  }
}