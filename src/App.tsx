import React, { useCallback, useRef, useState } from 'react';
import { Film, Pause, Play, RotateCcw } from 'lucide-react';
import { InvitationStage, InvitationStageHandle } from './components/InvitationStage';
import { ButterflyStage } from './components/ButterflyStage';
import { InspectorPanel, InspectorTab } from './components/InspectorPanel';
import { ButterflyInspectorPanel } from './components/ButterflyInspectorPanel';
import {
  DEFAULT_INVITATION_CONFIG,
  InvitationConfig,
  SCENE_MARKERS,
  TOTAL_DURATION_SEC,
} from './types/invitation';
import {
  BUTTERFLY_SCENE_MARKERS,
  BUTTERFLY_TOTAL_DURATION_SEC,
  ButterflyInvitationConfig,
  DEFAULT_BUTTERFLY_CONFIG,
} from './types/butterflyInvitation';
import {
  buildButterflyStandaloneHtml,
  buildStandaloneHtml,
} from './utils/generateStandaloneHtml';

type TemplateMode = 'butterfly' | 'lace-nikah';

export default function App() {
  const stageRef = useRef<InvitationStageHandle>(null);
  const [templateMode, setTemplateMode] = useState<TemplateMode>('lace-nikah');
  const [laceConfig, setLaceConfig] = useState<InvitationConfig>(DEFAULT_INVITATION_CONFIG);
  const [butterflyConfig, setButterflyConfig] = useState<ButterflyInvitationConfig>(
    DEFAULT_BUTTERFLY_CONFIG
  );
  const [activeTab, setActiveTab] = useState<InspectorTab>('variables');
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTimeSec, setCurrentTimeSec] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [showReferenceVideo, setShowReferenceVideo] = useState(false);

  const totalDuration =
    templateMode === 'butterfly' ? BUTTERFLY_TOTAL_DURATION_SEC : TOTAL_DURATION_SEC;
  const sceneMarkers =
    templateMode === 'butterfly' ? BUTTERFLY_SCENE_MARKERS : SCENE_MARKERS;
  const referenceVideoSrc =
    templateMode === 'butterfly'
      ? '/assets/aistudio/53d59ba3f3438236056cf7f8a2012b3e_720w_496eff45.mp4'
      : '/assets/aistudio/4101340e1fcb86ce325e57d6f5e3251d_720w_f0b8b856.mp4';

  const handleTimeUpdate = useCallback((sec: number) => {
    setCurrentTimeSec(sec);
  }, []);

  const handlePlayStateChange = useCallback((playing: boolean) => {
    setIsPlaying(playing);
  }, []);

  const handleSwitchTemplate = (mode: TemplateMode) => {
    if (mode === templateMode) return;
    setCurrentTimeSec(0);
    setTemplateMode(mode);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    if (isPlaying) {
      stageRef.current?.pause();
    } else {
      stageRef.current?.play();
    }
  };

  const handleRestart = () => {
    stageRef.current?.restart();
  };

  const handleSeek = (sec: number) => {
    stageRef.current?.seek(sec);
  };

  const handleSpeedChange = (rate: number) => {
    setPlaybackSpeed(rate);
    stageRef.current?.setSpeed(rate);
  };

  const handleDownloadHtml = () => {
    const stageEl = stageRef.current?.getStageElement() ?? null;
    const html =
      templateMode === 'butterfly'
        ? buildButterflyStandaloneHtml(
            butterflyConfig as unknown as {
              partnerOneName: string;
              partnerTwoName: string;
              [key: string]: string;
            },
            stageEl
          )
        : buildStandaloneHtml(laceConfig, stageEl);

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const slug =
      templateMode === 'butterfly'
        ? `${butterflyConfig.partnerOneName}-${butterflyConfig.partnerTwoName}`
        : `${laceConfig.groomFirstName}-${laceConfig.brideFirstName}`;
    link.href = url;
    link.download = `${slug.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'wedding'}-invitation-gsap.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const formatTimecode = (sec: number) => {
    const whole = Math.floor(sec);
    const tenths = Math.floor((sec - whole) * 10);
    return `00:${String(whole).padStart(2, '0')}.${tenths}`;
  };

  const activeSceneId =
    [...sceneMarkers].reverse().find((s) => currentTimeSec >= s.timeSec)?.id ??
    sceneMarkers[0].id;

  const accentBg =
    templateMode === 'butterfly'
      ? 'bg-[#6E1E2A] hover:bg-[#55151F]'
      : 'bg-[#6D4E2E] hover:bg-[#583D22]';

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F2] text-[#1C1917]">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-[#F6F5F2]/95 backdrop-blur-sm border-b border-[#E6E1D8]">
        <div className="max-w-[1320px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#stage"
            className="font-editorial text-xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0"
          >
            Invitation Motion Studio
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#575049]">
            <button
              type="button"
              onClick={() => setActiveTab('variables')}
              className={`hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'variables' ? 'text-[#1C1917] underline underline-offset-4' : ''
              }`}
            >
              JS Variables
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('motion')}
              className={`hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'motion' ? 'text-[#1C1917] underline underline-offset-4' : ''
              }`}
            >
              Layers &amp; Easing
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('export')}
              className={`hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'export' ? 'text-[#1C1917] underline underline-offset-4' : ''
              }`}
            >
              HTML / GSAP Code
            </button>
            <button
              type="button"
              onClick={() => setShowReferenceVideo((prev) => !prev)}
              className={`hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showReferenceVideo ? 'text-[#6E1E2A] underline underline-offset-4' : ''
              }`}
            >
              Compare Reference
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleRestart}
              className={`px-4 py-2 text-xs font-medium text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${accentBg}`}
            >
              Replay Animation
            </button>
          </div>
        </div>
      </header>

      {/* Main Editorial Workspace */}
      <main id="stage" className="flex-1 max-w-[1320px] w-full mx-auto px-6 py-7">
        {/* Template Selector Strip */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-1 p-1 bg-[#EAE5DC] rounded-lg">
            <button
              type="button"
              onClick={() => handleSwitchTemplate('butterfly')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                templateMode === 'butterfly'
                  ? 'bg-white text-[#1C1917] shadow-sm'
                  : 'text-[#575049] hover:text-[#1C1917]'
              }`}
            >
              Burgundy Embossed &amp; Butterfly (24s)
            </button>
            <button
              type="button"
              onClick={() => handleSwitchTemplate('lace-nikah')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                templateMode === 'lace-nikah'
                  ? 'bg-white text-[#1C1917] shadow-sm'
                  : 'text-[#575049] hover:text-[#1C1917]'
              }`}
            >
              Ivory Laser-Cut Lace Nikah (43s)
            </button>
          </div>

          <p className="text-xs text-[#6B655E]">
            {templateMode === 'butterfly'
              ? '4-flap embossed envelope · 3D butterfly flight · character blur-staggers'
              : 'Satin bow untie · laser-cut lace gates · Mughal arch calligraphy'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left / Dominant Animation Stage Column */}
          <section className="lg:col-span-7 flex flex-col items-center">
            <div className="w-full bg-[#ECE7DF] border border-[#E2DCD1] rounded-2xl p-6 sm:p-8 flex flex-col items-center">
              {/* Stage + Optional Reference Video Side-by-Side */}
              <div className="flex flex-wrap items-center justify-center gap-6 w-full">
                <div className="flex flex-col items-center gap-2">
                  {showReferenceVideo && (
                    <span className="text-xs font-medium text-[#575049]">
                      GSAP Live Replica
                    </span>
                  )}
                  {templateMode === 'butterfly' ? (
                    <ButterflyStage
                      ref={stageRef}
                      config={butterflyConfig}
                      playbackSpeed={playbackSpeed}
                      onTimeUpdate={handleTimeUpdate}
                      onPlayStateChange={handlePlayStateChange}
                    />
                  ) : (
                    <InvitationStage
                      ref={stageRef}
                      config={laceConfig}
                      playbackSpeed={playbackSpeed}
                      onTimeUpdate={handleTimeUpdate}
                      onPlayStateChange={handlePlayStateChange}
                    />
                  )}
                </div>

                {showReferenceVideo && (
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-xs font-medium text-[#575049]">
                      Original Video Reference
                    </span>
                    <video
                      key={referenceVideoSrc}
                      src={referenceVideoSrc}
                      controls
                      playsInline
                      className="w-[360px] h-[640px] rounded-[20px] object-cover shadow-[0_24px_60px_-15px_rgba(45,32,16,0.32)] border border-[#DDD3C3] bg-black"
                    />
                  </div>
                )}
              </div>

              {/* Playback Transport & Scrubber */}
              <div className="w-full max-w-[560px] mt-6 bg-white border border-[#E2DCD1] rounded-xl p-4 space-y-3.5">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
                    className={`w-9 h-9 rounded-lg text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer ${accentBg}`}
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4 ml-0.5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleRestart}
                    aria-label="Restart animation"
                    className="w-9 h-9 rounded-lg border border-[#E2DCD1] text-[#4A443E] flex items-center justify-center hover:bg-[#F5F2EC] transition-colors shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>

                  <div className="flex-1 flex items-center gap-3">
                    <input
                      type="range"
                      min={0}
                      max={totalDuration}
                      step={0.05}
                      value={currentTimeSec}
                      onChange={(e) => handleSeek(parseFloat(e.target.value))}
                      aria-label="Timeline scrubber"
                      className="timeline-scrubber w-full"
                    />
                    <span className="font-code text-xs text-[#575049] whitespace-nowrap shrink-0">
                      {formatTimecode(currentTimeSec)} / {formatTimecode(totalDuration)}
                    </span>
                  </div>
                </div>

                {/* Scene Markers & Speed Controls */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#F0ECE4]">
                  <div className="flex flex-wrap items-center gap-1">
                    {sceneMarkers.map((scene) => (
                      <button
                        key={scene.id}
                        type="button"
                        onClick={() => handleSeek(scene.timeSec)}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          activeSceneId === scene.id
                            ? templateMode === 'butterfly'
                              ? 'bg-[#6E1E2A] text-white'
                              : 'bg-[#6D4E2E] text-white'
                            : 'text-[#575049] hover:bg-[#F3EFE8]'
                        }`}
                      >
                        {scene.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <div className="flex items-center gap-0.5 p-0.5 bg-[#F3EFE8] rounded-md">
                      {[0.5, 1, 1.5].map((rate) => (
                        <button
                          key={rate}
                          type="button"
                          onClick={() => handleSpeedChange(rate)}
                          className={`px-2 py-0.5 font-code text-[11px] rounded transition-colors cursor-pointer ${
                            playbackSpeed === rate
                              ? 'bg-white text-[#1C1917] shadow-sm'
                              : 'text-[#6B655E] hover:text-[#1C1917]'
                          }`}
                        >
                          {rate}x
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowReferenceVideo((prev) => !prev)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        showReferenceVideo
                          ? 'border-[#6E1E2A] bg-[#FBF6F7] text-[#6E1E2A]'
                          : 'border-[#E2DCD1] text-[#575049] hover:bg-[#F5F2EC]'
                      }`}
                    >
                      <Film className="w-3.5 h-3.5" />
                      {showReferenceVideo ? 'Hide Video' : 'Video'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Right Inspector Column */}
          <div className="lg:col-span-5">
            {templateMode === 'butterfly' ? (
              <ButterflyInspectorPanel
                activeTab={activeTab}
                onTabChange={setActiveTab}
                config={butterflyConfig}
                currentTimeSec={currentTimeSec}
                onChangeConfig={setButterflyConfig}
                onSeekToTime={handleSeek}
                onApplyAndReplay={handleRestart}
                onDownloadHtml={handleDownloadHtml}
              />
            ) : (
              <InspectorPanel
                activeTab={activeTab}
                onTabChange={setActiveTab}
                config={laceConfig}
                currentTimeSec={currentTimeSec}
                onChangeConfig={setLaceConfig}
                onSeekToTime={handleSeek}
                onApplyAndReplay={handleRestart}
                onDownloadHtml={handleDownloadHtml}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
