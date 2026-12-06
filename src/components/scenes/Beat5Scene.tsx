import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL_THEME } from '../../constants/theme';
import { AnimatedFrameBracket } from '../HandDrawnSvg';
import { getStopMotionJitter } from '../../utils/motion';

/**
 * Beat 5 (22.2s - 27.72s | Frames 666 to 832)
 * Minimal Editorial Corner Lockup:
 * Pencil writing "EPISODE 01" remains 100% center-stage and unobstructed.
 * Motion Graphic: Top-right editorial index tag: "LOG // 001" + "THE AI-SAFE SERIES"
 * with subtle recording dot pulse (● REC) and animated hand-drawn bracket framing the notebook.
 */
export const Beat5Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const startFrame = 666;
  const endFrame = 832;

  if (frame < startFrame || frame > endFrame) {
    return null;
  }

  // 1. Top-Right Corner Tag Entrance (frame 668)
  const tagSpr = spring({
    frame: frame - 668,
    fps,
    config: EDITORIAL_THEME.spring.snappyReveal,
  });
  const tagOpacity = interpolate(tagSpr, [0, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const tagY = interpolate(tagSpr, [0, 1], [-20, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 2. Framing Bracket Draw Progress (frames 680 to 710)
  const bracketProgress = interpolate(frame, [680, 710], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subtle pulsing REC dot
  const recBlink = Math.floor(frame / 18) % 2 === 0;

  const jitter = getStopMotionJitter(frame, 5);

  // 3-frame clean exit fade on frames 829-832 to ensure nothing lingers past base video end
  const exitOpacity = interpolate(frame, [endFrame - 3, endFrame], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        opacity: exitOpacity,
        zIndex: 20,
      }}
    >
      {/* Hand-drawn corner bracket framing the notebook action in the center-left */}
      {frame >= 680 && (
        <div
          style={{
            position: 'absolute',
            left: 240,
            top: 130,
            transform: `translate3d(${jitter.x}px, ${jitter.y}px, 0)`,
          }}
        >
          <AnimatedFrameBracket
            progress={bracketProgress}
            color={EDITORIAL_THEME.colors.yellow}
            strokeWidth={2.5}
            width={440}
            height={260}
          />
        </div>
      )}

      {/* Minimal Top-Right Editorial Index Tag */}
      <div
        style={{
          position: 'absolute',
          top: 35,
          right: 45,
          backgroundColor: 'rgba(15, 17, 21, 0.84)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          border: '2px solid rgba(245, 242, 235, 0.25)',
          borderRadius: '10px',
          padding: '14px 22px',
          boxShadow: '0 12px 32px rgba(0, 0, 0, 0.65)',
          transform: `translate3d(0, ${tagY}px, 0)`,
          opacity: tagOpacity,
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
        }}
      >
        {/* Row 1: REC Status & Timecode */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontFamily: EDITORIAL_THEME.typography.mono,
            fontSize: '12px',
            fontWeight: 800,
            letterSpacing: '0.12em',
            color: EDITORIAL_THEME.colors.paperCream,
          }}
        >
          <span
            style={{
              color: EDITORIAL_THEME.colors.crimson,
              opacity: recBlink ? 1 : 0.2,
            }}
          >
            ●
          </span>
          <span>REC [27.72s]</span>
        </div>

        {/* Row 2: LOG // 001 */}
        <div
          style={{
            fontFamily: EDITORIAL_THEME.typography.heroSans,
            fontSize: '28px',
            fontWeight: 900,
            letterSpacing: '0.04em',
            color: EDITORIAL_THEME.colors.yellow,
            lineHeight: 1.1,
          }}
        >
          LOG // 001
        </div>

        {/* Row 3: THE AI-SAFE SERIES */}
        <div
          style={{
            fontFamily: EDITORIAL_THEME.typography.editorialSerif,
            fontSize: '17px',
            fontStyle: 'italic',
            fontWeight: 600,
            color: EDITORIAL_THEME.colors.paper,
            letterSpacing: '0.02em',
          }}
        >
          The AI-Safe Series
        </div>
      </div>

      {/* Minimal Bottom-Left Indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: 24,
          left: 32,
          fontFamily: EDITORIAL_THEME.typography.mono,
          fontSize: '12px',
          fontWeight: 700,
          color: EDITORIAL_THEME.colors.textMuted,
          letterSpacing: '0.08em',
          textShadow: '0 2px 8px rgba(0,0,0,0.8)',
        }}
      >
        DEVLOG_SERIES.v1 // IN_PUBLIC
      </div>
    </div>
  );
};
