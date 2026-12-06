import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL_THEME } from '../../constants/theme';
import { CutoutBadge } from '../CutoutBadge';
import { AnimatedCurvedArrow } from '../HandDrawnSvg';
import { getStopMotionJitter } from '../../utils/motion';

/**
 * Beat 1 (0.0s - 4.8s | Frames 0 to 144)
 * Visual Counterpoint & Perimeter Framing:
 * Center notebook focal point remains 100% visible (pen crossing out "AI-PROOF JOBS").
 * Motion Graphic: Top-left slanted editorial stamp "MYTH #01" + "DEAD END" badge
 * + animated hand-drawn curved arrow pointing to the notebook action.
 */
export const Beat1Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const startFrame = 0;
  const endFrame = 144;

  if (frame < startFrame || frame > endFrame) {
    return null;
  }

  // 1. "MYTH #01" Entrance (frame 4)
  const mythSpr = spring({
    frame: frame - 4,
    fps,
    config: EDITORIAL_THEME.spring.snappyReveal,
  });
  const mythOpacity = interpolate(mythSpr, [0, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const mythY = interpolate(mythSpr, [0, 1], [-20, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 2. "DEAD END" Cutout Badge Slam (frame 18)
  const badgeSpr = spring({
    frame: frame - 18,
    fps,
    config: EDITORIAL_THEME.spring.heroSlam,
  });
  const badgeScale = interpolate(badgeSpr, [0, 1], [1.5, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const badgeOpacity = interpolate(badgeSpr, [0, 0.3, 1], [0, 0.9, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 3. Curved Arrow Draw Progress (frames 28 to 44)
  const arrowProgress = interpolate(frame, [28, 44], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Global scene exit fade (frames 136 - 144)
  const exitOpacity = interpolate(frame, [endFrame - 8, endFrame], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const stampJitter = getStopMotionJitter(frame, 1);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        opacity: exitOpacity,
        zIndex: 10,
      }}
    >
      {/* Soft perimeter gradient only behind top-left stamp - center is 100% crystal clear */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 420,
          height: 260,
          background:
            'radial-gradient(circle at top left, rgba(13, 17, 23, 0.55) 0%, rgba(13, 17, 23, 0) 80%)',
        }}
      />

      {/* Top-Left Perimeter Anchor: MYTH #01 + DEAD END */}
      <div
        style={{
          position: 'absolute',
          left: 50,
          top: 40,
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}
      >
        {/* "MYTH #01" Serif Italic */}
        <div
          style={{
            fontFamily: EDITORIAL_THEME.typography.editorialSerif,
            fontSize: '36px',
            fontStyle: 'italic',
            fontWeight: 700,
            color: EDITORIAL_THEME.colors.paper,
            letterSpacing: '0.04em',
            textShadow: '0 4px 14px rgba(0,0,0,0.85)',
            transform: `translate3d(0, ${mythY}px, 0)`,
            opacity: mythOpacity,
          }}
        >
          Myth #01 //
        </div>

        {/* "DEAD END" Tilted Crimson Cutout Badge */}
        {frame >= 18 && (
          <div
            style={{
              transform: `scale(${badgeScale})`,
              opacity: badgeOpacity,
            }}
          >
            <CutoutBadge
              backgroundColor={EDITORIAL_THEME.colors.crimson}
              borderColor={EDITORIAL_THEME.colors.paper}
              rotation={-3}
              style={{
                padding: '6px 18px',
                borderRadius: '6px',
                transform: `translate3d(${stampJitter.x}px, ${stampJitter.y}px, 0) rotate(${-3 + stampJitter.rotation}deg)`,
              }}
            >
              <span
                style={{
                  fontFamily: EDITORIAL_THEME.typography.mono,
                  fontSize: '22px',
                  fontWeight: 900,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: EDITORIAL_THEME.colors.textWhite,
                }}
              >
                ✕ DEAD END
              </span>
            </CutoutBadge>
          </div>
        )}
      </div>

      {/* Animated Curved Arrow pointing down-right to the notebook crossing-out action */}
      {frame >= 28 && (
        <AnimatedCurvedArrow
          progress={arrowProgress}
          color={EDITORIAL_THEME.colors.crimson}
          strokeWidth={4.5}
          width={180}
          height={140}
          style={{
            position: 'absolute',
            left: 170,
            top: 85,
          }}
        />
      )}

      {/* Minimal Bottom-Right Corner Indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: 24,
          right: 32,
          fontFamily: EDITORIAL_THEME.typography.mono,
          fontSize: '12px',
          fontWeight: 700,
          letterSpacing: '0.12em',
          color: EDITORIAL_THEME.colors.paperCream,
          opacity: 0.65,
          textShadow: '0 2px 8px rgba(0,0,0,0.8)',
        }}
      >
        [OBSERVATION: ZERO DEFENSE]
      </div>
    </div>
  );
};
