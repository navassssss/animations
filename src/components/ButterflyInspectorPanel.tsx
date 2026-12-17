import React, { useState } from 'react';
import { Check, Copy, Download, RotateCcw } from 'lucide-react';
import {
  BUTTERFLY_MOTION_KEYFRAMES,
  BUTTERFLY_PRESETS,
  ButterflyInvitationConfig,
  DEFAULT_BUTTERFLY_CONFIG,
} from '../types/butterflyInvitation';
import { InspectorTab } from './InspectorPanel';
import { buildButterflyJsConfigSnippet } from '../utils/generateStandaloneHtml';

interface ButterflyInspectorPanelProps {
  activeTab: InspectorTab;
  onTabChange: (tab: InspectorTab) => void;
  config: ButterflyInvitationConfig;
  currentTimeSec: number;
  onChangeConfig: (next: ButterflyInvitationConfig) => void;
  onSeekToTime: (timeSec: number) => void;
  onApplyAndReplay: () => void;
  onDownloadHtml: () => void;
}

export const ButterflyInspectorPanel: React.FC<ButterflyInspectorPanelProps> = ({
  activeTab,
  onTabChange,
  config,
  currentTimeSec,
  onChangeConfig,
  onSeekToTime,
  onApplyAndReplay,
  onDownloadHtml,
}) => {
  const [copiedJs, setCopiedJs] = useState(false);

  const updateField = <K extends keyof ButterflyInvitationConfig>(
    key: K,
    value: ButterflyInvitationConfig[K]
  ) => {
    onChangeConfig({
      ...config,
      [key]: value,
    });
  };

  const handleCopyJs = async () => {
    try {
      await navigator.clipboard.writeText(
        buildButterflyJsConfigSnippet(config as unknown as Record<string, string>)
      );
      setCopiedJs(true);
      setTimeout(() => setCopiedJs(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const formatSec = (sec: number) => {
    const whole = Math.floor(sec);
    const tenths = Math.floor((sec - whole) * 10);
    return `00:${String(whole).padStart(2, '0')}.${tenths}`;
  };

  return (
    <aside className="bg-white border border-[#E6E1D8] rounded-2xl flex flex-col overflow-hidden shadow-[0_2px_12px_rgba(28,25,23,0.04)]">
      {/* Segmented Inspector Tabs */}
      <div className="p-3 border-b border-[#ECE7DF] flex items-center justify-between gap-2 bg-[#FAF9F6]">
        <div className="flex items-center gap-1 p-1 bg-[#EFECE6] rounded-lg w-full">
          {(
            [
              { id: 'variables', label: 'JS Variables' },
              { id: 'motion', label: 'Layers & Easing' },
              { id: 'export', label: 'HTML / GSAP Code' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-white text-[#1C1917] shadow-sm'
                  : 'text-[#6B655E] hover:text-[#1C1917]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Body */}
      <div className="p-5 overflow-y-auto max-h-[650px] space-y-5">
        {activeTab === 'variables' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#ECE7DF]">
              <div>
                <h2 className="text-sm font-semibold text-[#1C1917]">
                  Dynamic Invitation Variables
                </h2>
                <p className="text-xs text-[#6B655E] mt-0.5">
                  Updates the 24s butterfly GSAP stage and exported JS variables live.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onChangeConfig(DEFAULT_BUTTERFLY_CONFIG)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#575049] border border-[#E2DDD4] rounded-lg hover:bg-[#F5F2EC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Original
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {BUTTERFLY_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onChangeConfig(preset.config)}
                  className="px-2.5 py-1 text-xs font-medium rounded-md border border-[#E5E0D7] text-[#4A443E] hover:border-[#6E1E2A] hover:text-[#6E1E2A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* Couple & Opening Lines */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-[#575049] tracking-wide">
                01. Couple Names &amp; Opening
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">Partner 1 Name</span>
                  <input
                    type="text"
                    value={config.partnerOneName}
                    onChange={(e) => updateField('partnerOneName', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#6E1E2A]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">Partner 2 Name</span>
                  <input
                    type="text"
                    value={config.partnerTwoName}
                    onChange={(e) => updateField('partnerTwoName', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#6E1E2A]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">Intro Headline</span>
                  <input
                    type="text"
                    value={config.introLine2}
                    onChange={(e) => updateField('introLine2', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#6E1E2A]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">Couple Tagline</span>
                  <input
                    type="text"
                    value={config.coupleTaglineBottom}
                    onChange={(e) => updateField('coupleTaglineBottom', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#6E1E2A]"
                  />
                </label>
              </div>
            </div>

            {/* Date & Venue */}
            <div className="space-y-3 pt-4 border-t border-[#ECE7DF]">
              <h3 className="text-xs font-semibold text-[#575049] tracking-wide">
                02. Save the Date, Time &amp; Venue
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">Event Date</span>
                  <input
                    type="text"
                    value={config.eventDate}
                    onChange={(e) => updateField('eventDate', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#6E1E2A]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">Event Time</span>
                  <input
                    type="text"
                    value={config.eventTime}
                    onChange={(e) => updateField('eventTime', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#6E1E2A]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">Venue Name</span>
                  <input
                    type="text"
                    value={config.venueName}
                    onChange={(e) => updateField('venueName', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#6E1E2A]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">Venue Address / City</span>
                  <input
                    type="text"
                    value={config.venueAddress}
                    onChange={(e) => updateField('venueAddress', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#6E1E2A]"
                  />
                </label>
              </div>
            </div>

            {/* RSVP Details */}
            <div className="space-y-3 pt-4 border-t border-[#ECE7DF]">
              <h3 className="text-xs font-semibold text-[#575049] tracking-wide">
                03. Kindly RSVP &amp; Website
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">RSVP Deadline</span>
                  <input
                    type="text"
                    value={config.rsvpByLine}
                    onChange={(e) => updateField('rsvpByLine', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#6E1E2A]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">Coordinator Name</span>
                  <input
                    type="text"
                    value={config.rsvpContactName}
                    onChange={(e) => updateField('rsvpContactName', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#6E1E2A]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">Phone Number</span>
                  <input
                    type="text"
                    value={config.rsvpContactPhone}
                    onChange={(e) => updateField('rsvpContactPhone', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#6E1E2A]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">Wedding Website</span>
                  <input
                    type="text"
                    value={config.weddingWebsite}
                    onChange={(e) => updateField('weddingWebsite', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#6E1E2A]"
                  />
                </label>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={onApplyAndReplay}
                className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-[#6E1E2A] rounded-lg hover:bg-[#55151F] transition-colors cursor-pointer"
              >
                Replay From Start
              </button>
              <button
                type="button"
                onClick={onDownloadHtml}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#1C1917] border border-[#DFD9CE] rounded-lg hover:bg-[#F5F2EC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download HTML
              </button>
            </div>
          </>
        )}

        {activeTab === 'motion' && (
          <div className="space-y-4">
            <div className="pb-3 border-b border-[#ECE7DF]">
              <h2 className="text-sm font-semibold text-[#1C1917]">
                Layer, Keyframe &amp; Easing Curve Breakdown
              </h2>
              <p className="text-xs text-[#6B655E] mt-0.5">
                Click any keyframe row to seek the 24s GSAP timeline to that exact beat.
              </p>
            </div>

            <div className="space-y-2.5">
              {BUTTERFLY_MOTION_KEYFRAMES.map((kf) => {
                const isActive =
                  currentTimeSec >= kf.startSec && currentTimeSec <= kf.endSec + 0.4;
                return (
                  <button
                    key={kf.id}
                    type="button"
                    onClick={() => onSeekToTime(kf.startSec + 0.15)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                      isActive
                        ? 'border-[#6E1E2A] bg-[#FBF6F7]'
                        : 'border-[#ECE7DF] bg-white hover:border-[#D5CCB9]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-[#6B655E]">
                      <span className="font-medium text-[#6E1E2A]">{kf.sceneTitle}</span>
                      <span className="font-code text-[11px] shrink-0">
                        {formatSec(kf.startSec)} – {formatSec(kf.endSec)}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-baseline justify-between gap-3">
                      <p className="text-sm font-semibold text-[#1C1917]">{kf.layer}</p>
                      <span className="font-code text-[11px] text-[#6E1E2A] shrink-0">
                        {kf.easing}
                      </span>
                    </div>
                    <p className="font-code text-[11px] text-[#575049] mt-1 leading-relaxed">
                      {kf.properties}
                    </p>
                    <p className="text-xs text-[#6B655E] mt-1.5 leading-relaxed">
                      {kf.notes}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'export' && (
          <div className="space-y-4">
            <div className="pb-3 border-b border-[#ECE7DF]">
              <h2 className="text-sm font-semibold text-[#1C1917]">
                Dynamic JavaScript Variables &amp; Standalone Replica
              </h2>
              <p className="text-xs text-[#6B655E] mt-0.5">
                Download a self-contained HTML file with inline CSS, embossed SVG flaps, butterfly GSAP flight, and your custom JS variables.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyJs}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#1C1917] border border-[#DFD9CE] rounded-lg hover:bg-[#F5F2EC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedJs ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#6E1E2A]" />
                    Copied JS Variables
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy JS Config
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onDownloadHtml}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#6E1E2A] rounded-lg hover:bg-[#55151F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Download Standalone HTML
              </button>
            </div>

            <div className="rounded-xl border border-[#E6E1D8] bg-[#FAF9F6] overflow-hidden">
              <div className="px-3.5 py-2 border-b border-[#E6E1D8] flex items-center justify-between text-xs text-[#6B655E]">
                <span className="font-code">invitationData.js</span>
                <span>Dynamic Config</span>
              </div>
              <pre className="p-3.5 text-[11.5px] leading-relaxed font-code text-[#292524] overflow-x-auto">
                {buildButterflyJsConfigSnippet(
                  config as unknown as Record<string, string>
                )}
              </pre>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
