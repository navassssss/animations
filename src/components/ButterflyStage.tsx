import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';
import {
  BUTTERFLY_TOTAL_DURATION_SEC,
  ButterflyInvitationConfig,
} from '../types/butterflyInvitation';
import { InvitationStageHandle } from './InvitationStage';
import {
  EmbossedBurgundyFlap,
  PastelMonarchButterfly,
  PearlCottonPaperBg,
} from './ButterflyOrnaments';

interface ButterflyStageProps {
  config: ButterflyInvitationConfig;
  playbackSpeed: number;
  onTimeUpdate: (timeSec: number) => void;
  onPlayStateChange: (isPlaying: boolean) => void;
}

function renderSplitChars(text: string, charClass: string) {
  return Array.from(text).map((ch, idx) => (
    <span
      key={idx}
      className={`${charClass} inline-block`}
      style={{ whiteSpace: ch === ' ' ? 'pre' : undefined }}
    >
      {ch}
    </span>
  ));
}

export const ButterflyStage = forwardRef<InvitationStageHandle, ButterflyStageProps>(
  ({ config, playbackSpeed, onTimeUpdate, onPlayStateChange }, ref) => {
    const rootRef = useRef<HTMLDivElement>(null);
    const tlRef = useRef<gsap.core.Timeline | null>(null);
    const speedRef = useRef(playbackSpeed);
    speedRef.current = playbackSpeed;

    useImperativeHandle(ref, () => ({
      play: () => {
        const tl = tlRef.current;
        if (!tl) return;
        if (tl.time() >= BUTTERFLY_TOTAL_DURATION_SEC - 0.05) {
          tl.restart();
        } else {
          tl.play();
        }
        onPlayStateChange(true);
      },
      pause: () => {
        tlRef.current?.pause();
        onPlayStateChange(false);
      },
      restart: () => {
        tlRef.current?.restart();
        onPlayStateChange(true);
      },
      seek: (timeSec: number) => {
        const tl = tlRef.current;
        if (!tl) return;
        tl.seek(Math.max(0, Math.min(BUTTERFLY_TOTAL_DURATION_SEC, timeSec)), false);
        onTimeUpdate(tl.time());
      },
      setSpeed: (rate: number) => {
        tlRef.current?.timeScale(rate);
      },
      getStageElement: () => rootRef.current,
    }));

    useEffect(() => {
      const container = rootRef.current;
      if (!container) return;

      const ctx = gsap.context(() => {
        const prefersReduced =
          typeof window !== 'undefined' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // Initial resting states
        gsap.set('.bf-flap-left', { rotateY: 0, x: 0, opacity: 1, transformOrigin: 'left center' });
        gsap.set('.bf-flap-right', { rotateY: 0, x: 0, opacity: 1, transformOrigin: 'right center' });
        gsap.set('.bf-flap-top', { rotateX: 0, y: 0, opacity: 1, transformOrigin: 'top center' });
        gsap.set('.bf-flap-bottom', { rotateX: 0, y: 0, opacity: 1, transformOrigin: 'bottom center' });

        gsap.set('.bf-butterfly-wrap', {
          y: 132,
          scale: 0.44,
          rotateY: -36,
          rotation: -6,
          opacity: 0,
        });
        gsap.set('.bf-wing-left, .bf-wing-right', { scaleX: 0.45 });
        gsap.set('.bf-shadow', { opacity: 0, scale: 0.75 });

        gsap.set('.bf-scene-2, .bf-scene-3, .bf-scene-4, .bf-scene-5', {
          opacity: 1,
          filter: 'blur(0px)',
        });
        gsap.set('.bf-s2-char, .bf-s3-char, .bf-s5-char', {
          opacity: 0,
          filter: 'blur(8px)',
          scale: 0.92,
        });
        gsap.set('.bf-s3-amp', { opacity: 0, scale: 0.86, filter: 'blur(5px)' });
        gsap.set(
          '.bf-s3-name-1, .bf-s3-name-2, .bf-s4-word-1, .bf-s4-word-2, .bf-s4-word-3, .bf-s5-script',
          { clipPath: 'inset(0 100% 0 0)', opacity: 0, filter: 'blur(4px)' }
        );
        gsap.set('.bf-s4-date, .bf-s4-time, .bf-s4-venue, .bf-s4-addr, .bf-s5-by, .bf-s5-contact, .bf-s5-url', {
          opacity: 0,
          y: 8,
          filter: 'blur(4px)',
        });

        const tl = gsap.timeline({
          onUpdate: () => {
            onTimeUpdate(tl.time());
          },
          onComplete: () => {
            onPlayStateChange(false);
          },
        });

        // ── SCENE 1: 4-Flap Embossed Burgundy Envelope Unfold & Butterfly Flight ──
        tl.to(
          '.bf-flap-right',
          { rotateY: 122, x: 96, opacity: 0, duration: 1.7, ease: 'power3.inOut' },
          0.7
        )
          .to(
            '.bf-flap-left',
            { rotateY: -122, x: -96, opacity: 0, duration: 1.7, ease: 'power3.inOut' },
            0.75
          )
          .to(
            '.bf-flap-top',
            { rotateX: 118, y: -90, opacity: 0, duration: 1.65, ease: 'power3.inOut' },
            0.9
          )
          .to(
            '.bf-flap-bottom',
            { rotateX: -118, y: 90, opacity: 0, duration: 1.65, ease: 'power3.inOut' },
            0.95
          )
          // Butterfly enters & ascends to top-center resting spot
          .to(
            '.bf-butterfly-wrap',
            {
              y: 0,
              scale: 1,
              rotateY: 0,
              rotation: 0,
              opacity: 1,
              duration: 1.85,
              ease: 'power2.out',
            },
            1.5
          )
          // Wing beats during flight (3 rhythmic flaps)
          .to('.bf-wing-left, .bf-wing-right', { scaleX: 1, duration: 0.34, ease: 'sine.inOut' }, 1.55)
          .to('.bf-wing-left, .bf-wing-right', { scaleX: 0.28, duration: 0.28, ease: 'sine.inOut' }, 1.89)
          .to('.bf-wing-left, .bf-wing-right', { scaleX: 1, duration: 0.34, ease: 'sine.inOut' }, 2.17)
          .to('.bf-wing-left, .bf-wing-right', { scaleX: 0.42, duration: 0.28, ease: 'sine.inOut' }, 2.51)
          .to('.bf-wing-left, .bf-wing-right', { scaleX: 1, duration: 0.48, ease: 'power2.out' }, 2.79)
          .to('.bf-shadow', { opacity: 0.34, scale: 1, duration: 0.85, ease: 'power2.out' }, 2.55);

        // Gentle deterministic wing breaths across Scenes 2-5
        [5.2, 10.2, 15.8, 21.0].forEach((t) => {
          tl.to('.bf-wing-left, .bf-wing-right', { scaleX: 0.88, duration: 0.75, ease: 'sine.inOut' }, t)
            .to('.bf-wing-left, .bf-wing-right', { scaleX: 1, duration: 0.85, ease: 'sine.inOut' }, t + 0.75);
        });

        // ── SCENE 2: "YOU'RE CORDIALLY INVITED" (Letter-by-letter blur stagger) ──
        tl.fromTo(
          '.bf-s2-char',
          { opacity: 0, filter: 'blur(8px)', scale: 0.92 },
          {
            opacity: 1,
            filter: 'blur(0px)',
            scale: 1,
            duration: 0.72,
            stagger: { amount: 0.95, from: 'random' },
            ease: 'power2.out',
          },
          3.5
        ).to(
          '.bf-s2-char',
          {
            opacity: 0,
            filter: 'blur(8px)',
            duration: 0.58,
            stagger: { amount: 0.65, from: 'random' },
            ease: 'power2.in',
          },
          5.8
        );

        // ── SCENE 3: "WE'RE GETTING MARRIED" + "Adele & Oliver" ──
        tl.fromTo(
          '.bf-s3-char',
          { opacity: 0, filter: 'blur(8px)', scale: 0.92 },
          {
            opacity: 1,
            filter: 'blur(0px)',
            scale: 1,
            duration: 0.7,
            stagger: { amount: 0.85, from: 'random' },
            ease: 'power2.out',
          },
          7.3
        )
          .fromTo(
            '.bf-s3-amp',
            { opacity: 0, scale: 0.86, filter: 'blur(5px)' },
            { opacity: 0.88, scale: 1, filter: 'blur(0px)', duration: 1.2, ease: 'power2.out' },
            8.2
          )
          .fromTo(
            '.bf-s3-name-1',
            { clipPath: 'inset(0 100% 0 0)', opacity: 0, filter: 'blur(4px)' },
            { clipPath: 'inset(0 0% 0 0)', opacity: 1, filter: 'blur(0px)', duration: 1.15, ease: 'sine.inOut' },
            8.45
          )
          .fromTo(
            '.bf-s3-name-2',
            { clipPath: 'inset(0 100% 0 0)', opacity: 0, filter: 'blur(4px)' },
            { clipPath: 'inset(0 0% 0 0)', opacity: 1, filter: 'blur(0px)', duration: 1.15, ease: 'sine.inOut' },
            8.95
          )
          .to(
            '.bf-scene-3',
            { opacity: 0, filter: 'blur(7px)', duration: 1.05, ease: 'power2.inOut' },
            11.65
          );

        // ── SCENE 4: "Save the Date" + Date, Time, Venue ──
        tl.fromTo(
          '.bf-s4-word-1',
          { clipPath: 'inset(0 100% 0 0)', opacity: 0, filter: 'blur(4px)', y: 6 },
          { clipPath: 'inset(0 0% 0 0)', opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.95, ease: 'sine.inOut' },
          13.0
        )
          .fromTo(
            '.bf-s4-word-2',
            { clipPath: 'inset(0 100% 0 0)', opacity: 0, filter: 'blur(4px)', y: 6 },
            { clipPath: 'inset(0 0% 0 0)', opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.75, ease: 'sine.inOut' },
            13.35
          )
          .fromTo(
            '.bf-s4-word-3',
            { clipPath: 'inset(0 100% 0 0)', opacity: 0, filter: 'blur(4px)', y: 6 },
            { clipPath: 'inset(0 0% 0 0)', opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.95, ease: 'sine.inOut' },
            13.7
          )
          .fromTo(
            '.bf-s4-date',
            { opacity: 0, y: 8, filter: 'blur(4px)' },
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power2.out' },
            14.15
          )
          .fromTo(
            '.bf-s4-time',
            { opacity: 0, y: 8, filter: 'blur(4px)' },
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.85, ease: 'power2.out' },
            14.6
          )
          .fromTo(
            '.bf-s4-venue',
            { opacity: 0, y: 8, filter: 'blur(4px)' },
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.85, ease: 'power2.out' },
            14.95
          )
          .fromTo(
            '.bf-s4-addr',
            { opacity: 0, y: 8, filter: 'blur(4px)' },
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.85, ease: 'power2.out' },
            15.25
          )
          .to(
            '.bf-scene-4',
            { opacity: 0, filter: 'blur(7px)', duration: 1.05, ease: 'power2.inOut' },
            17.55
          );

        // ── SCENE 5: "kindly RSVP" + Coordinator & Website ──
        tl.fromTo(
          '.bf-s5-script',
          { clipPath: 'inset(0 100% 0 0)', opacity: 0, filter: 'blur(4px)' },
          { clipPath: 'inset(0 0% 0 0)', opacity: 1, filter: 'blur(0px)', duration: 0.95, ease: 'sine.inOut' },
          19.0
        )
          .fromTo(
            '.bf-s5-char',
            { opacity: 0, filter: 'blur(8px)', scale: 0.92 },
            {
              opacity: 1,
              filter: 'blur(0px)',
              scale: 1,
              duration: 0.72,
              stagger: { amount: 0.55, from: 'random' },
              ease: 'power2.out',
            },
            19.3
          )
          .fromTo(
            '.bf-s5-by',
            { opacity: 0, y: 8, filter: 'blur(4px)' },
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8, ease: 'power2.out' },
            19.85
          )
          .fromTo(
            '.bf-s5-contact',
            { opacity: 0, y: 8, filter: 'blur(4px)' },
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power2.out' },
            20.35
          )
          .fromTo(
            '.bf-s5-url',
            { opacity: 0, y: 6, filter: 'blur(3px)' },
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.85, ease: 'power2.out' },
            20.95
          )
          .to({}, { duration: 1.5 }, 22.5); // Hold until 24.0s

        tl.timeScale(speedRef.current);
        tlRef.current = tl;

        if (prefersReduced) {
          tl.seek(10.0).pause();
          onPlayStateChange(false);
        } else {
          tl.play(0);
          onPlayStateChange(true);
        }
      }, container);

      return () => {
        ctx.revert();
        tlRef.current = null;
      };
    }, [config, onPlayStateChange, onTimeUpdate]);

    useEffect(() => {
      tlRef.current?.timeScale(playbackSpeed);
    }, [playbackSpeed]);

    return (
      <div
        ref={rootRef}
        className="relative w-[360px] h-[640px] overflow-hidden rounded-[20px] shadow-[0_24px_60px_-15px_rgba(45,18,22,0.34)] border border-[#D8D1C7] bg-[#EAE6DF] select-none shrink-0"
      >
        {/* Pearl Cotton Paper Texture */}
        <PearlCottonPaperBg />

        {/* Resting Top-Center Pastel Pink Butterfly */}
        <div className="bf-butterfly-wrap perspective-stage absolute top-[44px] left-1/2 -translate-x-1/2 z-20 preserve-3d">
          <PastelMonarchButterfly />
        </div>

        {/* ════════════════════════════════════════════════════════════════
            SCENE 2: YOU'RE CORDIALLY INVITED
           ════════════════════════════════════════════════════════════════ */}
        <div className="bf-scene-2 absolute inset-0 z-10 flex flex-col items-center justify-center pt-[100px] px-8 text-center pointer-events-none">
          <p
            data-bf-split="introLine1"
            className="font-editorial text-[14px] tracking-[0.26em] text-[#6E1E2A] uppercase"
          >
            {renderSplitChars(config.introLine1, 'bf-s2-char')}
          </p>
          <p
            data-bf-split="introLine2"
            className="font-editorial text-[34px] font-normal tracking-[0.14em] text-[#59524C] uppercase mt-1.5"
          >
            {renderSplitChars(config.introLine2, 'bf-s2-char')}
          </p>
          <p
            data-bf-split="introLine3"
            className="font-editorial text-[15px] tracking-[0.26em] text-[#6E1E2A] uppercase mt-2"
          >
            {renderSplitChars(config.introLine3, 'bf-s2-char')}
          </p>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            SCENE 3: WE'RE GETTING MARRIED + COUPLE NAMES
           ════════════════════════════════════════════════════════════════ */}
        <div className="bf-scene-3 absolute inset-0 z-10 flex flex-col items-center justify-center pt-[96px] px-8 text-center pointer-events-none">
          <p
            data-bf-split="coupleTaglineTop"
            className="font-editorial text-[13px] tracking-[0.24em] text-[#6E1E2A] uppercase"
          >
            {renderSplitChars(config.coupleTaglineTop, 'bf-s3-char')}
          </p>
          <p
            data-bf-split="coupleTaglineBottom"
            className="font-editorial text-[14px] tracking-[0.26em] text-[#6E1E2A] uppercase mt-1"
          >
            {renderSplitChars(config.coupleTaglineBottom, 'bf-s3-char')}
          </p>

          <div className="relative w-full max-w-[260px] h-[146px] mt-4 flex items-center justify-center">
            {/* Giant Blush-Rose Ampersand */}
            <span
              className="bf-s3-amp font-editorial italic text-[142px] leading-none text-[#D8C1C3] select-none"
              aria-hidden="true"
            >
              &amp;
            </span>

            {/* Partner 1 (Top-Left Script) */}
            <span
              data-bf-bind="partnerOneName"
              className="bf-s3-name-1 absolute top-[6px] left-[16px] font-calligraphy text-[52px] leading-[1.05] text-[#47423D]"
            >
              {config.partnerOneName}
            </span>

            {/* Partner 2 (Bottom-Right Script) */}
            <span
              data-bf-bind="partnerTwoName"
              className="bf-s3-name-2 absolute bottom-[10px] right-[18px] font-calligraphy text-[52px] leading-[1.05] text-[#47423D]"
            >
              {config.partnerTwoName}
            </span>
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            SCENE 4: SAVE THE DATE + DATE, TIME, VENUE
           ════════════════════════════════════════════════════════════════ */}
        <div className="bf-scene-4 absolute inset-0 z-10 flex flex-col items-center justify-center pt-[124px] px-8 text-center pointer-events-none">
          <div className="relative w-[170px] h-[138px] font-calligraphy text-[#6E1E2A] leading-none">
            <span
              data-bf-bind="saveWord1"
              className="bf-s4-word-1 absolute top-0 left-[12px] text-[56px]"
            >
              {config.saveWord1}
            </span>
            <span
              data-bf-bind="saveWord2"
              className="bf-s4-word-2 absolute top-[46px] left-[58px] text-[44px]"
            >
              {config.saveWord2}
            </span>
            <span
              data-bf-bind="saveWord3"
              className="bf-s4-word-3 absolute top-[76px] left-[40px] text-[56px]"
            >
              {config.saveWord3}
            </span>
          </div>

          <p
            data-bf-bind="eventDate"
            className="bf-s4-date font-editorial text-[21px] tracking-[0.14em] text-[#665F58] uppercase mt-6"
          >
            {config.eventDate}
          </p>

          <p
            data-bf-bind="eventTime"
            className="bf-s4-time font-editorial text-[12px] tracking-[0.14em] text-[#787068] uppercase mt-6"
          >
            {config.eventTime}
          </p>

          <p
            data-bf-bind="venueName"
            className="bf-s4-venue font-editorial text-[17px] text-[#665F58] mt-1.5"
          >
            {config.venueName}
          </p>

          <p
            data-bf-bind="venueAddress"
            className="bf-s4-addr font-editorial text-[11px] tracking-[0.16em] text-[#6E675F] uppercase mt-1.5"
          >
            {config.venueAddress}
          </p>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            SCENE 5: KINDLY RSVP + CONTACT & WEBSITE
           ════════════════════════════════════════════════════════════════ */}
        <div className="bf-scene-5 absolute inset-0 z-10 flex flex-col items-center justify-center pt-[128px] px-8 text-center pointer-events-none">
          <div className="relative flex flex-col items-center">
            <span
              data-bf-bind="rsvpScript"
              className="bf-s5-script font-calligraphy text-[44px] leading-none text-[#6E1E2A] -mb-3 relative z-10"
            >
              {config.rsvpScript}
            </span>
            <h2
              data-bf-split="rsvpHeading"
              className="font-editorial text-[42px] font-normal tracking-[0.22em] text-[#6E1E2A] uppercase leading-none"
            >
              {renderSplitChars(config.rsvpHeading, 'bf-s5-char')}
            </h2>
          </div>

          <p
            data-bf-bind="rsvpByLine"
            className="bf-s5-by font-editorial text-[14px] tracking-[0.18em] text-[#6D665E] uppercase mt-5"
          >
            {config.rsvpByLine}
          </p>

          <div className="bf-s5-contact mt-6 space-y-1 text-[#665F58]">
            <p
              data-bf-bind="rsvpContactName"
              className="font-editorial text-[15px] tracking-[0.14em] uppercase"
            >
              {config.rsvpContactName}
            </p>
            <p
              data-bf-bind="rsvpContactAction"
              className="font-editorial text-[15px] tracking-[0.14em] uppercase"
            >
              {config.rsvpContactAction}
            </p>
            <p
              data-bf-bind="rsvpContactPhone"
              className="font-editorial text-[15px] tracking-[0.14em] uppercase"
            >
              {config.rsvpContactPhone}
            </p>
          </div>

          <p
            data-bf-bind="weddingWebsite"
            className="bf-s5-url font-editorial text-[11px] tracking-[0.22em] text-[#6E1E2A] uppercase mt-11"
          >
            {config.weddingWebsite}
          </p>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            SCENE 1: 4-FLAP BLIND-EMBOSSED BURGUNDY ENVELOPE OVERLAY
           ════════════════════════════════════════════════════════════════ */}
        <div className="perspective-stage absolute inset-0 z-30 pointer-events-none preserve-3d">
          <div className="bf-flap-bottom absolute bottom-0 left-0 right-0 h-[320px] backface-hidden">
            <EmbossedBurgundyFlap side="bottom" />
          </div>
          <div className="bf-flap-top absolute top-0 left-0 right-0 h-[320px] backface-hidden">
            <EmbossedBurgundyFlap side="top" />
          </div>
          <div className="bf-flap-left absolute top-0 left-0 w-[210px] h-full backface-hidden">
            <EmbossedBurgundyFlap side="left" />
          </div>
          <div className="bf-flap-right absolute top-0 right-0 w-[220px] h-full backface-hidden">
            <EmbossedBurgundyFlap side="right" />
          </div>
        </div>
      </div>
    );
  }
);

ButterflyStage.displayName = 'ButterflyStage';
