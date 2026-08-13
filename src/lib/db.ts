import type { Wing, Notice, Event } from '../types';

export const SEEDED_WINGS: Wing[] = [
  {
    id: 'army',
    name: 'Army',
    unit_name: 'Karnaphuli Regiment',
    puo_name: null,
    puo_contact: null,
    badge_url: null,
    description: null,
  },
  {
    id: 'navy',
    name: 'Navy',
    unit_name: '52 BNCC Flotilla, Chattogram',
    puo_name: null,
    puo_contact: null,
    badge_url: null,
    description: null,
  },
  {
    id: 'air',
    name: 'Air',
    unit_name: '57 BNCC Squadron, Chattogram',
    puo_name: null,
    puo_contact: null,
    badge_url: null,
    description: null,
  },
];

/**
 * Fetch a single wing by slug from D1.
 */
export async function getWingBySlug(db?: D1Database, slug?: string): Promise<Wing | null> {
  if (!slug) return null;
  const normalizedSlug = slug.toLowerCase();
  
  if (['army', 'navy', 'air'].indexOf(normalizedSlug) === -1) {
    return null;
  }

  if (!db) {
    // Fallback static seed if db binding is unavailable in preview
    return SEEDED_WINGS.find(w => w.id === normalizedSlug) || null;
  }

  try {
    const { results } = await db
      .prepare('SELECT * FROM wings WHERE id = ?')
      .bind(normalizedSlug)
      .all<Wing>();

    if (results && results.length > 0) {
      return results[0];
    }
  } catch (error) {
    console.error(`Error querying D1 for wing ${slug}:`, error);
  }

  // Fallback to static seed record if D1 table query returns empty
  return SEEDED_WINGS.find(w => w.id === normalizedSlug) || null;
}

/**
 * Fetch all wings from D1.
 */
export async function getAllWings(db?: D1Database): Promise<Wing[]> {
  if (!db) {
    return SEEDED_WINGS;
  }

  try {
    const { results } = await db.prepare('SELECT * FROM wings ORDER BY id ASC').all<Wing>();
    if (results && results.length > 0) {
      return results;
    }
  } catch (error) {
    console.error('Error querying D1 for wings:', error);
  }

  return SEEDED_WINGS;
}

/**
 * Fetch latest notices from D1 across all wings.
 */
export async function getLatestNotices(db?: D1Database, limit: number = 3): Promise<Notice[]> {
  if (!db) {
    return [];
  }

  try {
    const { results } = await db
      .prepare('SELECT * FROM notices ORDER BY pinned DESC, published_at DESC LIMIT ?')
      .bind(limit)
      .all<Notice>();

    return results || [];
  } catch (error) {
    console.error('Error querying D1 for notices:', error);
    return [];
  }
}

/**
 * Fetch notices for a specific wing.
 */
export async function getNoticesByWing(db?: D1Database, wingId?: string): Promise<Notice[]> {
  if (!db || !wingId) {
    return [];
  }

  try {
    const { results } = await db
      .prepare('SELECT * FROM notices WHERE wing_id = ? OR wing_id IS NULL ORDER BY pinned DESC, published_at DESC')
      .bind(wingId)
      .all<Notice>();

    return results || [];
  } catch (error) {
    console.error(`Error querying D1 for notices for wing ${wingId}:`, error);
    return [];
  }
}

/**
 * Fetch events for a specific wing.
 */
export async function getEventsByWing(db?: D1Database, wingId?: string): Promise<Event[]> {
  if (!db || !wingId) {
    return [];
  }

  try {
    const { results } = await db
      .prepare('SELECT * FROM events WHERE wing_id = ? ORDER BY event_date DESC')
      .bind(wingId)
      .all<Event>();

    return results || [];
  } catch (error) {
    console.error(`Error querying D1 for events for wing ${wingId}:`, error);
    return [];
  }
}
