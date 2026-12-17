import React, { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';
import gsap from 'gsap';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { InvitationConfig, TOTAL_DURATION_SEC } from '../types/invitation';
import {
  CoupleFloralArchSvg,
  DiamondBotanicalMonogram,
  InterlockedRingsSvg,
  IntertwinedMonogram,
  LaserCutLaceFlap,
  LaurelDividerSvg,
  LaurelWreathSvg,
  MughalArchLaceFrame,
  SatinRibbonAndBow,
  SilkAndBabysBreathBg,
  SquareSurahRumCalligraphy,
} from './LaceAndOrnaments';

export interface InvitationStageHandle {
  play: () => void;
  pause: () => void;
  restart: () => void;
  seek: (timeSec: number) => void;
  setSpeed: (rate: number) => void;
  getStageElement: () => HTMLDivElement | null;
}

interface InvitationStageProps {
  config: InvitationConfig;
  playbackSpeed: number;
  onTimeUpdate: (timeSec: number) => void;
  onPlayStateChange: (isPlaying: boolean) => void;
}

export const InvitationStage = forwardRef<InvitationStageHandle, InvitationStageProps>(
  ({ config, playbackSpeed, onTimeUpdate, onPlayStateChange }, ref) => {
    const rootRef = useRef<HTMLDivElement>(null);
    const tlRef = useRef<gsap.core.Timeline | null>(null);
    const speedRef = useRef(playbackSpeed);
    speedRef.current = playbackSpeed;

    useImperativeHandle(ref, () => ({
      play: () => {
        const tl = tlRef.current;
        if (!tl) return;
        if (tl.time() >= TOTAL_DURATION_SEC - 0.05) {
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
        tl.seek(Math.max(0, Math.min(TOTAL_DURATION_SEC, timeSec)), false);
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
        // Respect reduced motion preference cleanly
        const prefersReduced =
          typeof window !== 'undefined' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // Initial resting states
        gsap.set('.envelope-card', { rotation: -2.4, scale: 1, transformOrigin: '50% 50%' });
        gsap.set('.lace-flap-left', { rotateY: 0, x: 0, opacity: 1, transformOrigin: 'left center' });
        gsap.set('.lace-flap-right', { rotateY: 0, x: 0, opacity: 1, transformOrigin: 'right center' });
        gsap.set('.ribbon-bow', { scaleX: 1, scaleY: 1, opacity: 1 });
        gsap.set('.ribbon-band', { scaleX: 1, opacity: 1 });
        gsap.set('.top-flap', { y: 0, rotateX: 0, opacity: 1, transformOrigin: 'top center' });
        gsap.set('.bottom-pocket', { y: 0, opacity: 1 });
        gsap.set('.scene-1-wrap', { opacity: 1 });
        gsap.set('.arch-frame-layer', { opacity: 0, scale: 0.96 });

        gsap.set('.scene-2, .scene-3, .scene-4, .scene-5', { opacity: 1, filter: 'blur(0px)' });
        gsap.set(
          '.s2-arabic, .s2-names, .s2-date, .s3-arabic, .s3-groom, .s3-bride, .s4-arabic, .s4-title, .s5-regards-lines',
          { clipPath: 'inset(0 100% 0 0)', opacity: 0 }
        );
        gsap.set('.s2-wreath', { clipPath: 'circle(0% at 50% 88%)', opacity: 0, scale: 0.9 });
        gsap.set('.s2-divider', { scaleX: 0, opacity: 0 });
        gsap.set(
          '.s2-trans, .s2-monogram, .s3-trans, .s3-hosts, .s3-lead, .s3-rings, .s4-row-1, .s4-row-2, .s4-row-3, .s4-couple-arch, .s5-arabic, .s5-trans, .s5-regards-label, .s5-monogram',
          { opacity: 0 }
        );

        const tl = gsap.timeline({
          onUpdate: () => {
            onTimeUpdate(tl.time());
          },
          onComplete: () => {
            onPlayStateChange(false);
          },
        });

        // ── SCENE 1: Closed Envelope → Ribbon Untie → Lace Gates Open → Zoom Dolly ──
        tl.to(
          '.ribbon-bow',
          {
            scaleX: 0.28,
            scaleY: 0.72,
            opacity: 0,
            filter: 'blur(6px)',
            duration: 1.4,
            ease: 'power2.inOut',
          },
          1.2
        )
          .to(
            '.ribbon-band',
            {
              scaleX: 1.24,
              opacity: 0,
              filter: 'blur(4px)',
              duration: 1.3,
              ease: 'power2.inOut',
            },
            1.8
          )
          .to(
            '.lace-flap-left',
            { rotateY: -116, x: -16, opacity: 0.08, duration: 2.8, ease: 'power3.inOut' },
            2.8
          )
          .to(
            '.lace-flap-right',
            { rotateY: 116, x: 16, opacity: 0.08, duration: 2.8, ease: 'power3.inOut' },
            2.8
          )
          .to(
            '.envelope-card',
            { rotation: 0, scale: 1.44, duration: 3.1, ease: 'power2.inOut' },
            5.4
          )
          .to(
            '.top-flap',
            { y: -250, rotateX: 48, opacity: 0, duration: 2.2, ease: 'power2.in' },
            5.9
          )
          .to(
            '.bottom-pocket',
            { y: 230, opacity: 0, duration: 2.2, ease: 'power2.in' },
            5.9
          )
          .to(
            '.arch-frame-layer',
            { opacity: 1, scale: 1, duration: 1.3, ease: 'power2.out' },
            7.9
          )
          .to(
            '.scene-1-wrap',
            { opacity: 0, duration: 0.85, ease: 'power2.inOut' },
            8.2
          );

        // ── SCENE 2: Qur'an 78:8, Laurel Wreath, Monogram, Couple Names & Date ──
        tl.fromTo(
          '.s2-arabic',
          { clipPath: 'inset(0 100% 0 0)', opacity: 0, filter: 'blur(4px)', y: 6 },
          { clipPath: 'inset(0 0% 0 0)', opacity: 1, filter: 'blur(0px)', y: 0, duration: 1.35, ease: 'power2.out' },
          9.2
        )
          .fromTo(
            '.s2-trans',
            { opacity: 0, y: 6, filter: 'blur(3px)' },
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.95, ease: 'power2.out' },
            10.3
          )
          .fromTo(
            '.s2-wreath',
            { clipPath: 'circle(0% at 50% 88%)', opacity: 0, scale: 0.9 },
            { clipPath: 'circle(90% at 50% 88%)', opacity: 1, scale: 1, duration: 1.4, ease: 'power3.out' },
            10.9
          )
          .fromTo(
            '.s2-monogram',
            { opacity: 0, scale: 0.84, filter: 'blur(3px)' },
            { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.0, ease: 'power3.out' },
            11.5
          )
          .fromTo(
            '.s2-names',
            { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
            { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 1.3, ease: 'sine.inOut' },
            12.4
          )
          .fromTo(
            '.s2-divider',
            { scaleX: 0, opacity: 0 },
            { scaleX: 1, opacity: 1, duration: 0.9, ease: 'power2.out' },
            13.1
          )
          .fromTo(
            '.s2-date',
            { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
            { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 1.15, ease: 'sine.inOut' },
            13.7
          )
          .to(
            '.scene-2',
            { opacity: 0, filter: 'blur(5px)', duration: 1.05, ease: 'power2.inOut' },
            15.6
          );

        // ── SCENE 3: Bismillah & Formal Parental Invitation ──
        tl.fromTo(
          '.s3-arabic',
          { clipPath: 'inset(0 100% 0 0)', opacity: 0, filter: 'blur(4px)' },
          { clipPath: 'inset(0 0% 0 0)', opacity: 1, filter: 'blur(0px)', duration: 1.4, ease: 'power2.out' },
          16.8
        )
          .fromTo(
            '.s3-trans',
            { opacity: 0, y: 6 },
            { opacity: 1, y: 0, duration: 1.0, ease: 'power2.out' },
            18.1
          )
          .fromTo(
            '.s3-hosts',
            { opacity: 0, y: 8, filter: 'blur(3px)' },
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.0, ease: 'power2.out' },
            19.1
          )
          .fromTo(
            '.s3-lead',
            { opacity: 0, y: 6 },
            { opacity: 1, y: 0, duration: 0.95, ease: 'power2.out' },
            19.7
          )
          .fromTo(
            '.s3-groom',
            { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
            { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 1.1, ease: 'sine.inOut' },
            20.4
          )
          .fromTo(
            '.s3-rings',
            { opacity: 0, scale: 0.72, filter: 'blur(3px)' },
            { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.95, ease: 'back.out(1.3)' },
            21.1
          )
          .fromTo(
            '.s3-bride',
            { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
            { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 1.1, ease: 'sine.inOut' },
            21.7
          )
          .to(
            '.scene-3',
            { opacity: 0, filter: 'blur(6px)', duration: 1.15, ease: 'power2.inOut' },
            25.0
          );

        // ── SCENE 4: Insha'Allah, Event Title, Date/Time/Venue & Couple Arch ──
        tl.fromTo(
          '.s4-arabic',
          { clipPath: 'inset(0 100% 0 0)', opacity: 0, filter: 'blur(3px)' },
          { clipPath: 'inset(0 0% 0 0)', opacity: 1, filter: 'blur(0px)', duration: 1.0, ease: 'power2.out' },
          26.4
        )
          .fromTo(
            '.s4-title',
            { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
            { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 1.15, ease: 'sine.inOut' },
            27.2
          )
          .fromTo(
            '.s4-row-1',
            { opacity: 0, y: 10, filter: 'blur(4px)' },
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power2.out' },
            28.0
          )
          .fromTo(
            '.s4-row-2',
            { opacity: 0, y: 10, filter: 'blur(4px)' },
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power2.out' },
            28.8
          )
          .fromTo(
            '.s4-row-3',
            { opacity: 0, y: 10, filter: 'blur(4px)' },
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power2.out' },
            29.6
          )
          .fromTo(
            '.s4-couple-arch',
            { opacity: 0, y: 18, scale: 0.94 },
            { opacity: 1, y: 0, scale: 1, duration: 1.5, ease: 'power3.out' },
            30.4
          )
          .to(
            '.scene-4',
            { opacity: 0, filter: 'blur(6px)', duration: 1.15, ease: 'power2.inOut' },
            34.2
          );

        // ── SCENE 5: Surah Ar-Rum 30:21, Best Regards & Final Monogram ──
        tl.fromTo(
          '.s5-arabic',
          { opacity: 0, filter: 'blur(5px)', scale: 0.97 },
          { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 1.4, ease: 'power2.out' },
          35.5
        )
          .fromTo(
            '.s5-trans',
            { opacity: 0, y: 8, filter: 'blur(3px)' },
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, ease: 'power2.out' },
            36.9
          )
          .fromTo(
            '.s5-regards-label',
            { opacity: 0, y: 6 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
            38.3
          )
          .fromTo(
            '.s5-regards-lines',
            { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
            { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 1.3, ease: 'sine.inOut' },
            38.9
          )
          .fromTo(
            '.s5-monogram',
            { opacity: 0, scale: 0.84, filter: 'blur(6px)' },
            { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.4, ease: 'power3.out' },
            40.1
          )
          .to({}, { duration: 1.5 }, 41.5); // Hold until 43.0s

        tl.timeScale(speedRef.current);
        tlRef.current = tl;

        if (prefersReduced) {
          tl.seek(14.5).pause();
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
        className="relative w-[360px] h-[640px] overflow-hidden rounded-[20px] shadow-[0_24px_60px_-15px_rgba(45,32,16,0.32)] border border-[#DDD3C3] bg-[#EAE0CE] select-none shrink-0"
      >
        {/* ════════════════════════════════════════════════════════════════
            SCENE 1: CREAM SILK + ENVELOPE + LACE GATES + SATIN RIBBON BOW
           ════════════════════════════════════════════════════════════════ */}
        <div className="scene-1-wrap absolute inset-0 z-10 overflow-hidden">
          <SilkAndBabysBreathBg />

          {/* Tilted Envelope Container */}
          <div className="envelope-card perspective-stage absolute inset-0 flex items-center justify-center">
            <div className="relative w-[312px] h-[540px] rounded-[6px] bg-[#EFE5D5] shadow-[0_18px_36px_rgba(64,44,22,0.28)] preserve-3d overflow-hidden">
              {/* Inner Ivory Pocket Background */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, #F8F3E9 0%, #ECE1CF 78%, #E1D2BC 100%)',
                }}
              />

              {/* Bottom Trapezoid Pocket Flap */}
              <div className="bottom-pocket absolute bottom-0 left-0 right-0 h-[230px] pointer-events-none">
                <svg viewBox="0 0 312 230" className="w-full h-full" aria-hidden="true">
                  <path
                    d="M 0,230 L 0,130 L 76,22 Q 156,0 236,22 L 312,130 L 312,230 Z"
                    fill="#E7DAC6"
                    stroke="#D6C6AE"
                    strokeWidth="1"
                  />
                </svg>
              </div>

              {/* Top Triangular Envelope Flap with Diamond Botanical Monogram */}
              <div className="top-flap absolute top-0 left-0 right-0 h-[242px] z-10 pointer-events-none">
                <svg
                  viewBox="0 0 312 242"
                  className="w-full h-full"
                  style={{ filter: 'drop-shadow(0 6px 10px rgba(72, 50, 26, 0.16))' }}
                  aria-hidden="true"
                >
                  <path
                    d="M 0,0 L 312,0 L 312,110 L 182,226 Q 156,246 130,226 L 0,110 Z"
                    fill="#F2E9DA"
                    stroke="#DFD0B8"
                    strokeWidth="1"
                  />
                </svg>
                <div className="absolute top-[22px] left-1/2 -translate-x-1/2">
                  <DiamondBotanicalMonogram
                    first={config.monogramFirst}
                    second={config.monogramSecond}
                  />
                </div>
              </div>

              {/* Left & Right Laser-Cut Lace Gate Flaps */}
              <div className="lace-flap-left absolute top-0 left-0 w-[180px] h-full z-20 backface-hidden">
                <LaserCutLaceFlap side="left" />
              </div>
              <div className="lace-flap-right absolute top-0 right-0 w-[180px] h-full z-20 backface-hidden">
                <LaserCutLaceFlap side="right" />
              </div>

              {/* Satin Ribbon Band & Bow */}
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-30">
                <SatinRibbonAndBow />
              </div>
            </div>
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            PERSISTENT MUGHAL OGEE ARCH LASER-CUT FRAME (SCENES 2–5)
           ════════════════════════════════════════════════════════════════ */}
        <div className="arch-frame-layer absolute inset-0 z-20 pointer-events-none">
          <MughalArchLaceFrame />
        </div>

        {/* ════════════════════════════════════════════════════════════════
            SCENE 2: QUR'AN 78:8, WREATH, MONOGRAM, COUPLE NAMES & DATE
           ════════════════════════════════════════════════════════════════ */}
        <div className="scene-2 absolute inset-0 z-30 flex flex-col items-center pt-[106px] px-[52px] text-center pointer-events-none">
          <p
            dir="rtl"
            className="s2-arabic font-arabic text-[26px] leading-[1.4] text-[#5D4122]"
          >
            وَخَلَقْنَاكُمْ أَزْوَاجًا
          </p>

          <div className="s2-trans mt-2 space-y-0.5 text-[#6E502E]">
            <p className="font-editorial text-[15px] leading-tight">
              And we created you in pairs
            </p>
            <p className="font-editorial text-[12px] tracking-wide opacity-90">
              Qur&apos;an 78:8
            </p>
          </div>

          <div className="relative mt-4 flex items-center justify-center w-[150px] h-[136px]">
            <div className="s2-wreath">
              <LaurelWreathSvg />
            </div>
            <div className="s2-monogram absolute inset-0 flex items-center justify-center pb-2">
              <IntertwinedMonogram
                first={config.monogramFirst}
                second={config.monogramSecond}
                size={68}
              />
            </div>
          </div>

          <h2 className="s2-names font-calligraphy text-[33px] leading-[1.15] text-[#5C3F20] mt-5 whitespace-nowrap">
            <span data-bind="groomFirstName">{config.groomFirstName}</span> &amp;{' '}
            <span data-bind="brideFirstName">{config.brideFirstName}</span>
          </h2>

          <div className="s2-divider mt-1.5">
            <LaurelDividerSvg />
          </div>

          <p
            data-bind="eventDateFormatted"
            className="s2-date font-editorial text-[18px] font-medium tracking-[0.02em] text-[#5F4324] mt-3"
          >
            {config.eventDateFormatted}
          </p>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            SCENE 3: BISMILLAH & FORMAL PARENTAL INVITATION
           ════════════════════════════════════════════════════════════════ */}
        <div className="scene-3 absolute inset-0 z-30 flex flex-col items-center pt-[104px] px-[48px] text-center pointer-events-none">
          <p
            dir="rtl"
            className="s3-arabic font-arabic text-[22px] leading-[1.45] text-[#5D4122]"
          >
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>

          <p className="s3-trans font-editorial text-[12.5px] leading-[1.35] text-[#6E502E] mt-2 max-w-[230px]">
            In the name of Allah,
            <br />
            the most Beneficent, the most Merciful
          </p>

          <h3
            data-bind="hostParents"
            className="s3-hosts font-editorial text-[16px] font-semibold tracking-[0.04em] text-[#5A3D1F] mt-4"
          >
            {config.hostParents}
          </h3>

          <p
            data-bind="invitationLead"
            className="s3-lead font-editorial text-[12px] leading-[1.45] text-[#6C4F30] mt-1.5 max-w-[244px]"
          >
            {config.invitationLead}
          </p>

          <div className="s3-groom mt-5">
            <p className="font-calligraphy text-[30px] leading-[1.1] text-[#5B3E1F]">
              <span data-bind="groomFirstName">{config.groomFirstName}</span>{' '}
              <span data-bind="groomLastName">{config.groomLastName}</span>
            </p>
            <p
              data-bind="groomParentLine"
              className="font-editorial text-[12.5px] font-medium text-[#6C4F30] mt-0.5"
            >
              {config.groomParentLine}
            </p>
          </div>

          <div className="s3-rings my-2.5">
            <InterlockedRingsSvg />
          </div>

          <div className="s3-bride">
            <p className="font-calligraphy text-[30px] leading-[1.1] text-[#5B3E1F]">
              <span data-bind="brideFirstName">{config.brideFirstName}</span>{' '}
              <span data-bind="brideLastName">{config.brideLastName}</span>
            </p>
            <p
              data-bind="brideParentLine"
              className="font-editorial text-[12.5px] font-medium text-[#6C4F30] mt-0.5"
            >
              {config.brideParentLine}
            </p>
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            SCENE 4: INSHA'ALLAH, EVENT DETAILS & COUPLE FLORAL ARCH
           ════════════════════════════════════════════════════════════════ */}
        <div className="scene-4 absolute inset-0 z-30 flex flex-col items-center pt-[102px] px-[48px] text-center pointer-events-none">
          <p
            dir="rtl"
            className="s4-arabic font-arabic text-[22px] leading-[1.35] text-[#5D4122]"
          >
            إِنْ شَاءَ اللَّهُ
          </p>

          <h2
            data-bind="eventTitle"
            className="s4-title font-calligraphy text-[32px] leading-[1.15] text-[#5C3F20] mt-1"
          >
            {config.eventTitle}
          </h2>

          <div className="mt-4 space-y-3.5 text-[#5E4223]">
            <div className="s4-row-1 flex flex-col items-center">
              <Calendar className="w-[18px] h-[18px] text-[#6E502E] mb-1" strokeWidth={1.6} />
              <p
                data-bind="eventDay"
                className="font-editorial text-[13px] font-semibold tracking-[0.06em] uppercase leading-[1.3]"
              >
                {config.eventDay}
              </p>
              <p
                data-bind="eventDateLong"
                className="font-editorial text-[13.5px] font-medium tracking-[0.04em] uppercase leading-[1.3]"
              >
                {config.eventDateLong}
              </p>
            </div>

            <div className="s4-row-2 flex flex-col items-center">
              <Clock className="w-[18px] h-[18px] text-[#6E502E] mb-1" strokeWidth={1.6} />
              <p
                data-bind="eventTime"
                className="font-editorial text-[13.5px] font-medium tracking-[0.04em] uppercase"
              >
                {config.eventTime}
              </p>
            </div>

            <div className="s4-row-3 flex flex-col items-center">
              <MapPin className="w-[18px] h-[18px] text-[#6E502E] mb-1" strokeWidth={1.6} />
              <p
                data-bind="venueName"
                className="font-editorial text-[13.5px] font-semibold tracking-[0.04em] uppercase leading-[1.3]"
              >
                {config.venueName}
              </p>
              <p
                data-bind="venueCity"
                className="font-editorial text-[13px] font-medium tracking-[0.05em] uppercase leading-[1.3]"
              >
                {config.venueCity}
              </p>
            </div>
          </div>

          <div className="s4-couple-arch mt-auto mb-[36px]">
            <CoupleFloralArchSvg />
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            SCENE 5: SURAH AR-RUM 30:21, BEST REGARDS & CLOSING MONOGRAM
           ════════════════════════════════════════════════════════════════ */}
        <div className="scene-5 absolute inset-0 z-30 flex flex-col items-center pt-[130px] px-[54px] text-center pointer-events-none">
          <div className="s5-arabic">
            <SquareSurahRumCalligraphy />
          </div>

          <div className="s5-trans mt-4 space-y-1.5 text-[#5E4223]">
            <p className="font-editorial text-[13px] leading-[1.45] max-w-[235px]">
              And of His signs is, that He created for you, from yourselves, mates
              that you may find Tranquillity in them
            </p>
            <p className="font-editorial text-[13.5px] font-medium tracking-[0.02em]">
              Qur&apos;an Ar. Rum : 21
            </p>
          </div>

          <p className="s5-regards-label font-editorial text-[13px] font-bold tracking-[0.06em] uppercase text-[#563A1D] mt-6">
            BEST REGARDS FROM
          </p>

          <div className="s5-regards-lines font-calligraphy text-[23px] leading-[1.3] text-[#5F4324] mt-2">
            <p data-bind="regardsLine1">{config.regardsLine1}</p>
            <p data-bind="regardsLine2">{config.regardsLine2}</p>
          </div>

          <div className="s5-monogram mt-6">
            <IntertwinedMonogram
              first={config.monogramFirst}
              second={config.monogramSecond}
              size={76}
            />
          </div>
        </div>
      </div>
    );
  }
);

InvitationStage.displayName = 'InvitationStage';
