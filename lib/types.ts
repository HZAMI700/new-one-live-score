export type SportType = 'football' | 'basketball' | 'tennis' | 'cricket' | 'volleyball' | 'default';

export interface Team {
  id: string;
  name: string;
  shortName: string;
  logo: string;
}

export interface League {
  id: string;
  name: string;
  country: string;
  flag: string;
  logo: string;
}

export interface MatchStatus {
  code: 'live' | 'scheduled' | 'finished' | 'postponed' | 'canceled';
  minute?: number;
  label?: string;
}

export interface Score {
  home: number;
  away: number;
}

export interface Match {
  id: string;
  sport: SportType;
  league: League;
  homeTeam: Team;
  awayTeam: Team;
  homeScore: Score;
  awayScore: Score;
  status: MatchStatus;
  startTime: string;
  venue?: string;
  events?: MatchEvent[];
}

export interface MatchEvent {
  id: string;
  type: 'goal' | 'yellow_card' | 'red_card' | 'substitution' | 'penalty' | 'own_goal';
  minute: number;
  team: 'home' | 'away';
  player: string;
  assist?: string;
}

export interface Player {
  id: string;
  name: string;
  number: number;
  position: string;
  photo: string;
}

export interface Lineup {
  squad: Player[];
  substitutes: Player[];
}

export interface MatchDetail extends Match {
  lineup?: {
    home: Lineup;
    away: Lineup;
  };
  events: MatchEvent[];
  stats?: MatchStats;
  h2h?: HeadToHead[];
}

export interface MatchStats {
  possession: { home: number; away: number };
  shots: { home: number; away: number };
  shotsOnTarget: { home: number; away: number };
  corners: { home: number; away: number };
  fouls: { home: number; away: number };
  yellowCards: { home: number; away: number };
  redCards: { home: number; away: number };
}

export interface HeadToHead {
  date: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  competition: string;
}

export interface MatchPreview {
  title: string;
  intro: string;
  homeForm: string;
  awayForm: string;
  h2hRecord: string;
  keyPlayers: string;
  prediction: string;
}

export interface CachedMatchData {
  matches: Match[];
  timestamp: number;
}

export type TabType = 'live' | 'scheduled' | 'finished';

export interface SportFilter {
  id: SportType;
  name: string;
  icon: string;
}