import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL_THEME } from '../../constants/theme';
import { CutoutBadge } from '../CutoutBadge';
import {
  AnimatedMultiplierCross,
  AnimatedWavyUnderline,
} from '../HandDrawnSvg';
import { getStopMotionJitter } from '../../utils/motion';

/**
 * Beat 4 (16.5s - 22.0s | Frames 495 to 660)
 * Diagonal Kinetic Equation Cluster:
 * Base video (desk glasses and monitor) remains 100% visible.
 * Diagonal cluster: "YOUR SKILL" (bold white) + animated hand-drawn "×"
 * + "LEVERAGE" (oversized Playfair italic in warm cream with red brush underline).
 */
export const Beat4Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const startFrame = 495;
  const endFrame = 660;

  if (frame < startFrame || frame > endFrame) {
    return null;
  }

  // 1. "YOUR SKILL" (frame 498)
  const skillSpr = spring({
    frame: frame - 498,
    fps,
    config: EDITORIAL_THEME.spring.heroSlam,
  });
  const skillScale = interpolate(skillSpr, [0, 1], [1.5, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const skillOpacity = interpolate(skillSpr, [0, 0.3, 1], [0, 0.9, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 2. Multiplier Cross "×" Draw (frames 518 to 534)
  const crossProgress = interpolate(frame, [518, 534], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 3. "LEVERAGE" (frame 530)
  const levSpr = spring({
    frame: frame - 530,
    fps,
    config: EDITORIAL_THEME.spring.heroSlam,
  });
  const levScale = interpolate(levSpr, [0, 1], [1.55, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const levOpacity = interpolate(levSpr, [0, 0.3, 1], [0, 0.9, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 4. Red Brush Underline Draw (frames 544 to 562)
  const underlineProgress = interpolate(frame, [544, 562], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 5. Floating Amplifier Badge (frame 565)
  const badgeSpr = spring({
    frame: frame - 565,
    fps,
    config: EDITORIAL_THEME.spring.snappyReveal,
  });
  const badgeOpacity = interpolate(badgeSpr, [0, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Exit fade
  const exitOpacity = interpolate(frame, [endFrame - 8, endFrame], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const jitter = getStopMotionJitter(frame, 4);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        opacity: exitOpacity,
        zIndex: 15,
      }}
    >
      {/* Soft natural darkening in the upper diagonal zone - desk scene is fully visible */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 40% 40%, rgba(13, 17, 23, 0.6) 0%, rgba(13, 17, 23, 0.15) 70%)',
        }}
      />

      {/* Diagonal Equation Cluster Container */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          padding: '60px 80px',
          boxSizing: 'border-box',
        }}
      >
        {/* Term 1: "YOUR SKILL" (Top-Left, x: 80, y: 70) */}
        <div
          style={{
            position: 'absolute',
            left: 80,
            top: 70,
            transform: `scale(${skillScale})`,
            transformOrigin: 'left center',
            opacity: skillOpacity,
          }}
        >
          <div
            style={{
              fontFamily: EDITORIAL_THEME.typography.heroSans,
              fontSize: '68px',
              fontWeight: 900,
              letterSpacing: '-0.04em',
              lineHeight: 1,
              color: EDITORIAL_THEME.colors.textWhite,
              textTransform: 'uppercase',
              textShadow:
                '0 8px 24px rgba(0,0,0,0.85), 0 2px 6px rgba(0,0,0,0.6)',
            }}
          >
            YOUR SKILL
          </div>
          <div
            style={{
              fontFamily: EDITORIAL_THEME.typography.mono,
              fontSize: '14px',
              fontWeight: 800,
              letterSpacing: '0.12em',
              color: EDITORIAL_THEME.colors.yellow,
              marginTop: '4px',
            }}
          >
            // CORE DOMAIN CRAFT
          </div>
        </div>

        {/* Connector: Hand-drawn "×" symbol */}
        {frame >= 518 && (
          <div
            style={{
              position: 'absolute',
              left: 485,
              top: 135,
              transform: `translate3d(${jitter.x}px, ${jitter.y}px, 0) rotate(${jitter.rotation * 2}deg)`,
            }}
          >
            <AnimatedMultiplierCross
              progress={crossProgress}
              color={EDITORIAL_THEME.colors.yellow}
              strokeWidth={7}
              width={54}
              height={54}
            />
          </div>
        )}

        {/* Term 2: "LEVERAGE" (Mid-Right, x: 420, y: 220) */}
        {frame >= 530 && (
          <div
            style={{
              position: 'absolute',
              left: 440,
              top: 215,
              display: 'inline-flex',
              flexDirection: 'column',
              transform: `scale(${levScale})`,
              transformOrigin: 'left center',
              opacity: levOpacity,
            }}
          >
            <span
              style={{
                fontFamily: EDITORIAL_THEME.typography.editorialSerif,
                fontSize: '84px',
                fontStyle: 'italic',
                fontWeight: 700,
                color: EDITORIAL_THEME.colors.paperCream,
                letterSpacing: '-0.02em',
                lineHeight: 1,
                textShadow:
                  '0 8px 28px rgba(0,0,0,0.9), 0 2px 8px rgba(0,0,0,0.6)',
              }}
            >
              Leverage.
            </span>

            {/* Red Brush Underline */}
            {frame >= 544 && (
              <AnimatedWavyUnderline
                progress={underlineProgress}
                color={EDITORIAL_THEME.colors.crimson}
                strokeWidth={7}
                width={330}
                height={26}
                style={{
                  marginTop: '2px',
                }}
              />
            )}
          </div>
        )}

        {/* Sub-tag Badge: Bottom-Right */}
        {frame >= 565 && (
          <div
            style={{
              position: 'absolute',
              bottom: 45,
              right: 60,
              opacity: badgeOpacity,
            }}
          >
            <CutoutBadge
              backgroundColor="rgba(15, 17, 21, 0.88)"
              borderColor={EDITORIAL_THEME.colors.paper}
              rotation={2}
              style={{
                padding: '8px 18px',
                borderRadius: '6px',
              }}
            >
              <span
                style={{
                  fontFamily: EDITORIAL_THEME.typography.mono,
                  fontSize: '13px',
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  color: EDITORIAL_THEME.colors.green,
                }}
              >
                [AI = AMPLIFIER, NOT ARCHITECT]
              </span>
            </CutoutBadge>
          </div>
        )}
      </div>
    </div>
  );
};
