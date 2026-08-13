export interface WingOfficialData {
  id: 'army' | 'navy' | 'air';
  name: string;
  parentUnit: string;
  parentCoverage: string;
  facebookUrl: string;
  facebookDisplay: string;
  followersCount: string;
  serviceType: string;
  accentColor: string;
  badgeDotClass: string;
  borderClass: string;
  buttonClass: string;
  bgGlowClass: string;
  establishedInfo: string;
  roleSummary: string;
}

export const CU_WINGS_DATA: Record<'army' | 'navy' | 'air', WingOfficialData> = {
  army: {
    id: 'army',
    name: 'Army Wing',
    parentUnit: 'Karnaphuli Regiment',
    parentCoverage: 'Greater Chittagong & Chittagong Hill Tracts',
    facebookUrl: 'https://facebook.com/CU.BNCC',
    facebookDisplay: 'facebook.com/CU.BNCC',
    followersCount: '~4,164',
    serviceType: 'Infantry & Tactical Land Operations',
    accentColor: 'text-red-400',
    badgeDotClass: 'bg-red-500',
    borderClass: 'border-red-500/30 hover:border-red-500/60',
    buttonClass: 'bg-red-500/20 text-red-300 hover:bg-red-500/30 border-red-500/40',
    bgGlowClass: 'bg-red-500/10',
    establishedInfo: 'Established on March 31, 1976',
    roleSummary: 'Specializes in infantry tactics, weapon handling, obstacle courses, hill navigation, and disaster rescue response across the Chittagong region.'
  },
  navy: {
    id: 'navy',
    name: 'Navy Wing',
    parentUnit: '52 BNCC Flotilla, Chattogram',
    parentCoverage: 'Coastal Chattogram & Bay of Bengal Maritime Domain',
    facebookUrl: 'https://www.facebook.com/people/BNCC-Naval-Wing-University-of-Chittagong/100069411961559/',
    facebookDisplay: 'BNCC Naval Wing CU',
    followersCount: '~1,369',
    serviceType: 'Naval Drill, Seamanship & Marine Operations',
    accentColor: 'text-blue-400',
    badgeDotClass: 'bg-blue-500',
    borderClass: 'border-blue-500/30 hover:border-blue-500/60',
    buttonClass: 'bg-blue-500/20 text-blue-300 hover:bg-blue-500/30 border-blue-500/40',
    bgGlowClass: 'bg-blue-500/10',
    establishedInfo: 'Affiliated under 52 BNCC Flotilla',
    roleSummary: 'Focuses on naval communications, semaphore signaling, seamanship, coastal search & rescue, and boat pulling exercises.'
  },
  air: {
    id: 'air',
    name: 'Air Wing',
    parentUnit: '57 BNCC Squadron, Chattogram',
    parentCoverage: 'Chattogram Air Territory & Aviation Cadet Division',
    facebookUrl: 'https://facebook.com/bnccaircu',
    facebookDisplay: 'facebook.com/bnccaircu',
    followersCount: 'Active Squadron',
    serviceType: 'Aeronautics, Aeromodelling & Air Defence',
    accentColor: 'text-sky-400',
    badgeDotClass: 'bg-sky-400',
    borderClass: 'border-sky-500/30 hover:border-sky-500/60',
    buttonClass: 'bg-sky-500/20 text-sky-300 hover:bg-sky-500/30 border-sky-500/40',
    bgGlowClass: 'bg-sky-500/10',
    establishedInfo: 'Affiliated under 57 BNCC Squadron',
    roleSummary: 'Trains cadets in aviation principles, aeromodelling, air safety, radar fundamentals, and aerial discipline.'
  }
};
