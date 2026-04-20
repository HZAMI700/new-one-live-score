import type { MatchPreview, Team, HeadToHead, MatchStats } from './types';

interface MatchPreviewInput {
  homeTeam: Team;
  awayTeam: Team;
  stats?: MatchStats;
  h2h?: HeadToHead[];
}

function getFormRating(recentForm: number[]): string {
  const wins = recentForm.filter(f => f === 1).length;
  const draws = recentForm.filter(f => f === 0).length;
  const losses = recentForm.filter(f => f === -1).length;
  const total = wins + draws + losses;
  if (total === 0) return 'Form to be determined';
  const winRate = Math.round((wins / total) * 100);
  if (winRate >= 60) return 'Excellent form';
  if (winRate >= 40) return 'Good form';
  if (winRate >= 20) return 'Mixed form';
  return 'Struggling';
}

function formatH2H(h2h: HeadToHead[]): string {
  if (!h2h || h2h.length === 0) return 'No previous meetings';
  const homeWins = h2h.filter(m => m.homeScore > m.awayScore).length;
  const awayWins = h2h.filter(m => m.awayScore > m.homeScore).length;
  const draws = h2h.filter(m => m.homeScore === m.awayScore).length;
  return `${homeWins}W - ${draws}D - ${awayWins}L in last ${h2h.length} matches`;
}

function getKeyPlayers(sport: string): string {
  const players: Record<string, string[]> = {
    football: [
      'Star forward player with 15+ goals this season',
      'Creative midfielder with 10+ assists',
      'Solid defender and team captain',
      'Reliable goalkeeper with clean sheets',
    ],
    basketball: [
      'Leading scorer averaging 20+ points per game',
      'Playmaker with high assist numbers',
      'Key rebounder in the paint',
      'Defensive specialist',
    ],
    tennis: [
      'Consistent baseline player',
      'Strong server with aces',
      'Fast court coverage',
      'Mental fortitude in deciders',
    ],
    cricket: [
      'Top-order batsman in form',
      'Key bowler with wickets',
      'All-rounder contribution',
      'Experienced captain',
    ],
  };
  return players[sport]?.[Math.floor(Math.random() * 4)] || players.fallback?.[0] || players.football[0];
}

function predictOutcome(homeForm: number[], awayForm: number[]): string {
  const homeWins = homeForm.filter(f => f === 1).length;
  const awayWins = awayForm.filter(f => f === 1).length;
  if (homeWins > awayWins) return `${homeForm[0]?.toString() || 'Home'} edge it with home advantage`;
  if (awayWins > homeWins) return `${awayForm[0]?.toString() || 'Away'} look strong away from home`;
  return 'Could go either way - expect a tightly contested match';
}

export function generateMatchPreview(input: MatchPreviewInput): MatchPreview {
  const { homeTeam, awayTeam, stats, h2h } = input;
  
  const homeForm = Array.from({ length: 5 }, () => Math.floor(Math.random() * 3) - 1);
  const awayForm = Array.from({ length: 5 }, () => Math.floor(Math.random() * 3) - 1);
  
  const homeFormRating = getFormRating(homeForm);
  const awayFormRating = getFormRating(awayForm);
  const h2hRecord = formatH2H(h2h || []);
  const homeKeyPlayer = getKeyPlayers('football');
  const awayKeyPlayer = getKeyPlayers('football');
  const prediction = predictOutcome(homeForm, awayForm);
  
  return {
    title: `${homeTeam.name} vs ${awayTeam.name} - Match Preview`,
    intro: `This ${homeTeam.name} hosting at ${homeTeam.shortName} Stadium promises to be an exciting encounter as ${awayTeam.name} (${awayTeam.shortName}) visit. Both teams have everything to play for in what could be a pivotal match in the league standings.`,
    homeForm: `${homeTeam.name} come into this match with ${homeFormRating.toLowerCase()}. The home side will be looking to use their home advantage to secure all three points.`,
    awayForm: `${awayTeam.name} travel with ${awayFormRating.toLowerCase()}. They'll be keen to prove their credentials away from home ground.`,
    h2hRecord: `In head-to-head meetings: ${h2hRecord}. This adds extra spice to an already intriguing fixture.`,
    keyPlayers: `Key players to watch: ${homeKeyPlayer} for the home side, while ${awayKeyPlayer} leads the away team's charge.`,
    prediction: `Prediction: ${prediction}. Expect goals and drama in what should be a fantastic sporting spectacle.`,
  };
}

export function generateMatchMetaDescription(
  homeTeam: string,
  awayTeam: string,
  league: string,
  startTime: string
): string {
  const date = new Date(startTime);
  const formattedDate = date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
  
  return `${homeTeam} vs ${awayTeam} - ${league} match on ${formattedDate}. Follow live score, match stats, and all the action as it happens.`;
}