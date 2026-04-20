import type { Match, MatchDetail, SportType } from './types';

const API_KEY = process.env.SPORTSRC_API_KEY;
const API_URL = process.env.SPORTSRC_API_URL || 'https://api.sportsrc.org';

async function fetchWithTimeout(
  url: string,
  options: RequestInit = {},
  timeout = 10000
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);
  
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    return response;
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function fetchLiveMatches(sport?: SportType): Promise<Match[]> {
  if (!API_KEY) {
    console.warn('SPORTSRC_API_KEY not configured');
    return [];
  }
  
  try {
    const endpoint = sport 
      ? `${API_URL}/livescore/${sport}` 
      : `${API_URL}/livescore`;
    
    const response = await fetchWithTimeout(
      endpoint,
      {
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
        },
      },
      10000
    );
    
    if (!response.ok) {
      throw new Error(`API responded with ${response.status}`);
    }
    
    const data = await response.json();
    return data.data || data.matches || [];
  } catch (error) {
    console.error('Failed to fetch live matches:', error);
    return [];
  }
}

export async function fetchMatchById(id: string): Promise<MatchDetail | null> {
  if (!API_KEY) {
    console.warn('SPORTSRC_API_KEY not configured');
    return null;
  }
  
  try {
    const response = await fetchWithTimeout(
      `${API_URL}/match/${id}`,
      {
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
        },
      },
      10000
    );
    
    if (!response.ok) {
      throw new Error(`API responded with ${response.status}`);
    }
    
    const data = await response.json();
    return data.data || data.match || null;
  } catch (error) {
    console.error('Failed to fetch match:', error);
    return null;
  }
}

export async function fetchScheduledMatches(
  date?: string,
  sport?: SportType
): Promise<Match[]> {
  if (!API_KEY) {
    return [];
  }
  
  try {
    const params = new URLSearchParams();
    if (date) params.set('date', date);
    if (sport) params.set('sport', sport);
    
    const endpoint = `${API_URL}/schedule?${params.toString()}`;
    
    const response = await fetchWithTimeout(
      endpoint,
      {
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
        },
      },
      10000
    );
    
    if (!response.ok) {
      throw new Error(`API responded with ${response.status}`);
    }
    
    const data = await response.json();
    return data.data || data.matches || [];
  } catch (error) {
    console.error('Failed to fetch scheduled matches:', error);
    return [];
  }
}

export async function fetchFinishedMatches(
  date?: string,
  sport?: SportType
): Promise<Match[]> {
  if (!API_KEY) {
    return [];
  }
  
  try {
    const params = new URLSearchParams();
    if (date) params.set('date', date);
    if (sport) params.set('sport', sport);
    
    const endpoint = `${API_URL}/results?${params.toString()}`;
    
    const response = await fetchWithTimeout(
      endpoint,
      {
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
        },
      },
      10000
    );
    
    if (!response.ok) {
      throw new Error(`API responded with ${response.status}`);
    }
    
    const data = await response.json();
    return data.data || data.matches || [];
  } catch (error) {
    console.error('Failed to fetch finished matches:', error);
    return [];
  }
}