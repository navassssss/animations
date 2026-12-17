import { InvitationConfig } from '../types/invitation';

const ANIMATED_SELECTORS = [
  '.envelope-card',
  '.lace-flap-left',
  '.lace-flap-right',
  '.ribbon-bow',
  '.ribbon-band',
  '.top-flap',
  '.bottom-pocket',
  '.scene-1-wrap',
  '.arch-frame-layer',
  '.scene-2',
  '.scene-3',
  '.scene-4',
  '.scene-5',
  '.s2-arabic',
  '.s2-trans',
  '.s2-wreath',
  '.s2-monogram',
  '.s2-names',
  '.s2-divider',
  '.s2-date',
  '.s3-arabic',
  '.s3-trans',
  '.s3-hosts',
  '.s3-lead',
  '.s3-groom',
  '.s3-rings',
  '.s3-bride',
  '.s4-arabic',
  '.s4-title',
  '.s4-row-1',
  '.s4-row-2',
  '.s4-row-3',
  '.s4-couple-arch',
  '.s5-arabic',
  '.s5-trans',
  '.s5-regards-label',
  '.s5-regards-lines',
  '.s5-monogram',
];

export function buildJsConfigSnippet(config: InvitationConfig): string {
  return `const invitationData = ${JSON.stringify(config, null, 2)};`;
}

export function buildStandaloneHtml(
  config: InvitationConfig,
  stageElement: HTMLDivElement | null
): string {
  let stageMarkup = '';

  if (stageElement) {
    const clone = stageElement.cloneNode(true) as HTMLDivElement;
    // Reset GSAP inline transform/opacity styles on animated targets while keeping static styles
    ANIMATED_SELECTORS.forEach((selector) => {
      clone.querySelectorAll(selector).forEach((el) => {
        el.removeAttribute('style');
      });
    });
    clone.id = 'invitation-stage';
    stageMarkup = clone.outerHTML;
  } else {
    stageMarkup =
      '<div id="invitation-stage" class="relative w-[360px] h-[640px] overflow-hidden rounded-[20px] bg-[#EAE0CE]"></div>';
  }

  const jsVars = buildJsConfigSnippet(config);

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${config.groomFirstName} & ${config.brideFirstName} — Wedding Invitation</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Great+Vibes&display=swap"
      rel="stylesheet"
    />
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
    <style>
      body {
        margin: 0;
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 16px;
        background: #f2ede5;
        font-family: "Cormorant Garamond", Georgia, serif;
      }
      .font-editorial { font-family: "Cormorant Garamond", Georgia, serif; }
      .font-calligraphy { font-family: "Great Vibes", cursive; }
      .font-arabic { font-family: "Amiri", Georgia, serif; }
      .perspective-stage { perspective: 1400px; }
      .preserve-3d { transform-style: preserve-3d; }
      .backface-hidden { backface-visibility: hidden; }
    </style>
  </head>
  <body>
    ${stageMarkup}

    <button
      id="replay-btn"
      type="button"
      style="padding: 8px 18px; border-radius: 8px; border: 1px solid #C8B79D; background: #FFFDF8; color: #5C3F20; font-size: 14px; font-weight: 600; cursor: pointer;"
    >
      Replay Invitation
    </button>

    <script>
      // 1. Dynamic JavaScript Variables
      ${jsVars}

      // 2. Hydrate DOM Elements from JavaScript Variables
      document.querySelectorAll('[data-bind]').forEach((el) => {
        const key = el.getAttribute('data-bind');
        if (key && Object.prototype.hasOwnProperty.call(invitationData, key)) {
          el.textContent = invitationData[key];
        }
      });
      document.querySelectorAll('[data-monogram="first"]').forEach((el) => {
        el.textContent = (invitationData.monogramFirst || 'C').trim().charAt(0).toUpperCase();
      });
      document.querySelectorAll('[data-monogram="second"]').forEach((el) => {
        el.textContent = (invitationData.monogramSecond || 'R').trim().charAt(0).toUpperCase();
      });

      // 3. GSAP Master Timeline (00:00 -> 00:43)
      function createInvitationTimeline() {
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
        gsap.set('.s2-arabic, .s2-names, .s2-date, .s3-arabic, .s3-groom, .s3-bride, .s4-arabic, .s4-title, .s5-regards-lines', { clipPath: 'inset(0 100% 0 0)', opacity: 0 });
        gsap.set('.s2-wreath', { clipPath: 'circle(0% at 50% 88%)', opacity: 0, scale: 0.9 });
        gsap.set('.s2-divider', { scaleX: 0, opacity: 0 });
        gsap.set('.s2-trans, .s2-monogram, .s3-trans, .s3-hosts, .s3-lead, .s3-rings, .s4-row-1, .s4-row-2, .s4-row-3, .s4-couple-arch, .s5-arabic, .s5-trans, .s5-regards-label, .s5-monogram', { opacity: 0 });

        const tl = gsap.timeline();

        tl.to('.ribbon-bow', { scaleX: 0.28, scaleY: 0.72, opacity: 0, filter: 'blur(6px)', duration: 1.4, ease: 'power2.inOut' }, 1.2)
          .to('.ribbon-band', { scaleX: 1.24, opacity: 0, filter: 'blur(4px)', duration: 1.3, ease: 'power2.inOut' }, 1.8)
          .to('.lace-flap-left', { rotateY: -116, x: -16, opacity: 0.08, duration: 2.8, ease: 'power3.inOut' }, 2.8)
          .to('.lace-flap-right', { rotateY: 116, x: 16, opacity: 0.08, duration: 2.8, ease: 'power3.inOut' }, 2.8)
          .to('.envelope-card', { rotation: 0, scale: 1.44, duration: 3.1, ease: 'power2.inOut' }, 5.4)
          .to('.top-flap', { y: -250, rotateX: 48, opacity: 0, duration: 2.2, ease: 'power2.in' }, 5.9)
          .to('.bottom-pocket', { y: 230, opacity: 0, duration: 2.2, ease: 'power2.in' }, 5.9)
          .to('.arch-frame-layer', { opacity: 1, scale: 1, duration: 1.3, ease: 'power2.out' }, 7.9)
          .to('.scene-1-wrap', { opacity: 0, duration: 0.85, ease: 'power2.inOut' }, 8.2)
          .fromTo('.s2-arabic', { clipPath: 'inset(0 100% 0 0)', opacity: 0, filter: 'blur(4px)', y: 6 }, { clipPath: 'inset(0 0% 0 0)', opacity: 1, filter: 'blur(0px)', y: 0, duration: 1.35, ease: 'power2.out' }, 9.2)
          .fromTo('.s2-trans', { opacity: 0, y: 6, filter: 'blur(3px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.95, ease: 'power2.out' }, 10.3)
          .fromTo('.s2-wreath', { clipPath: 'circle(0% at 50% 88%)', opacity: 0, scale: 0.9 }, { clipPath: 'circle(90% at 50% 88%)', opacity: 1, scale: 1, duration: 1.4, ease: 'power3.out' }, 10.9)
          .fromTo('.s2-monogram', { opacity: 0, scale: 0.84, filter: 'blur(3px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.0, ease: 'power3.out' }, 11.5)
          .fromTo('.s2-names', { clipPath: 'inset(0 100% 0 0)', opacity: 0 }, { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 1.3, ease: 'sine.inOut' }, 12.4)
          .fromTo('.s2-divider', { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.9, ease: 'power2.out' }, 13.1)
          .fromTo('.s2-date', { clipPath: 'inset(0 100% 0 0)', opacity: 0 }, { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 1.15, ease: 'sine.inOut' }, 13.7)
          .to('.scene-2', { opacity: 0, filter: 'blur(5px)', duration: 1.05, ease: 'power2.inOut' }, 15.6)
          .fromTo('.s3-arabic', { clipPath: 'inset(0 100% 0 0)', opacity: 0, filter: 'blur(4px)' }, { clipPath: 'inset(0 0% 0 0)', opacity: 1, filter: 'blur(0px)', duration: 1.4, ease: 'power2.out' }, 16.8)
          .fromTo('.s3-trans', { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 1.0, ease: 'power2.out' }, 18.1)
          .fromTo('.s3-hosts', { opacity: 0, y: 8, filter: 'blur(3px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.0, ease: 'power2.out' }, 19.1)
          .fromTo('.s3-lead', { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.95, ease: 'power2.out' }, 19.7)
          .fromTo('.s3-groom', { clipPath: 'inset(0 100% 0 0)', opacity: 0 }, { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 1.1, ease: 'sine.inOut' }, 20.4)
          .fromTo('.s3-rings', { opacity: 0, scale: 0.72, filter: 'blur(3px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.95, ease: 'back.out(1.3)' }, 21.1)
          .fromTo('.s3-bride', { clipPath: 'inset(0 100% 0 0)', opacity: 0 }, { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 1.1, ease: 'sine.inOut' }, 21.7)
          .to('.scene-3', { opacity: 0, filter: 'blur(6px)', duration: 1.15, ease: 'power2.inOut' }, 25.0)
          .fromTo('.s4-arabic', { clipPath: 'inset(0 100% 0 0)', opacity: 0, filter: 'blur(3px)' }, { clipPath: 'inset(0 0% 0 0)', opacity: 1, filter: 'blur(0px)', duration: 1.0, ease: 'power2.out' }, 26.4)
          .fromTo('.s4-title', { clipPath: 'inset(0 100% 0 0)', opacity: 0 }, { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 1.15, ease: 'sine.inOut' }, 27.2)
          .fromTo('.s4-row-1', { opacity: 0, y: 10, filter: 'blur(4px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power2.out' }, 28.0)
          .fromTo('.s4-row-2', { opacity: 0, y: 10, filter: 'blur(4px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power2.out' }, 28.8)
          .fromTo('.s4-row-3', { opacity: 0, y: 10, filter: 'blur(4px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power2.out' }, 29.6)
          .fromTo('.s4-couple-arch', { opacity: 0, y: 18, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 1.5, ease: 'power3.out' }, 30.4)
          .to('.scene-4', { opacity: 0, filter: 'blur(6px)', duration: 1.15, ease: 'power2.inOut' }, 34.2)
          .fromTo('.s5-arabic', { opacity: 0, filter: 'blur(5px)', scale: 0.97 }, { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 1.4, ease: 'power2.out' }, 35.5)
          .fromTo('.s5-trans', { opacity: 0, y: 8, filter: 'blur(3px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, ease: 'power2.out' }, 36.9)
          .fromTo('.s5-regards-label', { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 38.3)
          .fromTo('.s5-regards-lines', { clipPath: 'inset(0 100% 0 0)', opacity: 0 }, { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 1.3, ease: 'sine.inOut' }, 38.9)
          .fromTo('.s5-monogram', { opacity: 0, scale: 0.84, filter: 'blur(6px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.4, ease: 'power3.out' }, 40.1);

        return tl;
      }

      let masterTimeline = createInvitationTimeline();
      document.getElementById('replay-btn').addEventListener('click', () => {
        masterTimeline.restart();
      });
    </script>
  </body>
</html>`;
}

const BUTTERFLY_ANIMATED_SELECTORS = [
  '.bf-flap-left',
  '.bf-flap-right',
  '.bf-flap-top',
  '.bf-flap-bottom',
  '.bf-butterfly-wrap',
  '.bf-wing-left',
  '.bf-wing-right',
  '.bf-shadow',
  '.bf-scene-2',
  '.bf-scene-3',
  '.bf-scene-4',
  '.bf-scene-5',
  '.bf-s2-char',
  '.bf-s3-char',
  '.bf-s5-char',
  '.bf-s3-amp',
  '.bf-s3-name-1',
  '.bf-s3-name-2',
  '.bf-s4-word-1',
  '.bf-s4-word-2',
  '.bf-s4-word-3',
  '.bf-s4-date',
  '.bf-s4-time',
  '.bf-s4-venue',
  '.bf-s4-addr',
  '.bf-s5-script',
  '.bf-s5-by',
  '.bf-s5-contact',
  '.bf-s5-url',
];

export function buildButterflyJsConfigSnippet(config: Record<string, string>): string {
  return `const invitationData = ${JSON.stringify(config, null, 2)};`;
}

export function buildButterflyStandaloneHtml(
  config: {
    partnerOneName: string;
    partnerTwoName: string;
    [key: string]: string;
  },
  stageElement: HTMLDivElement | null
): string {
  let stageMarkup = '';

  if (stageElement) {
    const clone = stageElement.cloneNode(true) as HTMLDivElement;
    BUTTERFLY_ANIMATED_SELECTORS.forEach((selector) => {
      clone.querySelectorAll(selector).forEach((el) => {
        el.removeAttribute('style');
      });
    });
    clone.id = 'butterfly-invitation-stage';
    stageMarkup = clone.outerHTML;
  } else {
    stageMarkup =
      '<div id="butterfly-invitation-stage" class="relative w-[360px] h-[640px] overflow-hidden rounded-[20px] bg-[#EAE6DF]"></div>';
  }

  const jsVars = buildButterflyJsConfigSnippet(config);

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${config.partnerOneName} & ${config.partnerTwoName} — Wedding Invitation</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Great+Vibes&display=swap"
      rel="stylesheet"
    />
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
    <style>
      body {
        margin: 0;
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 16px;
        background: #f2ede5;
        font-family: "Cormorant Garamond", Georgia, serif;
      }
      .font-editorial { font-family: "Cormorant Garamond", Georgia, serif; }
      .font-calligraphy { font-family: "Great Vibes", cursive; }
      .perspective-stage { perspective: 1400px; }
      .preserve-3d { transform-style: preserve-3d; }
      .backface-hidden { backface-visibility: hidden; }
    </style>
  </head>
  <body>
    ${stageMarkup}

    <button
      id="replay-btn"
      type="button"
      style="padding: 8px 18px; border-radius: 8px; border: 1px solid #C8B79D; background: #FFFDF8; color: #6E1E2A; font-size: 14px; font-weight: 600; cursor: pointer;"
    >
      Replay Invitation
    </button>

    <script>
      // 1. Dynamic JavaScript Variables
      ${jsVars}

      // 2. Hydrate Text & Character-Split Nodes from JavaScript Variables
      document.querySelectorAll('[data-bf-bind]').forEach((el) => {
        const key = el.getAttribute('data-bf-bind');
        if (key && Object.prototype.hasOwnProperty.call(invitationData, key)) {
          el.textContent = invitationData[key];
        }
      });

      document.querySelectorAll('[data-bf-split]').forEach((el) => {
        const key = el.getAttribute('data-bf-split');
        if (!key || !Object.prototype.hasOwnProperty.call(invitationData, key)) return;
        const firstSpan = el.querySelector('span');
        const charClass = firstSpan ? firstSpan.className : 'bf-s2-char inline-block';
        el.innerHTML = '';
        Array.from(invitationData[key]).forEach((ch) => {
          const s = document.createElement('span');
          s.className = charClass;
          if (ch === ' ') s.style.whiteSpace = 'pre';
          s.textContent = ch;
          el.appendChild(s);
        });
      });

      // 3. GSAP Master Timeline (00:00 -> 00:24)
      function createButterflyTimeline() {
        gsap.set('.bf-flap-left', { rotateY: 0, x: 0, opacity: 1, transformOrigin: 'left center' });
        gsap.set('.bf-flap-right', { rotateY: 0, x: 0, opacity: 1, transformOrigin: 'right center' });
        gsap.set('.bf-flap-top', { rotateX: 0, y: 0, opacity: 1, transformOrigin: 'top center' });
        gsap.set('.bf-flap-bottom', { rotateX: 0, y: 0, opacity: 1, transformOrigin: 'bottom center' });
        gsap.set('.bf-butterfly-wrap', { y: 132, scale: 0.44, rotateY: -36, rotation: -6, opacity: 0 });
        gsap.set('.bf-wing-left, .bf-wing-right', { scaleX: 0.45 });
        gsap.set('.bf-shadow', { opacity: 0, scale: 0.75 });
        gsap.set('.bf-scene-2, .bf-scene-3, .bf-scene-4, .bf-scene-5', { opacity: 1, filter: 'blur(0px)' });
        gsap.set('.bf-s2-char, .bf-s3-char, .bf-s5-char', { opacity: 0, filter: 'blur(8px)', scale: 0.92 });
        gsap.set('.bf-s3-amp', { opacity: 0, scale: 0.86, filter: 'blur(5px)' });
        gsap.set('.bf-s3-name-1, .bf-s3-name-2, .bf-s4-word-1, .bf-s4-word-2, .bf-s4-word-3, .bf-s5-script', { clipPath: 'inset(0 100% 0 0)', opacity: 0, filter: 'blur(4px)' });
        gsap.set('.bf-s4-date, .bf-s4-time, .bf-s4-venue, .bf-s4-addr, .bf-s5-by, .bf-s5-contact, .bf-s5-url', { opacity: 0, y: 8, filter: 'blur(4px)' });

        const tl = gsap.timeline();

        tl.to('.bf-flap-right', { rotateY: 122, x: 96, opacity: 0, duration: 1.7, ease: 'power3.inOut' }, 0.7)
          .to('.bf-flap-left', { rotateY: -122, x: -96, opacity: 0, duration: 1.7, ease: 'power3.inOut' }, 0.75)
          .to('.bf-flap-top', { rotateX: 118, y: -90, opacity: 0, duration: 1.65, ease: 'power3.inOut' }, 0.9)
          .to('.bf-flap-bottom', { rotateX: -118, y: 90, opacity: 0, duration: 1.65, ease: 'power3.inOut' }, 0.95)
          .to('.bf-butterfly-wrap', { y: 0, scale: 1, rotateY: 0, rotation: 0, opacity: 1, duration: 1.85, ease: 'power2.out' }, 1.5)
          .to('.bf-wing-left, .bf-wing-right', { scaleX: 1, duration: 0.34, ease: 'sine.inOut' }, 1.55)
          .to('.bf-wing-left, .bf-wing-right', { scaleX: 0.28, duration: 0.28, ease: 'sine.inOut' }, 1.89)
          .to('.bf-wing-left, .bf-wing-right', { scaleX: 1, duration: 0.34, ease: 'sine.inOut' }, 2.17)
          .to('.bf-wing-left, .bf-wing-right', { scaleX: 0.42, duration: 0.28, ease: 'sine.inOut' }, 2.51)
          .to('.bf-wing-left, .bf-wing-right', { scaleX: 1, duration: 0.48, ease: 'power2.out' }, 2.79)
          .to('.bf-shadow', { opacity: 0.34, scale: 1, duration: 0.85, ease: 'power2.out' }, 2.55)
          .fromTo('.bf-s2-char', { opacity: 0, filter: 'blur(8px)', scale: 0.92 }, { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 0.72, stagger: { amount: 0.95, from: 'random' }, ease: 'power2.out' }, 3.5)
          .to('.bf-s2-char', { opacity: 0, filter: 'blur(8px)', duration: 0.58, stagger: { amount: 0.65, from: 'random' }, ease: 'power2.in' }, 5.8)
          .fromTo('.bf-s3-char', { opacity: 0, filter: 'blur(8px)', scale: 0.92 }, { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 0.7, stagger: { amount: 0.85, from: 'random' }, ease: 'power2.out' }, 7.3)
          .fromTo('.bf-s3-amp', { opacity: 0, scale: 0.86, filter: 'blur(5px)' }, { opacity: 0.88, scale: 1, filter: 'blur(0px)', duration: 1.2, ease: 'power2.out' }, 8.2)
          .fromTo('.bf-s3-name-1', { clipPath: 'inset(0 100% 0 0)', opacity: 0, filter: 'blur(4px)' }, { clipPath: 'inset(0 0% 0 0)', opacity: 1, filter: 'blur(0px)', duration: 1.15, ease: 'sine.inOut' }, 8.45)
          .fromTo('.bf-s3-name-2', { clipPath: 'inset(0 100% 0 0)', opacity: 0, filter: 'blur(4px)' }, { clipPath: 'inset(0 0% 0 0)', opacity: 1, filter: 'blur(0px)', duration: 1.15, ease: 'sine.inOut' }, 8.95)
          .to('.bf-scene-3', { opacity: 0, filter: 'blur(7px)', duration: 1.05, ease: 'power2.inOut' }, 11.65)
          .fromTo('.bf-s4-word-1', { clipPath: 'inset(0 100% 0 0)', opacity: 0, filter: 'blur(4px)', y: 6 }, { clipPath: 'inset(0 0% 0 0)', opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.95, ease: 'sine.inOut' }, 13.0)
          .fromTo('.bf-s4-word-2', { clipPath: 'inset(0 100% 0 0)', opacity: 0, filter: 'blur(4px)', y: 6 }, { clipPath: 'inset(0 0% 0 0)', opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.75, ease: 'sine.inOut' }, 13.35)
          .fromTo('.bf-s4-word-3', { clipPath: 'inset(0 100% 0 0)', opacity: 0, filter: 'blur(4px)', y: 6 }, { clipPath: 'inset(0 0% 0 0)', opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.95, ease: 'sine.inOut' }, 13.7)
          .fromTo('.bf-s4-date', { opacity: 0, y: 8, filter: 'blur(4px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power2.out' }, 14.15)
          .fromTo('.bf-s4-time', { opacity: 0, y: 8, filter: 'blur(4px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.85, ease: 'power2.out' }, 14.6)
          .fromTo('.bf-s4-venue', { opacity: 0, y: 8, filter: 'blur(4px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.85, ease: 'power2.out' }, 14.95)
          .fromTo('.bf-s4-addr', { opacity: 0, y: 8, filter: 'blur(4px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.85, ease: 'power2.out' }, 15.25)
          .to('.bf-scene-4', { opacity: 0, filter: 'blur(7px)', duration: 1.05, ease: 'power2.inOut' }, 17.55)
          .fromTo('.bf-s5-script', { clipPath: 'inset(0 100% 0 0)', opacity: 0, filter: 'blur(4px)' }, { clipPath: 'inset(0 0% 0 0)', opacity: 1, filter: 'blur(0px)', duration: 0.95, ease: 'sine.inOut' }, 19.0)
          .fromTo('.bf-s5-char', { opacity: 0, filter: 'blur(8px)', scale: 0.92 }, { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 0.72, stagger: { amount: 0.55, from: 'random' }, ease: 'power2.out' }, 19.3)
          .fromTo('.bf-s5-by', { opacity: 0, y: 8, filter: 'blur(4px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8, ease: 'power2.out' }, 19.85)
          .fromTo('.bf-s5-contact', { opacity: 0, y: 8, filter: 'blur(4px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power2.out' }, 20.35)
          .fromTo('.bf-s5-url', { opacity: 0, y: 6, filter: 'blur(3px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.85, ease: 'power2.out' }, 20.95);

        return tl;
      }

      let masterTimeline = createButterflyTimeline();
      document.getElementById('replay-btn').addEventListener('click', () => {
        masterTimeline.restart();
      });
    </script>
  </body>
</html>`;
}
