import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  OffthreadVideo,
  Sequence,
  staticFile,
  useVideoConfig,
} from 'remotion';
import { EditorialBeatRenderer } from '../components/EditorialBeatRenderer';
import { Beat1Scene } from '../components/scenes/Beat1Scene';
import { Beat2Scene } from '../components/scenes/Beat2Scene';
import { Beat3Scene } from '../components/scenes/Beat3Scene';
import { Beat4Scene } from '../components/scenes/Beat4Scene';
import { Beat5Scene } from '../components/scenes/Beat5Scene';
import { EDITORIAL_THEME } from '../constants/theme';
import { EPISODE_01_CONFIG } from '../data/ep01';
import { EpisodeConfig } from '../types/motion-graphics';

export interface EditorialKineticVideoProps extends Record<string, unknown> {
  config?: EpisodeConfig;
}

/**
 * Static registry of custom episode scene components.
 * Kept internal to this module to keep EpisodeConfig 100% JSON-serializable
 * and avoid Remotion Studio defaultProps WebSocket serialization issues.
 */
const EPISODE_CUSTOM_SCENES: Record<string, React.FC[]> = {
  Episode01: [Beat1Scene, Beat2Scene, Beat3Scene, Beat4Scene, Beat5Scene],
  Episode01Editorial: [Beat1Scene, Beat2Scene, Beat3Scene, Beat4Scene, Beat5Scene],
};

/**
 * Generic, reusable Editorial Kinetic Typography & Motion Graphics Composition.
 * Features a multi-layered, non-clipping audio mix:
 * 1. Native voiceover at 100% (volume: 1.0) via OffthreadVideo.
 * 2. Background ambient drone bed (volume: 0.04 - 0.06) with smooth fade-in and fade-out.
 * 3. Tactile SFX cues (paper flips, marker scratches, air whooshes, thuds, scribbles, pops).
 * 4. Master 3-frame audio and visual silence clamp (frames 829-832) to prevent trailing artifacts.
 */
export const EditorialKineticVideo: React.FC<EditorialKineticVideoProps> = ({
  config = EPISODE_01_CONFIG,
}) => {
  const { fps, durationInFrames } = useVideoConfig();

  const {
    id,
    videoSrc,
    enableSfx = true,
    sfxVolume = 0.15,
    sfxTriggers,
    ambientTrack,
    sfxCues = [],
    beats = [],
  } = config;

  const customScenes = id ? EPISODE_CUSTOM_SCENES[id] : undefined;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: EDITORIAL_THEME.colors.charcoal,
        overflow: 'hidden',
      }}
    >
      {/* 1. Universal Google Fonts Stack */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=JetBrains+Mono:wght@700;800;900&family=Playfair+Display:ital,wght@0,600;0,700;1,600;1,700;1,800&family=Space+Grotesk:wght@700;800;900&display=swap');
        `}
      </style>

      {/* 2. Base Video Layer (Original voiceover locked at 1.0 volume, 100% visible) */}
      <OffthreadVideo
        src={staticFile(videoSrc)}
        volume={1}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* 3. Subtle Non-Destructive Perimeter Film Vignette (center remains clear) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          boxShadow: 'inset 0 0 80px rgba(13, 17, 23, 0.45)',
          pointerEvents: 'none',
          zIndex: 4,
        }}
      />

      {/* 4. Modular Scene Renderers (Custom scenes or structured beat layouts) */}
      {customScenes && customScenes.length > 0
        ? customScenes.map((SceneComponent, idx) =>
            SceneComponent ? <SceneComponent key={`scene-${idx}`} /> : null
          )
        : beats.map((beat) =>
            beat ? <EditorialBeatRenderer key={beat.id} beat={beat} /> : null
          )}

      {/* 5. Multi-Layer Audio Mix: Ambient Drone Bed */}
      {enableSfx && ambientTrack && (
        <Audio
          src={staticFile(ambientTrack.src)}
          volume={(f) => {
            const fadeIn = ambientTrack.fadeInFrames ?? 15;
            const fadeOut = ambientTrack.fadeOutFrames ?? 20;
            const end = durationInFrames;
            let v = ambientTrack.volume;

            if (f < fadeIn) {
              v = interpolate(f, [0, fadeIn], [0, ambientTrack.volume], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
            } else if (f > end - fadeOut) {
              v = interpolate(
                f,
                [end - fadeOut, end],
                [ambientTrack.volume, 0],
                {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }
              );
            }

            // Hard clamp final 3 frames to absolute silence
            if (f >= end - 3) {
              v = 0;
            }

            return v;
          }}
        />
      )}

      {/* 6. Multi-Layer Audio Mix: Tactile SFX Cues */}
      {enableSfx &&
        sfxCues.length > 0 &&
        sfxCues.map((cue, idx) => {
          const fromFrame = Math.round(cue.startSec * fps);
          const durationFrames =
            cue.durationFrames ?? Math.round(1.0 * fps);

          return (
            <Sequence
              key={`sfx-cue-${idx}`}
              from={fromFrame}
              durationInFrames={durationFrames}
            >
              <Audio
                src={staticFile(cue.src)}
                volume={(f) => {
                  const globalFrame = fromFrame + f;
                  // Hard clamp final 3 frames of video to silence
                  if (globalFrame >= durationInFrames - 3) {
                    return 0;
                  }
                  return cue.volume;
                }}
              />
            </Sequence>
          );
        })}

      {/* 7. Backwards-compatible legacy sfxTriggers fallback */}
      {enableSfx &&
        sfxCues.length === 0 &&
        sfxTriggers &&
        sfxTriggers.map((frameNum, idx) => (
          <Sequence
            key={`sfx-hit-${idx}`}
            from={frameNum}
            durationInFrames={15}
          >
            <Audio src={staticFile('assets/soft-air.wav')} volume={sfxVolume} />
          </Sequence>
        ))}
    </AbsoluteFill>
  );
};
