import { EpisodeConfig } from '../types/motion-graphics';

/**
 * Episode 01 Final Production Master Configuration.
 * Base Video: public/episodes/ep01-base.mp4 (27.72s @ 30 FPS = 832 frames).
 * Features a warm, grounded, non-distracting cinematic sound design:
 * - Base Voiceover: Locked at 1.0 volume via OffthreadVideo (crystal clear).
 * - Room Tone: Deeply filtered warm low-end hum (< 250Hz) at 0.025 volume (15f fade-in, 20f fade-out).
 * - Tactile SFX Cues: Warm sub-bass pulses, muffled air breaths, and micro-ticks at 0.035–0.048 volume.
 */
export const EPISODE_01_CONFIG: EpisodeConfig = {
  id: 'Episode01',
  title: 'Episode 01 // The AI-Safe Series',
  videoSrc: 'episodes/ep01-base.mp4',
  durationInFrames: 832,
  fps: 30,
  width: 960,
  height: 540,
  enableSfx: true,
  sfxVolume: 0.04,

  // 1. Full-Duration Warm Low-End Room Tone Hum (< 250Hz)
  ambientTrack: {
    src: 'assets/room-tone.wav',
    volume: 0.025,
    fadeInFrames: 15,
    fadeOutFrames: 20,
  },

  // 2. Subtle Cinematic Sub-Bass & Filtered Textures
  sfxCues: [
    // Beat 1: Warm sub-bass pulse entrance (0.0s)
    {
      src: 'assets/sub-thud.wav',
      startSec: 0.0,
      volume: 0.045,
      durationFrames: 15,
    },

    // Beat 2: Left translucent panel slide-in warm filtered air breath (5.0s)
    {
      src: 'assets/soft-air.wav',
      startSec: 5.0,
      volume: 0.040,
      durationFrames: 20,
    },

    // Beat 3: Sev-1 alert card slam deep sub-bass thud (12.0s)
    {
      src: 'assets/sub-thud.wav',
      startSec: 12.0,
      volume: 0.048,
      durationFrames: 15,
    },

    // Beat 4: "YOUR SKILL × Leverage" equation reveal soft air breath (16.5s)
    {
      src: 'assets/soft-air.wav',
      startSec: 16.5,
      volume: 0.040,
      durationFrames: 20,
    },

    // Beat 5: LOG // 001 minimal corner tag lockup micro-tick (22.2s)
    {
      src: 'assets/micro-tick.wav',
      startSec: 22.2,
      volume: 0.038,
      durationFrames: 10,
    },
  ],


  beats: [
    {
      id: 'ep01-beat-1',
      startInSeconds: 0.0,
      endInSeconds: 4.8,
      layout: 'perimeter-callout',
      title: 'Myth #01 //',
      badgeText: '✕ DEAD END',
      badgeColor: '#FF3B30',
      annotation: '[OBSERVATION: ZERO DEFENSE]',
    },
    {
      id: 'ep01-beat-2',
      startInSeconds: 5.0,
      endInSeconds: 11.8,
      layout: 'side-panel-left',
      leadText: 'Syntax is',
      heroText: 'CHEAP',
      subText: 'Context is',
      accentStamp: 'EXPENSIVE',
      annotation: '// real systems bite back',
    },
    {
      id: 'ep01-beat-3',
      startInSeconds: 12.0,
      endInSeconds: 16.2,
      layout: 'floating-cards-right',
      metrics: {
        fastVal: '3 SEC',
        fastLabel: 'TO GENERATE',
        slowVal: '3 HOURS',
        slowLabel: 'to unbreak.',
      },
    },
    {
      id: 'ep01-beat-4',
      startInSeconds: 16.5,
      endInSeconds: 22.0,
      layout: 'diagonal-equation',
      equation: {
        term1: 'YOUR SKILL',
        term2: 'Leverage.',
        tag: '[AI = AMPLIFIER, NOT ARCHITECT]',
      },
    },
    {
      id: 'ep01-beat-5',
      startInSeconds: 22.2,
      endInSeconds: 27.72,
      layout: 'corner-index-tag',
      indexTag: {
        logId: 'LOG // 001',
        seriesTitle: 'The AI-Safe Series',
        timecode: 'REC [27.72s]',
      },
    },
  ],
};
