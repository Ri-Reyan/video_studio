import React from 'react';

/**
 * Types for the Funky Editorial Mixed-Media Motion Graphics Engine
 */

export interface BeatTiming {
  startFrame: number;
  endFrame: number;
  startInSeconds: number;
  endInSeconds: number;
}

export interface StopMotionTransform {
  rotation: number;
  x: number;
  y: number;
}

export interface CutoutBadgeProps {
  children: React.ReactNode;
  backgroundColor?: string;
  borderColor?: string;
  textColor?: string;
  rotation?: number;
  style?: React.CSSProperties;
  enableWobble?: boolean;
}

/**
 * Ambient background audio configuration for subtle room-tone / drone beds.
 */
export interface AmbientTrackConfig {
  src: string; // Relative to public/, e.g. "assets/room-tone.wav"
  volume: number; // e.g. 0.025
  fadeInFrames?: number; // e.g. 15
  fadeOutFrames?: number; // e.g. 20
}

/**
 * Discrete tactile sound effect cue.
 */
export interface SfxCue {
  src: string; // Relative to public/, e.g. "assets/sub-thud.wav"
  startSec: number; // In seconds, e.g. 2.4
  volume: number; // e.g. 0.045
  durationFrames?: number; // Optional sequence playback duration
}

/**
 * Overlay layout styles adhering to Visual Counterpoint
 * and Non-Blocking Partial Layering (max 35-45% coverage).
 */
export type OverlayLayoutType =
  | 'perimeter-callout'     // Top-left stamp + tilted badge + curved arrow
  | 'side-panel-left'       // Translucent left-third frosted panel (width: 340px)
  | 'side-panel-right'      // Translucent right-third frosted panel
  | 'floating-cards-right'  // Floating paper-cut cards with wobble & latency spike
  | 'diagonal-equation'     // Diagonal kinetic typography with multiplier cross & underline
  | 'corner-index-tag'      // Minimal corner tag with REC indicator & framing bracket
  | 'custom';               // Custom React scene component

/**
 * A structured kinetic beat definition for plug-and-play episode authoring.
 */
export interface KineticBeat {
  id: string;
  startInSeconds: number;
  endInSeconds: number;
  layout: OverlayLayoutType;
  sfx?: string | SfxCue[];
  
  // Structured content fields:
  title?: string;           // E.g., "MYTH #01 //"
  badgeText?: string;       // E.g., "✕ DEAD END"
  badgeColor?: string;      // E.g., "#FF3B30"
  leadText?: string;        // E.g., "Syntax is"
  heroText?: string;        // E.g., "CHEAP"
  subText?: string;         // E.g., "Context is"
  accentStamp?: string;     // E.g., "EXPENSIVE"
  annotation?: string;      // E.g., "// real systems bite back"
  
  equation?: {
    term1: string;          // E.g., "YOUR SKILL"
    term2: string;          // E.g., "Leverage."
    tag?: string;           // E.g., "[AI = AMPLIFIER, NOT ARCHITECT]"
  };

  metrics?: {
    fastVal: string;        // E.g., "3 SEC"
    fastLabel: string;      // E.g., "TO GENERATE"
    slowVal: string;        // E.g., "3 HOURS"
    slowLabel: string;      // E.g., "to unbreak."
  };

  indexTag?: {
    logId: string;          // E.g., "LOG // 002"
    seriesTitle: string;    // E.g., "The AI-Safe Series"
    timecode?: string;      // E.g., "REC [30.00s]"
  };

  renderScene?: React.ComponentType; // Custom beat component override
}

/**
 * Backwards-compatible alias for caption beats.
 */
export type CaptionBeat = KineticBeat;

/**
 * Standard, 100% JSON-serializable configuration object for any episode.
 */
export interface EpisodeConfig {
  id: string;
  title: string;
  videoSrc: string; // Relative to public/, e.g. "episodes/ep01-base.mp4"
  durationInFrames: number;
  fps: number;
  width: number;
  height: number;
  enableSfx?: boolean;
  sfxVolume?: number;
  sfxTriggers?: number[];
  ambientTrack?: AmbientTrackConfig;
  sfxCues?: SfxCue[];
  beats?: KineticBeat[];
}
