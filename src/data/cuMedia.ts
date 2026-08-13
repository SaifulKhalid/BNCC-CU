export interface CuPhoto {
  id: string;
  title: string;
  subtitle: string;
  category: 'shuttle' | 'campus' | 'ceremonial' | 'cadet';
  categoryLabel: string;
  imageSrc: string;
  location: string;
  description: string;
  sourceCredit: string;
  sourceUrl?: string;
  wingTag?: 'tri-wing' | 'army' | 'navy' | 'air';
}

export const CU_PHOTOS: CuPhoto[] = [
  {
    id: 'cu-shuttle-train-1',
    title: 'The Iconic CU Shuttle Train',
    subtitle: 'Heartbeat of Chittagong University Cadets',
    category: 'shuttle',
    categoryLabel: 'Shuttle Life',
    imageSrc: '/images/cu/chittagong_university_shuttle_train_01.jpg',
    location: 'Chittagong University Railway Station',
    description: 'The world-famous Chittagong University shuttle train carrying cadets and students from Chattogram city to the green campus daily for morning drills and academic sessions.',
    sourceCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
    wingTag: 'tri-wing'
  },
  {
    id: 'cu-shaheed-minar-1',
    title: 'Central Shaheed Minar of CU',
    subtitle: 'Ceremonial Venue & Guard of Honour Ground',
    category: 'ceremonial',
    categoryLabel: 'Ceremonial & Drill',
    imageSrc: '/images/cu/shaheed_minar_of_chittagong_university.jpg',
    location: 'Shaheed Minar Premises, CU',
    description: 'The iconic Shaheed Minar of Chittagong University, where BNCC CU Contingent delivers ceremonial Guard of Honour on national days including 21st February, 26th March, and 16th December.',
    sourceCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
    wingTag: 'tri-wing'
  },
  {
    id: 'cu-railway-station',
    title: 'CU Railway Station in Lush Green Hills',
    subtitle: 'Morning Cadet Arrival Platform',
    category: 'shuttle',
    categoryLabel: 'Shuttle Life',
    imageSrc: '/images/cu/chittagong_university_railway_station_03.jpg',
    location: 'CU Station Platform, Hathazari',
    description: 'The scenic station platform nestled directly in the rolling green hills of Chittagong University where cadets disembark every morning for contingent parade assembly.',
    sourceCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
    wingTag: 'tri-wing'
  },
  {
    id: 'cu-campus-road',
    title: 'Winding Campus Road & Green Hills',
    subtitle: 'Scenic Route for Endurance Marches',
    category: 'campus',
    categoryLabel: 'Campus & Hills',
    imageSrc: '/images/cu/chittagong_university_road_01.jpg',
    location: 'Main University Boulevard & Katapahar',
    description: 'The pristine 1,754-acre hilly terrain of CU campus providing unmatched natural routes for BNCC endurance route marches, obstacle training, and physical fitness conditioning.',
    sourceCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
    wingTag: 'army'
  },
  {
    id: 'cu-shaheed-minar-2',
    title: 'Shaheed Minar Monumental View',
    subtitle: 'Symbol of Patriotic Dedication',
    category: 'ceremonial',
    categoryLabel: 'Ceremonial & Drill',
    imageSrc: '/images/cu/central_shaheed_minar_university_of_chittagong_12.jpg',
    location: 'Central Shaheed Minar Ground',
    description: 'A close perspective of the CU Martyrs Monument, symbolizing the patriotic dedication and supreme sacrifice honored by BNCC CU cadets.',
    sourceCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
    wingTag: 'tri-wing'
  },
  {
    id: 'cu-museum',
    title: 'Chittagong University Museum & Cultural Hub',
    subtitle: 'Civic Support & Campus Pride',
    category: 'campus',
    categoryLabel: 'Campus & Hills',
    imageSrc: '/images/cu/chittagong_university_museum_01.jpg',
    location: 'CU Museum Campus Area',
    description: 'One of the cultural crown jewels of the university where BNCC cadets assist in civic order, guide visitors during special university festivals, and participate in social drives.',
    sourceCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
    wingTag: 'tri-wing'
  },
  {
    id: 'cu-shuttle-train-heritage',
    title: 'CU Shuttle Train in Transit',
    subtitle: 'Connecting City to Campus Since 1980',
    category: 'shuttle',
    categoryLabel: 'Shuttle Life',
    imageSrc: '/images/cu/br_2718_chittagong_university_shuttle_01.jpg',
    location: 'Chattogram-CU Railway Line',
    description: 'Train BR 2718 pulling university carriages through the green Hathazari landscape, bridging university students and cadets between city and campus since 1980.',
    sourceCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
    wingTag: 'tri-wing'
  },
  {
    id: 'cu-cadet-culture',
    title: 'Cadet Camaraderie & Campus Pride',
    subtitle: 'Discipline and Fellowship on Campus',
    category: 'cadet',
    categoryLabel: 'Cadet Life',
    imageSrc: '/images/cu/sayed_al_mahmud_at_chittagong_university.jpg',
    location: 'University of Chittagong Campus',
    description: 'University students upholding the motto "Knowledge & Discipline" and "The Volunteers" across their university journey.',
    sourceCredit: 'Wikimedia Commons (CC BY-SA 4.0)',
    wingTag: 'tri-wing'
  }
];

export const CU_FACTS = [
  {
    title: 'Founded in 1976',
    subtitle: 'Infantry Platoon Foundation',
    desc: 'The BNCC infantry platoon was officially established at the University of Chittagong on March 31, 1976.'
  },
  {
    title: 'Shuttle Train Cadet Routine',
    subtitle: 'Daily Morning Drill Commute',
    desc: 'Cadets commuting from the city catch the morning 7:30 AM shuttle train to reach the Central Playground for PT & drill before classes.'
  },
  {
    title: '1,754-Acre Tactical Campus',
    subtitle: 'Unique Hilly Training Terrain',
    desc: 'The sprawling hills, dense forests, and Katapahar of CU provide Bangladesh’s most unique university training terrain for tactical navigation and endurance.'
  },
  {
    title: 'Ceremonial Guard of Honour',
    subtitle: 'Honouring National Dignitaries',
    desc: 'BNCC CU cadets regularly present the Guard of Honour to the Chancellor, Vice-Chancellor, and national dignitaries during CU convocations and Senate sessions.'
  },
  {
    title: 'Tri-Service Unified Presence',
    subtitle: 'Army, Navy & Air Wings United',
    desc: 'CU hosts all three armed wings: Army (Karnaphuli Regiment), Navy (52 Flotilla), and Air (57 Squadron), standing united under the tri-color BNCC banner.'
  }
];
