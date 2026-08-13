export interface CuPhoto {
  id: string;
  title: string;
  subtitle: string;
  category: 'army' | 'navy' | 'air' | 'combined' | 'ceremonial';
  categoryLabel: string;
  imageSrc: string;
  location: string;
  description: string;
  sourceCredit: string;
  sourceUrl?: string;
  wingTag?: 'tri-wing' | 'army' | 'navy' | 'air' | 'combined';
  featured?: boolean;
}

export const CU_PHOTOS: CuPhoto[] = [
  // ==================== ARMY WING (Karnaphuli Regiment) ====================
  {
    id: 'army-platoon-assembly',
    title: 'Karnaphuli Regiment Platoon Assembly',
    subtitle: 'CU Army Wing Cadets in Full Formation',
    category: 'army',
    categoryLabel: 'Army Wing',
    imageSrc: '/images/ARMY/767674492_1591147979716852_3938133851416900865_n.jpg',
    location: 'CU Central Playground',
    description: '[TODO: verify before publishing] Army Wing cadets of the University of Chittagong lined up for morning parade inspection and tactical drill briefing under the Karnaphuli Regiment.',
    sourceCredit: 'BNCC CU Army Wing Archive',
    wingTag: 'army',
    featured: true
  },
  {
    id: 'army-tactical-drill',
    title: 'Close-Order Tactical Drill',
    subtitle: 'Discipline, Precision & Foot Drill',
    category: 'army',
    categoryLabel: 'Army Wing',
    imageSrc: '/images/ARMY/766748139_1591147383050245_7024844981139690277_n.jpg',
    location: 'Central Field, University of Chittagong',
    description: '[TODO: verify before publishing] Cadets practicing precision foot drills and synchronized marching commands to build unyielding camaraderie and discipline.',
    sourceCredit: 'BNCC CU Army Wing Archive',
    wingTag: 'army'
  },
  {
    id: 'army-guard-of-honour',
    title: 'Ceremonial Guard of Honour Formation',
    subtitle: 'Honouring National Days & Dignitaries',
    category: 'ceremonial',
    categoryLabel: 'Ceremonial & Drill',
    imageSrc: '/images/ARMY/765059674_1591147559716894_404488555961587123_n.jpg',
    location: 'CU Contingent Ceremonial Ground',
    description: '[TODO: verify before publishing] Ceremonial Guard of Honour rehearsal delivered during CU convocations, Independence Day, and official vice-chancellor reviews.',
    sourceCredit: 'BNCC CU Army Wing Archive',
    wingTag: 'army',
    featured: true
  },
  {
    id: 'army-hill-endurance',
    title: 'Hill Route March & Tactical Endurance',
    subtitle: 'Tactical Conditioning in Hathazari Terrain',
    category: 'army',
    categoryLabel: 'Army Wing',
    imageSrc: '/images/ARMY/769703186_1593597202805263_7868192054640768701_n.jpg',
    location: 'Hathazari Tactical March Route',
    description: '[TODO: verify before publishing] Field navigation, obstacle courses, and hill marches designed for tactical resilience and physical fitness conditioning.',
    sourceCredit: 'BNCC CU Army Wing Archive',
    wingTag: 'army'
  },
  {
    id: 'army-morning-parade',
    title: 'Morning Drill Review & Assembly',
    subtitle: 'Karnaphuli Regiment Field Assembly',
    category: 'army',
    categoryLabel: 'Army Wing',
    imageSrc: '/images/ARMY/598964242_1362199942611658_3437024808575370092_n.jpg',
    location: 'CU Central Playground',
    description: '[TODO: verify before publishing] Cadets assembling on the parade ground to participate in physical conditioning, squad drill, and command training.',
    sourceCredit: 'BNCC CU Army Wing Archive',
    wingTag: 'army'
  },
  {
    id: 'army-leadership-conditioning',
    title: 'Cadet Leadership Conditioning',
    subtitle: 'Section Commander Field Instructions',
    category: 'army',
    categoryLabel: 'Army Wing',
    imageSrc: '/images/ARMY/616807252_1393709009460751_1960196206950277879_n.jpg',
    location: 'Karnaphuli Regiment Field Area',
    description: '[TODO: verify before publishing] Senior platoon cadets guiding recruits through military traditions, map reading fundamentals, and tactical team cohesion.',
    sourceCredit: 'BNCC CU Army Wing Archive',
    wingTag: 'army'
  },
  {
    id: 'army-cadet-discipline',
    title: 'Precision Drill & Unit Coordination',
    subtitle: 'Steadfast Moral Character',
    category: 'army',
    categoryLabel: 'Army Wing',
    imageSrc: '/images/ARMY/600237000_1362200342611618_6301304701074802984_n.jpg',
    location: 'CU Parade Ground',
    description: '[TODO: verify before publishing] Army Wing platoons exhibiting sharp turnout and synchronized parade movements reflecting the BNCC core motto "Knowledge & Discipline".',
    sourceCredit: 'BNCC CU Army Wing Archive',
    wingTag: 'army'
  },
  {
    id: 'army-infantry-drill',
    title: 'Platoon Infantry Formations',
    subtitle: 'Field Craft & Command Execution',
    category: 'army',
    categoryLabel: 'Army Wing',
    imageSrc: '/images/ARMY/641386295_1424060019758983_6951151048835738298_n.jpg',
    location: 'CU Central Field',
    description: '[TODO: verify before publishing] Cadet platoon executing precision drill maneuvers during annual contingent preparations.',
    sourceCredit: 'BNCC CU Army Wing Archive',
    wingTag: 'army'
  },
  {
    id: 'army-flag-salute',
    title: 'Contingent Flag Salute & Drill',
    subtitle: 'Honour, Loyalty & National Duty',
    category: 'army',
    categoryLabel: 'Army Wing',
    imageSrc: '/images/ARMY/640621913_1424059519759033_8548915899515977886_n.jpg',
    location: 'CU Parade Arena',
    description: '[TODO: verify before publishing] Army cadets standing in salute during ceremonial corps inspection and national flag presentation.',
    sourceCredit: 'BNCC CU Army Wing Archive',
    wingTag: 'army'
  },

  // ==================== NAVAL WING (52 BNCC Flotilla) ====================
  {
    id: 'naval-flotilla-contingent',
    title: '52 BNCC Flotilla Naval Contingent',
    subtitle: 'CU Navy Wing Cadets in Pristine White Uniform',
    category: 'navy',
    categoryLabel: 'Naval Wing',
    imageSrc: '/images/NAVAL/540761115_1271832504953789_9207567583756287727_n.jpg',
    location: 'CU Contingent Grounds',
    description: '[TODO: verify before publishing] Cadets of the BNCC Naval Wing University of Chittagong assembled in crisp naval uniforms under 52 BNCC Flotilla Chattogram.',
    sourceCredit: 'BNCC CU Naval Wing Archive',
    wingTag: 'navy',
    featured: true
  },
  {
    id: 'naval-drill-march-past',
    title: 'Naval Drill & March Past',
    subtitle: 'Maritime Cadets Precision Movements',
    category: 'navy',
    categoryLabel: 'Naval Wing',
    imageSrc: '/images/NAVAL/499958914_1187501030053604_1492070854264449750_n.jpg',
    location: 'CU Central Playground',
    description: '[TODO: verify before publishing] CU Naval Wing cadets marching in unison, executing naval drill commands and showcasing naval ceremonial excellence.',
    sourceCredit: 'BNCC CU Naval Wing Archive',
    wingTag: 'navy'
  },
  {
    id: 'naval-ceremonial-salute',
    title: 'Ceremonial Naval Salute & Review',
    subtitle: '52 Flotilla Honour Presentation',
    category: 'ceremonial',
    categoryLabel: 'Ceremonial & Drill',
    imageSrc: '/images/NAVAL/500034941_1187501066720267_5180083269497031672_n.jpg',
    location: 'CU Ceremonial Arena',
    description: '[TODO: verify before publishing] Naval cadets standing in formal salute during dignitary inspection and ceremonial national day celebrations.',
    sourceCredit: 'BNCC CU Naval Wing Archive',
    wingTag: 'navy'
  },
  {
    id: 'naval-seamanship-discipline',
    title: 'Seamanship & Maritime Discipline',
    subtitle: 'Coastal Search & Rescue Training',
    category: 'navy',
    categoryLabel: 'Naval Wing',
    imageSrc: '/images/NAVAL/518390506_1233624675441239_2163754421908215878_n.jpg',
    location: 'Chattogram Coastal Domain',
    description: '[TODO: verify before publishing] Naval Wing cadets learning semaphore signaling, boat handling basics, knot tying, and emergency maritime relief protocols.',
    sourceCredit: 'BNCC CU Naval Wing Archive',
    wingTag: 'navy'
  },
  {
    id: 'naval-contingent-assembly',
    title: 'Flotilla Assembly on Campus',
    subtitle: 'University Protocol & Social Drives',
    category: 'navy',
    categoryLabel: 'Naval Wing',
    imageSrc: '/images/NAVAL/495092735_1187502873386753_5734465002811961341_n.jpg',
    location: 'CU Contingent Assembly',
    description: '[TODO: verify before publishing] Naval wing contingent taking leadership roles in maintaining campus protocol, civic safety, and university convocations.',
    sourceCredit: 'BNCC CU Naval Wing Archive',
    wingTag: 'navy'
  },
  {
    id: 'naval-parade-inspection',
    title: 'Naval Contingent Protocol Inspection',
    subtitle: 'High Standards of Marine Etiquette',
    category: 'navy',
    categoryLabel: 'Naval Wing',
    imageSrc: '/images/NAVAL/496826259_1187539646716409_133695434530528574_n.jpg',
    location: 'CU Central Grounds',
    description: '[TODO: verify before publishing] Naval cadets undergoing uniform inspection and protocol briefing before state and university events.',
    sourceCredit: 'BNCC CU Naval Wing Archive',
    wingTag: 'navy'
  },
  {
    id: 'naval-boat-exercise',
    title: 'Maritime Field Instruction',
    subtitle: 'Boat Handling & Sea Rescue Skills',
    category: 'navy',
    categoryLabel: 'Naval Wing',
    imageSrc: '/images/NAVAL/518255466_1233624725441234_5432848631046762534_n.jpg',
    location: '52 Flotilla Maritime Center',
    description: '[TODO: verify before publishing] Cadets participating in coastal boat pulling, semaphore visual communication, and maritime navigation procedures.',
    sourceCredit: 'BNCC CU Naval Wing Archive',
    wingTag: 'navy'
  },

  // ==================== AIR WING (57 BNCC Squadron) ====================
  {
    id: 'air-squadron-contingent',
    title: '57 BNCC Squadron Air Wing Cadets',
    subtitle: 'CU Air Cadets in Sky-Blue Turnout',
    category: 'air',
    categoryLabel: 'Air Wing',
    imageSrc: '/images/AIR/563457544_795404739964887_6579338810834273875_n.jpg',
    location: 'CU Campus Assembly Grounds',
    description: '[TODO: verify before publishing] Air Wing cadets of the University of Chittagong standing proud in sky-blue uniform affiliated under 57 BNCC Squadron Chattogram.',
    sourceCredit: 'BNCC CU Air Wing Archive',
    wingTag: 'air',
    featured: true
  },
  {
    id: 'air-drill-assembly',
    title: 'Air Wing Drill Assembly',
    subtitle: 'Flight Formation & Aeromodelling',
    category: 'air',
    categoryLabel: 'Air Wing',
    imageSrc: '/images/AIR/556872069_786250737546954_8986725013570442762_n.jpg',
    location: 'CU Central Playground',
    description: '[TODO: verify before publishing] Squadron drill practice reinforcing aerial coordination, squad discipline, and flight line formation procedures.',
    sourceCredit: 'BNCC CU Air Wing Archive',
    wingTag: 'air'
  },
  {
    id: 'air-parade-review',
    title: 'Aviation Cadet Parade Review',
    subtitle: '57 Squadron Ceremonial March',
    category: 'air',
    categoryLabel: 'Air Wing',
    imageSrc: '/images/AIR/569169109_804851495686878_102513802847162010_n.jpg',
    location: 'CU Parade Ground',
    description: '[TODO: verify before publishing] Air cadets presenting disciplined squad maneuvers and aeromodelling demonstrations during campus festivals.',
    sourceCredit: 'BNCC CU Air Wing Archive',
    wingTag: 'air'
  },
  {
    id: 'air-aviation-discipline',
    title: 'Aviation Theory & Radar Principles',
    subtitle: 'Aerospace Orientation & Leadership',
    category: 'air',
    categoryLabel: 'Air Wing',
    imageSrc: '/images/AIR/571179572_804851219020239_1728953729260493034_n.jpg',
    location: '57 BNCC Squadron Training Hall',
    description: '[TODO: verify before publishing] Air Wing recruits receiving instruction on aerodynamics, aircraft recognition, meteorology, and aerial communication.',
    sourceCredit: 'BNCC CU Air Wing Archive',
    wingTag: 'air'
  },
  {
    id: 'air-ceremonial-presentation',
    title: 'Squadron Ceremonial Presentation',
    subtitle: 'Representing Bangladesh Air Force Cadets',
    category: 'ceremonial',
    categoryLabel: 'Ceremonial & Drill',
    imageSrc: '/images/AIR/571221156_804851849020176_627754038531884836_n.jpg',
    location: 'CU Central Arena',
    description: '[TODO: verify before publishing] Air Wing cadets receiving honours and participating in ceremonial pass-out parades at the University of Chittagong.',
    sourceCredit: 'BNCC CU Air Wing Archive',
    wingTag: 'air'
  },
  {
    id: 'air-squad-march',
    title: 'Aero Drill & March Past',
    subtitle: 'Flight Line Precision Movements',
    category: 'air',
    categoryLabel: 'Air Wing',
    imageSrc: '/images/AIR/546404255_766361886202506_1284742876871235334_n.jpg',
    location: 'CU Central Ground',
    description: '[TODO: verify before publishing] Cadets executing squad drills with high standard of aerial discipline and sharp presentation.',
    sourceCredit: 'BNCC CU Air Wing Archive',
    wingTag: 'air'
  },

  // ==================== COMBINED & TRI-SERVICE DRILLS ====================
  {
    id: 'combined-tri-wing-parade',
    title: 'Tri-Wing Combined Parade & Assembly',
    subtitle: 'Army, Navy & Air Wings United Under One Banner',
    category: 'combined',
    categoryLabel: 'Joint Drills',
    imageSrc: '/images/COMBINED/769309488_1570782018392168_5872692205127787660_n.jpg',
    location: 'CU Central Playground',
    description: '[TODO: verify before publishing] All three wings — Army (Karnaphuli Regiment), Navy (52 Flotilla), and Air (57 Squadron) — standing united in tri-service solidarity at CU.',
    sourceCredit: 'BNCC CU Contingent Archive',
    wingTag: 'tri-wing',
    featured: true
  },
  {
    id: 'combined-annual-camp',
    title: 'Tri-Service Annual Training Camp',
    subtitle: 'Joint Field Exercises & Adventure Training',
    category: 'combined',
    categoryLabel: 'Joint Drills',
    imageSrc: '/images/COMBINED/767674492_1591147979716852_3938133851416900865_n.jpg',
    location: 'BNCC Regional Training Camp Grounds',
    description: '[TODO: verify before publishing] CU cadets from all wings taking part in multi-day regional training camps featuring firing practice, obstacle races, and survival drills.',
    sourceCredit: 'BNCC CU Contingent Archive',
    wingTag: 'tri-wing'
  },
  {
    id: 'combined-guard-of-honour',
    title: 'Combined Contingent Guard of Honour',
    subtitle: 'National Ceremonial Excellence',
    category: 'ceremonial',
    categoryLabel: 'Ceremonial & Drill',
    imageSrc: '/images/COMBINED/768604171_1570781875058849_5689067937339623361_n.jpg',
    location: 'CU Administrative Arena',
    description: '[TODO: verify before publishing] Unified BNCC CU Contingent presenting Guard of Honour to the Chancellor and visiting national dignitaries during university convocation.',
    sourceCredit: 'BNCC CU Contingent Archive',
    wingTag: 'tri-wing',
    featured: true
  },
  {
    id: 'combined-volunteer-service',
    title: 'Humanitarian & Volunteer Service',
    subtitle: 'The Volunteers: Serving Nation & University',
    category: 'combined',
    categoryLabel: 'Joint Drills',
    imageSrc: '/images/COMBINED/543423603_761776436661051_5149465608256414890_n.jpg',
    location: 'Chittagong University Campus',
    description: '[TODO: verify before publishing] Cadets participating in social welfare initiatives, voluntary blood donation, flood relief logistics, and community campaigns.',
    sourceCredit: 'BNCC CU Contingent Archive',
    wingTag: 'tri-wing'
  },
  {
    id: 'combined-joint-platoon-march',
    title: 'Joint Platoon March & Formation',
    subtitle: 'One Voice, One Step, One Contingent',
    category: 'combined',
    categoryLabel: 'Joint Drills',
    imageSrc: '/images/COMBINED/520408274_1233624618774578_5675276310213501222_n.jpg',
    location: 'CU Parade Ground',
    description: '[TODO: verify before publishing] Platoons from all three wings marching together demonstrating tri-service unity and strength.',
    sourceCredit: 'BNCC CU Contingent Archive',
    wingTag: 'tri-wing'
  },
  {
    id: 'combined-contingent-review',
    title: 'Joint Contingent Review & Ceremony',
    subtitle: 'Tri-Service Cadet Brotherhood',
    category: 'combined',
    categoryLabel: 'Joint Drills',
    imageSrc: '/images/COMBINED/769375226_1570782115058825_328274570065574098_n.jpg',
    location: 'Contingent Parade Ground',
    description: '[TODO: verify before publishing] Combined battalion assembly celebrating corps anniversaries and contingent achievements.',
    sourceCredit: 'BNCC CU Contingent Archive',
    wingTag: 'tri-wing'
  }
];

export function getPhotosByWing(wing: 'army' | 'navy' | 'air' | 'combined' | 'tri-wing'): CuPhoto[] {
  return CU_PHOTOS.filter(p => p.wingTag === wing || (wing === 'tri-wing' && p.wingTag === 'tri-wing'));
}

export function getFeaturedPhotos(): CuPhoto[] {
  return CU_PHOTOS.filter(p => p.featured);
}
