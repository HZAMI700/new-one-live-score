import { Redis } from '@upstash/redis';

export const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || '',
  token: process.env.UPSTASH_REDIS_REST_TOKEN || '',
});

export async function getCachedMatches(): Promise<{ matches: unknown[]; timestamp: number } | null> {
  try {
    const cached = await redis.get<{ matches: unknown[]; timestamp: number }>('matches:all');
    if (cached && cached.timestamp) {
      const age = Date.now() - cached.timestamp;
      if (age < 55 * 1000) {
        return cached;
      }
    }
    return null;
  } catch {
    return null;
  }
}

export async function setCachedMatches(matches: unknown[]): Promise<void> {
  try {
    await redis.set('matches:all', {
      matches,
      timestamp: Date.now(),
    });
    await redis.expire('matches:all', 60);
  } catch {
    console.error('Failed to cache matches');
  }
}

export async function getCachedMatchDetail(id: string): Promise<unknown | null> {
  try {
    const cached = await redis.get<{ data: unknown; timestamp: number }>(`match:${id}`);
    if (cached && cached.timestamp) {
      const age = Date.now() - cached.timestamp;
      if (age < 55 * 1000) {
        return cached.data;
      }
    }
    return null;
  } catch {
    return null;
  }
}

export async function setCachedMatchDetail(id: string, data: unknown): Promise<void> {
  try {
    await redis.set(`match:${id}`, {
      data,
      timestamp: Date.now(),
    });
    await redis.expire(`match:${id}`, 60);
  } catch {
    console.error('Failed to cache match detail');
  }
}