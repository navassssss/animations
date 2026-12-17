import { MotionKeyframeSpec, SceneMarker } from './invitation';

export interface ButterflyInvitationConfig {
  introLine1: string;
  introLine2: string;
  introLine3: string;
  coupleTaglineTop: string;
  coupleTaglineBottom: string;
  partnerOneName: string;
  partnerTwoName: string;
  saveWord1: string;
  saveWord2: string;
  saveWord3: string;
  eventDate: string;
  eventTime: string;
  venueName: string;
  venueAddress: string;
  rsvpScript: string;
  rsvpHeading: string;
  rsvpByLine: string;
  rsvpContactName: string;
  rsvpContactAction: string;
  rsvpContactPhone: string;
  weddingWebsite: string;
}

export const DEFAULT_BUTTERFLY_CONFIG: ButterflyInvitationConfig = {
  introLine1: "YOU'RE",
  introLine2: 'CORDIALLY',
  introLine3: 'INVITED',
  coupleTaglineTop: "WE'RE GETTING",
  coupleTaglineBottom: 'MARRIED',
  partnerOneName: 'Adele',
  partnerTwoName: 'Oliver',
  saveWord1: 'Save',
  saveWord2: 'the',
  saveWord3: 'Date',
  eventDate: 'JUNE 27, 2026',
  eventTime: '11:00 AM - 07:00 PM',
  venueName: 'Love Gardens Villa',
  venueAddress: 'PEARLSVILLE CA 1238 MIAMI',
  rsvpScript: 'kindly',
  rsvpHeading: 'RSVP',
  rsvpByLine: 'BY MAY 20 TO',
  rsvpContactName: 'AMELIA',
  rsvpContactAction: 'CALL OR TEXT',
  rsvpContactPhone: '444 444 4444',
  weddingWebsite: 'WWW.ADELEOLIVER.COM',
};

export const BUTTERFLY_PRESETS: {
  id: string;
  label: string;
  config: ButterflyInvitationConfig;
}[] = [
  {
    id: 'adele-oliver',
    label: 'Adele & Oliver (Original)',
    config: DEFAULT_BUTTERFLY_CONFIG,
  },
  {
    id: 'clara-julian',
    label: 'Clara & Julian (Napa)',
    config: {
      introLine1: "YOU'RE",
      introLine2: 'CORDIALLY',
      introLine3: 'INVITED',
      coupleTaglineTop: "WE'RE GETTING",
      coupleTaglineBottom: 'MARRIED',
      partnerOneName: 'Clara',
      partnerTwoName: 'Julian',
      saveWord1: 'Save',
      saveWord2: 'the',
      saveWord3: 'Date',
      eventDate: 'SEPTEMBER 19, 2026',
      eventTime: '04:30 PM - 11:00 PM',
      venueName: 'Meadowood Estate',
      venueAddress: 'ST. HELENA CA 94574 NAPA VALLEY',
      rsvpScript: 'kindly',
      rsvpHeading: 'RSVP',
      rsvpByLine: 'BY AUGUST 10 TO',
      rsvpContactName: 'SOPHIE',
      rsvpContactAction: 'CALL OR TEXT',
      rsvpContactPhone: '707 555 0194',
      weddingWebsite: 'WWW.CLARAANDJULIAN.COM',
    },
  },
  {
    id: 'elena-marcus',
    label: 'Elena & Marcus (Charleston)',
    config: {
      introLine1: "YOU'RE",
      introLine2: 'WARMLY',
      introLine3: 'INVITED',
      coupleTaglineTop: "WE'RE GETTING",
      coupleTaglineBottom: 'MARRIED',
      partnerOneName: 'Elena',
      partnerTwoName: 'Marcus',
      saveWord1: 'Save',
      saveWord2: 'the',
      saveWord3: 'Date',
      eventDate: 'OCTOBER 10, 2026',
      eventTime: '05:00 PM - 11:30 PM',
      venueName: 'Magnolia Conservatory',
      venueAddress: 'CHARLESTON SC 29401',
      rsvpScript: 'kindly',
      rsvpHeading: 'RSVP',
      rsvpByLine: 'BY SEPTEMBER 1 TO',
      rsvpContactName: 'HANNAH',
      rsvpContactAction: 'CALL OR TEXT',
      rsvpContactPhone: '843 555 0148',
      weddingWebsite: 'WWW.ELENAMARCUS.COM',
    },
  },
];

export const BUTTERFLY_TOTAL_DURATION_SEC = 24.0;

export const BUTTERFLY_SCENE_MARKERS: SceneMarker[] = [
  { id: 'bf-scene-1', label: '01 Envelope & Flight', timeSec: 0 },
  { id: 'bf-scene-2', label: '02 Cordially Invited', timeSec: 3.5 },
  { id: 'bf-scene-3', label: '03 Couple Names', timeSec: 7.3 },
  { id: 'bf-scene-4', label: '04 Save the Date', timeSec: 13.0 },
  { id: 'bf-scene-5', label: '05 Kindly RSVP', timeSec: 19.0 },
];

export const BUTTERFLY_MOTION_KEYFRAMES: MotionKeyframeSpec[] = [
  {
    id: 'bf-kf-flaps',
    sceneId: 'bf-scene-1',
    sceneTitle: '01 · 4-Flap Embossed Burgundy Envelope',
    startSec: 0.7,
    endSec: 2.5,
    layer: 'Top, Bottom, Left & Right Embossed Flaps',
    properties: 'left/right rotateY: ±116°, x: ±26% · top/bottom rotateX: ±114°, y: ±28%',
    easing: 'power3.inOut',
    notes: 'All four blind-debossed floral flaps unfold in 3D perspective to expose the pearl-ivory paper.',
  },
  {
    id: 'bf-kf-butterfly-flight',
    sceneId: 'bf-scene-1',
    sceneTitle: '01 · 4-Flap Embossed Burgundy Envelope',
    startSec: 1.5,
    endSec: 3.4,
    layer: '3D Pink & Gold-Rimmed Butterfly',
    properties: 'y: 120px → 0px, scale: 0.48 → 1, rotateY: -36° → 0°, wing flap cycle',
    easing: 'power2.out',
    notes: 'Butterfly ascends from the inner fold with wing-flapping oscillation and settles with a soft cast shadow.',
  },
  {
    id: 'bf-kf-invited',
    sceneId: 'bf-scene-2',
    sceneTitle: '02 · You’re Cordially Invited',
    startSec: 3.5,
    endSec: 7.0,
    layer: 'Letter-by-Letter Blur Stagger',
    properties: 'char opacity: 0 → 1, filter: blur(8px) → 0px, scale: 0.92 → 1 (random stagger)',
    easing: 'power2.out',
    notes: 'Individual glyphs materialize through a soft focal blur sweep before dissolving out with reverse stagger.',
  },
  {
    id: 'bf-kf-couple',
    sceneId: 'bf-scene-3',
    sceneTitle: '03 · We’re Getting Married — Adele & Oliver',
    startSec: 7.3,
    endSec: 12.8,
    layer: 'Header Glyphs, Blush & Ampersand, Script Names',
    properties: 'ampersand scale: 0.88 → 1 · names clipPath inset(0 100% 0 0) → 0%, blur(4px) → 0px',
    easing: 'sine.inOut',
    notes: 'Muted blush ampersand blooms behind staggered charcoal script names.',
  },
  {
    id: 'bf-kf-save-date',
    sceneId: 'bf-scene-4',
    sceneTitle: '04 · Save the Date & Venue',
    startSec: 13.0,
    endSec: 18.8,
    layer: 'Burgundy Stacked Script & Event Metadata',
    properties: 'Save/the/Date clipPath wipe + y: 8px → 0 · date/time/venue blur-stagger',
    easing: 'power2.out',
    notes: 'Rich wine-red script words cascade diagonally above wide-tracked date, time, and venue.',
  },
  {
    id: 'bf-kf-rsvp',
    sceneId: 'bf-scene-5',
    sceneTitle: '05 · Kindly RSVP & Contact',
    startSec: 19.0,
    endSec: 24.0,
    layer: 'Kindly Script, RSVP Serif, Coordinator & URL',
    properties: 'kindly clipPath wipe · RSVP char unblur · contact & website fade up',
    easing: 'power2.out',
    notes: 'Overlapping burgundy script crowns the RSVP lockup with coordinator contact and wedding URL.',
  },
];
