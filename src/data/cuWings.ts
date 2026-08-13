export interface WingStaticConfig {
  id: 'army' | 'navy' | 'air';
  name: string;
  accentColor: string;
  badgeDotClass: string;
  borderClass: string;
  buttonClass: string;
  bgGlowClass: string;
  coverImage: string;
  logoImage: string;
  galleryImages: {
    src: string;
    title: string;
    caption: string;
  }[];
}

export const CU_WINGS_STATIC: Record<'army' | 'navy' | 'air', WingStaticConfig> = {
  army: {
    id: 'army',
    name: 'Army Wing',
    accentColor: 'text-red-400',
    badgeDotClass: 'bg-red-500',
    borderClass: 'border-red-500/30 hover:border-red-500/60',
    buttonClass: 'bg-red-500/20 text-red-300 hover:bg-red-500/30 border-red-500/40',
    bgGlowClass: 'bg-red-500/10',
    coverImage: '/images/ARMY/767674492_1591147979716852_3938133851416900865_n.jpg',
    logoImage: '/images/army-logo.jpg',
    galleryImages: [
      {
        src: '/images/ARMY/767674492_1591147979716852_3938133851416900865_n.jpg',
        title: 'Army Platoon Assembly',
        caption: '[TODO: verify before publishing] Karnaphuli Regiment CU cadets lined up for morning parade inspection.'
      },
      {
        src: '/images/ARMY/766748139_1591147383050245_7024844981139690277_n.jpg',
        title: 'Tactical Drill Training',
        caption: '[TODO: verify before publishing] Cadets practicing close-order drill and marching discipline.'
      },
      {
        src: '/images/ARMY/765059674_1591147559716894_404488555961587123_n.jpg',
        title: 'Guard of Honour Formation',
        caption: '[TODO: verify before publishing] Ceremonial Guard of Honour preparation on the Central Field.'
      },
      {
        src: '/images/ARMY/769703186_1593597202805263_7868192054640768701_n.jpg',
        title: 'Endurance & Field March',
        caption: '[TODO: verify before publishing] Cadets conducting hill route marching and physical conditioning in Hathazari.'
      },
      {
        src: '/images/ARMY/641386295_1424060019758983_6951151048835738298_n.jpg',
        title: 'Infantry Formations',
        caption: '[TODO: verify before publishing] Cadet platoon executing precision drill maneuvers.'
      },
      {
        src: '/images/ARMY/598964242_1362199942611658_3437024808575370092_n.jpg',
        title: 'Contingent Parade Review',
        caption: '[TODO: verify before publishing] Morning drill assembly at the University of Chittagong Central Playground.'
      }
    ]
  },
  navy: {
    id: 'navy',
    name: 'Navy Wing',
    accentColor: 'text-blue-400',
    badgeDotClass: 'bg-blue-500',
    borderClass: 'border-blue-500/30 hover:border-blue-500/60',
    buttonClass: 'bg-blue-500/20 text-blue-300 hover:bg-blue-500/30 border-blue-500/40',
    bgGlowClass: 'bg-blue-500/10',
    coverImage: '/images/NAVAL/540761115_1271832504953789_9207567583756287727_n.jpg',
    logoImage: '/images/naval-logo.jpg',
    galleryImages: [
      {
        src: '/images/NAVAL/540761115_1271832504953789_9207567583756287727_n.jpg',
        title: '52 Flotilla Naval Contingent',
        caption: '[TODO: verify before publishing] CU Naval Wing cadets in white naval uniform during ceremonial assembly.'
      },
      {
        src: '/images/NAVAL/499958914_1187501030053604_1492070854264449750_n.jpg',
        title: 'Naval Drill & March Past',
        caption: '[TODO: verify before publishing] Cadets executing precision naval drill commands with corps discipline.'
      },
      {
        src: '/images/NAVAL/500034941_1187501066720267_5180083269497031672_n.jpg',
        title: 'Ceremonial Naval Salute',
        caption: '[TODO: verify before publishing] Formal naval guard presentation during contingent review.'
      },
      {
        src: '/images/NAVAL/518390506_1233624675441239_2163754421908215878_n.jpg',
        title: 'Seamanship & Maritime Discipline',
        caption: '[TODO: verify before publishing] Naval cadets participating in seamanship and signaling workshops.'
      },
      {
        src: '/images/NAVAL/495092735_1187502873386753_5734465002811961341_n.jpg',
        title: 'Flotilla Assembly on Campus',
        caption: '[TODO: verify before publishing] Naval contingent gathering for campus protocol and ceremony.'
      },
      {
        src: '/images/NAVAL/496826259_1187539646716409_133695434530528574_n.jpg',
        title: 'Naval Contingent Protocol',
        caption: '[TODO: verify before publishing] Cadets representing 52 Flotilla in university and national events.'
      }
    ]
  },
  air: {
    id: 'air',
    name: 'Air Wing',
    accentColor: 'text-sky-400',
    badgeDotClass: 'bg-sky-400',
    borderClass: 'border-sky-500/30 hover:border-sky-500/60',
    buttonClass: 'bg-sky-500/20 text-sky-300 hover:bg-sky-500/30 border-sky-500/40',
    bgGlowClass: 'bg-sky-500/10',
    coverImage: '/images/AIR/563457544_795404739964887_6579338810834273875_n.jpg',
    logoImage: '/images/air-logo.jpg',
    galleryImages: [
      {
        src: '/images/AIR/563457544_795404739964887_6579338810834273875_n.jpg',
        title: '57 Squadron Air Wing Cadets',
        caption: '[TODO: verify before publishing] CU Air Wing contingent standing proud in sky-blue uniform.'
      },
      {
        src: '/images/AIR/556872069_786250737546954_8986725013570442762_n.jpg',
        title: 'Air Wing Drill Assembly',
        caption: '[TODO: verify before publishing] Cadets conducting flight formation drills on CU Central Ground.'
      },
      {
        src: '/images/AIR/569169109_804851495686878_102513802847162010_n.jpg',
        title: 'Aviation Cadet Parade',
        caption: '[TODO: verify before publishing] 57 Squadron cadets participating in ceremonial parade review.'
      },
      {
        src: '/images/AIR/571179572_804851219020239_1728953729260493034_n.jpg',
        title: 'Aviation Theory & Discipline',
        caption: '[TODO: verify before publishing] Air cadets undergoing aviation orientation and aircraft modeling drills.'
      },
      {
        src: '/images/AIR/571221156_804851849020176_627754038531884836_n.jpg',
        title: 'Squadron Ceremonial Presentation',
        caption: '[TODO: verify before publishing] Air Wing unit presentation during annual contingent celebrations.'
      },
      {
        src: '/images/AIR/546404255_766361886202506_1284742876871235334_n.jpg',
        title: 'Aero Drill & March Past',
        caption: '[TODO: verify before publishing] Cadets executing squad drills with high standard of aerial discipline.'
      }
    ]
  }
};

// Backward-compatible alias for static configs
export const CU_WINGS_DATA = CU_WINGS_STATIC;
