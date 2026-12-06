import { EpisodeConfig } from '../types/motion-graphics';

/**
 * Starter Scaffold for Episode 02.
 * Plug-and-play template: simply update the beat strings and point
 * videoSrc to 'episodes/ep02-base.mp4' once recorded.
 *
 * Governing Rules from docs/editorial_kinetic_style_sheet.txt:
 * - Rule A: Visual Counterpoint (never repeat on-screen text; express subtext/metaphor).
 * - Rule B: Partial Layering (max 35-45% screen coverage; keep center focal area clear).
 */
export const EPISODE_02_CONFIG: EpisodeConfig = {
  id: 'Episode02',
  title: 'Episode 02 // Engineering Subtext',
  videoSrc: 'episodes/ep01-base.mp4', // Point to 'episodes/ep02-base.mp4' once ready
  durationInFrames: 900, // 30.0s @ 30fps (update to match ep02 duration)
  fps: 30,
  width: 960,
  height: 540,
  enableSfx: true,
  sfxVolume: 0.04,

  // Ambient Room-Tone Low-End Hum Bed (< 250Hz)
  ambientTrack: {
    src: 'assets/room-tone.wav',
    volume: 0.025,
    fadeInFrames: 15,
    fadeOutFrames: 20,
  },

  // Subtle Cinematic Sub-Bass & Filtered Textures
  sfxCues: [
    { src: 'assets/sub-thud.wav', startSec: 0.0, volume: 0.045 },
    { src: 'assets/soft-air.wav', startSec: 5.0, volume: 0.040 },
    { src: 'assets/sub-thud.wav', startSec: 12.0, volume: 0.048 },
    { src: 'assets/soft-air.wav', startSec: 17.0, volume: 0.040 },
    { src: 'assets/micro-tick.wav', startSec: 23.0, volume: 0.038 },
  ],

  beats: [
    {
      id: 'ep02-beat-1',
      startInSeconds: 0.0,
      endInSeconds: 4.8,
      layout: 'perimeter-callout',
      title: 'Myth #02 //',
      badgeText: '✕ SHALLOW COPY',
      badgeColor: '#FF3B30',
      annotation: '[OBSERVATION: ZERO ARCHITECTURE]',
    },
    {
      id: 'ep02-beat-2',
      startInSeconds: 5.0,
      endInSeconds: 11.5,
      layout: 'side-panel-left',
      leadText: 'Velocity is',
      heroText: 'TRIVIAL',
      subText: 'Robustness is',
      accentStamp: 'SYSTEMIC',
      annotation: '// edge cases break assumptions',
    },
    {
      id: 'ep02-beat-3',
      startInSeconds: 12.0,
      endInSeconds: 16.5,
      layout: 'floating-cards-right',
      metrics: {
        fastVal: '1 CLICK',
        fastLabel: 'TO SCAFFOLD',
        slowVal: '10 DAYS',
        slowLabel: 'to debug in prod.',
      },
    },
    {
      id: 'ep02-beat-4',
      startInSeconds: 17.0,
      endInSeconds: 22.5,
      layout: 'diagonal-equation',
      equation: {
        term1: 'FIRST PRINCIPLES',
        term2: 'Autonomy.',
        tag: '[TOOLS EVOLVE, CRAFT ENDURES]',
      },
    },
    {
      id: 'ep02-beat-5',
      startInSeconds: 23.0,
      endInSeconds: 30.0,
      layout: 'corner-index-tag',
      indexTag: {
        logId: 'LOG // 002',
        seriesTitle: 'The AI-Safe Series',
        timecode: 'REC [30.00s]',
      },
    },
  ],
};
