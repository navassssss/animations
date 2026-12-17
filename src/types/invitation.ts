export interface InvitationConfig {
  groomFirstName: string;
  groomLastName: string;
  groomParentLine: string;
  brideFirstName: string;
  brideLastName: string;
  brideParentLine: string;
  monogramFirst: string;
  monogramSecond: string;
  hostParents: string;
  invitationLead: string;
  eventTitle: string;
  eventDay: string;
  eventDateLong: string;
  eventDateFormatted: string;
  eventTime: string;
  venueName: string;
  venueCity: string;
  regardsLine1: string;
  regardsLine2: string;
}

export const DEFAULT_INVITATION_CONFIG: InvitationConfig = {
  groomFirstName: 'Rafiq',
  groomLastName: 'Ansari',
  groomParentLine: 'S/o Mr. Mobin Ansari',
  brideFirstName: 'Chandani',
  brideLastName: 'Noor',
  brideParentLine: 'D/o Mr. Kaunain Ahmad',
  monogramFirst: 'C',
  monogramSecond: 'R',
  hostParents: 'MRS. & MR. MOBIN ANSARI',
  invitationLead:
    'Request the pleasure of your gracious presence on the auspicious occasion of the Wedding Ceremony of their beloved son',
  eventTitle: 'Noor-e-Nikah',
  eventDay: 'SUNDAY',
  eventDateLong: '25TH OCTOBER 2026',
  eventDateFormatted: '25th. October. 2026',
  eventTime: '08:00 PM ONWARDS',
  venueName: 'RAGHUVANSHI HOTEL',
  venueCity: 'VARANASI',
  regardsLine1: 'Our Family Members',
  regardsLine2: 'All Relatives & Friends',
};

export const PRESET_CONFIGS: { id: string; label: string; config: InvitationConfig }[] = [
  {
    id: 'original',
    label: 'Rafiq & Chandani (Original)',
    config: DEFAULT_INVITATION_CONFIG,
  },
  {
    id: 'zaid-ayesha',
    label: 'Zaid & Ayesha (Lucknow)',
    config: {
      groomFirstName: 'Zaid',
      groomLastName: 'Siddiqui',
      groomParentLine: 'S/o Mr. Tariq Siddiqui',
      brideFirstName: 'Ayesha',
      brideLastName: 'Farooqui',
      brideParentLine: 'D/o Mr. Imran Farooqui',
      monogramFirst: 'A',
      monogramSecond: 'Z',
      hostParents: 'MRS. & MR. TARIQ SIDDIQUI',
      invitationLead:
        'Request the pleasure of your gracious presence on the auspicious occasion of the Wedding Ceremony of their beloved son',
      eventTitle: 'Jashn-e-Nikah',
      eventDay: 'SATURDAY',
      eventDateLong: '14TH NOVEMBER 2026',
      eventDateFormatted: '14th. November. 2026',
      eventTime: '07:30 PM ONWARDS',
      venueName: 'TAJ MAHAL HOTEL',
      venueCity: 'LUCKNOW',
      regardsLine1: 'Siddiqui & Farooqui Families',
      regardsLine2: 'All Relatives & Friends',
    },
  },
  {
    id: 'hamza-zoya',
    label: 'Hamza & Zoya (Hyderabad)',
    config: {
      groomFirstName: 'Hamza',
      groomLastName: 'Qureshi',
      groomParentLine: 'S/o Dr. Faisal Qureshi',
      brideFirstName: 'Zoya',
      brideLastName: 'Mirza',
      brideParentLine: 'D/o Mr. Salman Mirza',
      monogramFirst: 'Z',
      monogramSecond: 'H',
      hostParents: 'DR. & MRS. FAISAL QURESHI',
      invitationLead:
        'Cordially invite you to grace the blessed occasion of the Nikah & Walima Ceremony of their beloved son',
      eventTitle: 'Dawat-e-Nikah',
      eventDay: 'FRIDAY',
      eventDateLong: '18TH DECEMBER 2026',
      eventDateFormatted: '18th. December. 2026',
      eventTime: '08:30 PM ONWARDS',
      venueName: 'FALAKNUMA PALACE',
      venueCity: 'HYDERABAD',
      regardsLine1: 'Qureshi & Mirza Families',
      regardsLine2: 'With Warmest Regards',
    },
  },
];

export interface MotionKeyframeSpec {
  id: string;
  sceneId: string;
  sceneTitle: string;
  startSec: number;
  endSec: number;
  layer: string;
  properties: string;
  easing: string;
  notes: string;
}

export interface SceneMarker {
  id: string;
  label: string;
  timeSec: number;
}

export const TOTAL_DURATION_SEC = 43.0;

export const SCENE_MARKERS: SceneMarker[] = [
  { id: 'scene-1', label: '01 Envelope', timeSec: 0 },
  { id: 'scene-2', label: '02 Qur’an 78:8', timeSec: 9.0 },
  { id: 'scene-3', label: '03 Invitation', timeSec: 17.0 },
  { id: 'scene-4', label: '04 Event Details', timeSec: 26.5 },
  { id: 'scene-5', label: '05 Closing', timeSec: 35.5 },
];

export const MOTION_KEYFRAMES: MotionKeyframeSpec[] = [
  {
    id: 'kf-ribbon-untie',
    sceneId: 'scene-1',
    sceneTitle: '01 · Ribbon Untie & Envelope Open',
    startSec: 1.2,
    endSec: 3.1,
    layer: 'Satin Ribbon & Bow Knot',
    properties: 'bow scaleX: 1 → 0.15, opacity: 1 → 0 · band scaleX: 1 → 1.18, opacity: 1 → 0',
    easing: 'power2.inOut',
    notes: 'Bow knot relaxes and dissolves outward before horizontal satin band clears the lace seam.',
  },
  {
    id: 'kf-lace-gates',
    sceneId: 'scene-1',
    sceneTitle: '01 · Ribbon Untie & Envelope Open',
    startSec: 2.8,
    endSec: 5.8,
    layer: 'Left & Right Laser-Cut Lace Flaps',
    properties: 'leftFlap rotateY: 0° → -115°, x: -16px · rightFlap rotateY: 0° → 115°, x: 16px',
    easing: 'power3.inOut',
    notes: 'Dual hinged 3D gates with perspective: 1400px reveal the sealed ivory pocket and top monogram.',
  },
  {
    id: 'kf-envelope-zoom',
    sceneId: 'scene-1',
    sceneTitle: '01 · Ribbon Untie & Envelope Open',
    startSec: 5.4,
    endSec: 8.6,
    layer: 'Envelope Assembly & Top/Bottom Flaps',
    properties: 'envelope rotation: -2.4° → 0°, scale: 1 → 1.42 · topFlap y: -110% · bottomPocket y: 110%',
    easing: 'power2.inOut',
    notes: 'Camera dollies straight into the inner card while top and bottom flaps part cleanly out of frame.',
  },
  {
    id: 'kf-arch-reveal',
    sceneId: 'scene-2',
    sceneTitle: '02 · Surah An-Naba 78:8 & Couple Reveal',
    startSec: 8.0,
    endSec: 9.4,
    layer: 'Mughal Ogee Arch Lace Frame',
    properties: 'opacity: 0 → 1, scale: 0.96 → 1',
    easing: 'power2.out',
    notes: 'Cross-dissolves into the stationary laser-cut arch frame layered above warm parchment grain.',
  },
  {
    id: 'kf-verse-1',
    sceneId: 'scene-2',
    sceneTitle: '02 · Surah An-Naba 78:8 & Couple Reveal',
    startSec: 9.2,
    endSec: 11.4,
    layer: 'Arabic Verse 78:8 & Translation',
    properties: 'clipPath inset(0 100% 0 0) → inset(0 0% 0 0), blur(4px) → 0px, y: 8px → 0',
    easing: 'power2.out',
    notes: 'Calligraphy wipes smoothly followed by staggered serif translation and citation.',
  },
  {
    id: 'kf-wreath-monogram',
    sceneId: 'scene-2',
    sceneTitle: '02 · Surah An-Naba 78:8 & Couple Reveal',
    startSec: 10.9,
    endSec: 12.6,
    layer: 'Botanical Laurel Wreath & CR Monogram',
    properties: 'wreath clipPath circle(0% at 50% 85%) → circle(85% at 50% 85%) · monogram scale: 0.88 → 1',
    easing: 'power3.out',
    notes: 'Symmetrical olive wreath blooms upward from the bottom heart center around the intertwined initials.',
  },
  {
    id: 'kf-couple-date',
    sceneId: 'scene-2',
    sceneTitle: '02 · Surah An-Naba 78:8 & Couple Reveal',
    startSec: 12.4,
    endSec: 15.0,
    layer: 'Couple Names, Branch & Date',
    properties: 'clipPath inset(0 100% 0 0) → inset(0 0% 0 0), opacity: 0 → 1',
    easing: 'sine.inOut',
    notes: 'Ink-reveal sweep across script names, horizontal divider, and wedding date before soft blur exit.',
  },
  {
    id: 'kf-scene3-bismillah',
    sceneId: 'scene-3',
    sceneTitle: '03 · Bismillah & Parental Invitation',
    startSec: 16.8,
    endSec: 19.6,
    layer: 'Bismillah Calligraphy & Translation',
    properties: 'clipPath inset(0 100% 0 0) → inset(0 0% 0 0), blur(3px) → 0px',
    easing: 'power2.out',
    notes: 'Opening invocation appears cleanly at the crown of the ogee arch.',
  },
  {
    id: 'kf-scene3-hosts',
    sceneId: 'scene-3',
    sceneTitle: '03 · Bismillah & Parental Invitation',
    startSec: 19.4,
    endSec: 22.8,
    layer: 'Host Parents, Groom, Rings & Bride',
    properties: 'staggered y: 10px → 0, opacity: 0 → 1, rings scale: 0.75 → 1, names ink-wipe',
    easing: 'power2.out',
    notes: 'Hosts lead in, followed by Groom name, interlocked rings emblem, and Bride name.',
  },
  {
    id: 'kf-scene4-details',
    sceneId: 'scene-4',
    sceneTitle: '04 · Event Details & Couple Arch',
    startSec: 26.4,
    endSec: 30.8,
    layer: 'Insha’Allah, Noor-e-Nikah & Date/Time/Venue',
    properties: 'title ink-wipe · icon blocks stagger 0.45s: y: 10px → 0, blur(4px) → 0px',
    easing: 'power2.out',
    notes: 'Calendar, Clock, and Pin blocks cascade cleanly down the central axis.',
  },
  {
    id: 'kf-scene4-couple-arch',
    sceneId: 'scene-4',
    sceneTitle: '04 · Event Details & Couple Arch',
    startSec: 30.4,
    endSec: 32.2,
    layer: 'Floral Wedding Arch & Seated Couple',
    properties: 'y: 18px → 0, scale: 0.94 → 1, opacity: 0 → 1',
    easing: 'power3.out',
    notes: 'Illustrated bride and groom rise gently into place at the base of the arch.',
  },
  {
    id: 'kf-scene5-closing',
    sceneId: 'scene-5',
    sceneTitle: '05 · Surah Ar-Rum 30:21 & Best Regards',
    startSec: 35.5,
    endSec: 41.8,
    layer: 'Square Calligraphy, Verse 30:21, Regards & Monogram',
    properties: 'staggered blur-dissolve in (6px → 0px) · closing monogram scale: 0.85 → 1',
    easing: 'power3.out',
    notes: 'Final Surah Ar-Rum verse settles above family regards and the closing monogram emblem.',
  },
];
