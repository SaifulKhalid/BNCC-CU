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
    role_summary: 'Specializes in infantry tactics, weapon handling, obstacle courses, hill navigation, and disaster rescue response across the Chittagong region.',
    service_type: 'Infantry & Tactical Land Operations',
    parent_coverage: 'Greater Chittagong & Chittagong Hill Tracts',
    established_info: 'Established on March 31, 1976',
    facebook_url: 'https://facebook.com/CU.BNCC',
    facebook_display: 'facebook.com/CU.BNCC',
    followers_count: '~4,164',
  },
  {
    id: 'navy',
    name: 'Navy',
    unit_name: '52 BNCC Flotilla, Chattogram',
    puo_name: null,
    puo_contact: null,
    badge_url: null,
    description: null,
    role_summary: 'Focuses on naval communications, semaphore signaling, seamanship, coastal search & rescue, and boat pulling exercises.',
    service_type: 'Naval Drill, Seamanship & Marine Operations',
    parent_coverage: 'Coastal Chattogram & Bay of Bengal Maritime Domain',
    established_info: 'Affiliated under 52 BNCC Flotilla',
    facebook_url: 'https://www.facebook.com/people/BNCC-Naval-Wing-University-of-Chittagong/100069411961559/',
    facebook_display: 'BNCC Naval Wing CU',
    followers_count: '~1,369',
  },
  {
    id: 'air',
    name: 'Air',
    unit_name: '57 BNCC Squadron, Chattogram',
    puo_name: null,
    puo_contact: null,
    badge_url: null,
    description: null,
    role_summary: 'Trains cadets in aviation principles, aeromodelling, air safety, radar fundamentals, and aerial discipline.',
    service_type: 'Aeronautics, Aeromodelling & Air Defence',
    parent_coverage: 'Chattogram Air Territory & Aviation Cadet Division',
    established_info: 'Affiliated under 57 BNCC Squadron',
    facebook_url: 'https://facebook.com/bnccaircu',
    facebook_display: 'facebook.com/bnccaircu',
    followers_count: 'Active Squadron',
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
