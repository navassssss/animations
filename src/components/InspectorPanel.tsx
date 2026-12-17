import React, { useState } from 'react';
import { Check, Copy, Download, RotateCcw } from 'lucide-react';
import {
  DEFAULT_INVITATION_CONFIG,
  InvitationConfig,
  MOTION_KEYFRAMES,
  PRESET_CONFIGS,
} from '../types/invitation';
import { buildJsConfigSnippet } from '../utils/generateStandaloneHtml';

export type InspectorTab = 'variables' | 'motion' | 'export';

interface InspectorPanelProps {
  activeTab: InspectorTab;
  onTabChange: (tab: InspectorTab) => void;
  config: InvitationConfig;
  currentTimeSec: number;
  onChangeConfig: (next: InvitationConfig) => void;
  onSeekToTime: (timeSec: number) => void;
  onApplyAndReplay: () => void;
  onDownloadHtml: () => void;
}

export const InspectorPanel: React.FC<InspectorPanelProps> = ({
  activeTab,
  onTabChange,
  config,
  currentTimeSec,
  onChangeConfig,
  onSeekToTime,
  onApplyAndReplay,
  onDownloadHtml,
}) => {
  const [copiedType, setCopiedType] = useState<'js' | null>(null);

  const updateField = <K extends keyof InvitationConfig>(
    key: K,
    value: InvitationConfig[K]
  ) => {
    onChangeConfig({
      ...config,
      [key]: value,
    });
  };

  const handleCopyJs = async () => {
    try {
      await navigator.clipboard.writeText(buildJsConfigSnippet(config));
      setCopiedType('js');
      setTimeout(() => setCopiedType(null), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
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
            {/* Quick Presets */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#ECE7DF]">
              <div>
                <h2 className="text-sm font-semibold text-[#1C1917]">
                  Dynamic Invitation Variables
                </h2>
                <p className="text-xs text-[#6B655E] mt-0.5">
                  Updates the GSAP stage and exported JS config in real time.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onChangeConfig(DEFAULT_INVITATION_CONFIG)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#575049] border border-[#E2DDD4] rounded-lg hover:bg-[#F5F2EC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Original
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {PRESET_CONFIGS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onChangeConfig(preset.config)}
                  className="px-2.5 py-1 text-xs font-medium rounded-md border border-[#E5E0D7] text-[#4A443E] hover:border-[#7A5B36] hover:text-[#5C3F20] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* Couple & Monogram */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-[#575049] tracking-wide">
                01. Couple &amp; Monogram
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">Groom First Name</span>
                  <input
                    type="text"
                    value={config.groomFirstName}
                    onChange={(e) => updateField('groomFirstName', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#7A5B36]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">Groom Last Name</span>
                  <input
                    type="text"
                    value={config.groomLastName}
                    onChange={(e) => updateField('groomLastName', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#7A5B36]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">Bride First Name</span>
                  <input
                    type="text"
                    value={config.brideFirstName}
                    onChange={(e) => updateField('brideFirstName', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#7A5B36]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">Bride Last Name</span>
                  <input
                    type="text"
                    value={config.brideLastName}
                    onChange={(e) => updateField('brideLastName', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#7A5B36]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">Monogram Initial 1</span>
                  <input
                    type="text"
                    maxLength={1}
                    value={config.monogramFirst}
                    onChange={(e) => updateField('monogramFirst', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#7A5B36]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">Monogram Initial 2</span>
                  <input
                    type="text"
                    maxLength={1}
                    value={config.monogramSecond}
                    onChange={(e) => updateField('monogramSecond', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#7A5B36]"
                  />
                </label>
              </div>
            </div>

            {/* Hosts & Parents */}
            <div className="space-y-3 pt-4 border-t border-[#ECE7DF]">
              <h3 className="text-xs font-semibold text-[#575049] tracking-wide">
                02. Hosts &amp; Parents
              </h3>
              <div className="space-y-3">
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">Host Parents Heading</span>
                  <input
                    type="text"
                    value={config.hostParents}
                    onChange={(e) => updateField('hostParents', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#7A5B36]"
                  />
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="block space-y-1">
                    <span className="text-xs text-[#6B655E]">Groom Parent Line</span>
                    <input
                      type="text"
                      value={config.groomParentLine}
                      onChange={(e) => updateField('groomParentLine', e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#7A5B36]"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs text-[#6B655E]">Bride Parent Line</span>
                    <input
                      type="text"
                      value={config.brideParentLine}
                      onChange={(e) => updateField('brideParentLine', e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#7A5B36]"
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Date, Time & Venue */}
            <div className="space-y-3 pt-4 border-t border-[#ECE7DF]">
              <h3 className="text-xs font-semibold text-[#575049] tracking-wide">
                03. Ceremony, Date &amp; Venue
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">Event Title</span>
                  <input
                    type="text"
                    value={config.eventTitle}
                    onChange={(e) => updateField('eventTitle', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#7A5B36]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">Cover Date Line</span>
                  <input
                    type="text"
                    value={config.eventDateFormatted}
                    onChange={(e) => updateField('eventDateFormatted', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#7A5B36]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">Day of Week</span>
                  <input
                    type="text"
                    value={config.eventDay}
                    onChange={(e) => updateField('eventDay', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#7A5B36]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">Ceremony Date</span>
                  <input
                    type="text"
                    value={config.eventDateLong}
                    onChange={(e) => updateField('eventDateLong', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#7A5B36]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">Ceremony Time</span>
                  <input
                    type="text"
                    value={config.eventTime}
                    onChange={(e) => updateField('eventTime', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#7A5B36]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">Venue Name</span>
                  <input
                    type="text"
                    value={config.venueName}
                    onChange={(e) => updateField('venueName', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#7A5B36]"
                  />
                </label>
                <label className="block space-y-1 col-span-2">
                  <span className="text-xs text-[#6B655E]">Venue City</span>
                  <input
                    type="text"
                    value={config.venueCity}
                    onChange={(e) => updateField('venueCity', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#7A5B36]"
                  />
                </label>
              </div>
            </div>

            {/* Closing Regards */}
            <div className="space-y-3 pt-4 border-t border-[#ECE7DF]">
              <h3 className="text-xs font-semibold text-[#575049] tracking-wide">
                04. Closing Regards
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">Regards Line 1</span>
                  <input
                    type="text"
                    value={config.regardsLine1}
                    onChange={(e) => updateField('regardsLine1', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#7A5B36]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs text-[#6B655E]">Regards Line 2</span>
                  <input
                    type="text"
                    value={config.regardsLine2}
                    onChange={(e) => updateField('regardsLine2', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD9CE] bg-[#FCFBFA] focus:outline-none focus:border-[#7A5B36]"
                  />
                </label>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={onApplyAndReplay}
                className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-[#6D4E2E] rounded-lg hover:bg-[#583D22] transition-colors cursor-pointer"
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
                Click any keyframe row to seek the GSAP timeline directly to that beat.
              </p>
            </div>

            <div className="space-y-2.5">
              {MOTION_KEYFRAMES.map((kf) => {
                const isActive =
                  currentTimeSec >= kf.startSec && currentTimeSec <= kf.endSec + 0.4;
                return (
                  <button
                    key={kf.id}
                    type="button"
                    onClick={() => onSeekToTime(kf.startSec + 0.15)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                      isActive
                        ? 'border-[#7A5B36] bg-[#FAF6F0]'
                        : 'border-[#ECE7DF] bg-white hover:border-[#D5CCB9]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-[#6B655E]">
                      <span className="font-medium text-[#5C3F20]">{kf.sceneTitle}</span>
                      <span className="font-code text-[11px] shrink-0">
                        {formatSec(kf.startSec)} – {formatSec(kf.endSec)}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-baseline justify-between gap-3">
                      <p className="text-sm font-semibold text-[#1C1917]">{kf.layer}</p>
                      <span className="font-code text-[11px] text-[#7A5B36] shrink-0">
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
            <div className="pb-3 border-b border-[#ECE7DF] flex items-start justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold text-[#1C1917]">
                  Dynamic JavaScript Variables &amp; Standalone Replica
                </h2>
                <p className="text-xs text-[#6B655E] mt-0.5">
                  Download a self-contained HTML file with inline CSS, SVG lace layers, GSAP 3.12, and your custom JS variables.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyJs}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#1C1917] border border-[#DFD9CE] rounded-lg hover:bg-[#F5F2EC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedType === 'js' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#5C3F20]" />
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
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#6D4E2E] rounded-lg hover:bg-[#583D22] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
                {buildJsConfigSnippet(config)}
              </pre>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
