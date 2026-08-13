-- Migration: 0003_seed_wing_meta.sql
-- Seed dynamic metadata for each wing

UPDATE wings SET
  role_summary = 'Specializes in infantry tactics, weapon handling, obstacle courses, hill navigation, and disaster rescue response across the Chittagong region.',
  service_type = 'Infantry & Tactical Land Operations',
  parent_coverage = 'Greater Chittagong & Chittagong Hill Tracts',
  established_info = 'Established on March 31, 1976',
  facebook_url = 'https://facebook.com/CU.BNCC',
  facebook_display = 'facebook.com/CU.BNCC',
  followers_count = '~4,164'
WHERE id = 'army';

UPDATE wings SET
  role_summary = 'Focuses on naval communications, semaphore signaling, seamanship, coastal search & rescue, and boat pulling exercises.',
  service_type = 'Naval Drill, Seamanship & Marine Operations',
  parent_coverage = 'Coastal Chattogram & Bay of Bengal Maritime Domain',
  established_info = 'Affiliated under 52 BNCC Flotilla',
  facebook_url = 'https://www.facebook.com/people/BNCC-Naval-Wing-University-of-Chittagong/100069411961559/',
  facebook_display = 'BNCC Naval Wing CU',
  followers_count = '~1,369'
WHERE id = 'navy';

UPDATE wings SET
  role_summary = 'Trains cadets in aviation principles, aeromodelling, air safety, radar fundamentals, and aerial discipline.',
  service_type = 'Aeronautics, Aeromodelling & Air Defence',
  parent_coverage = 'Chattogram Air Territory & Aviation Cadet Division',
  established_info = 'Affiliated under 57 BNCC Squadron',
  facebook_url = 'https://facebook.com/bnccaircu',
  facebook_display = 'facebook.com/bnccaircu',
  followers_count = 'Active Squadron'
WHERE id = 'air';
