import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL_THEME } from '../../constants/theme';
import { CutoutBadge } from '../CutoutBadge';
import { AnimatedEkgSpike } from '../HandDrawnSvg';
import { getStopMotionJitter } from '../../utils/motion';

/**
 * Beat 3 (12.0s - 16.2s | Frames 360 to 486)
 * Split-Side Floating Cutout Cards:
 * Left and center notebook ("AI = Fast / 2 AM CRASH?") remains 100% visible.
 * Right side (x: 560px): Two staggered mixed-media cutout cards with 3fps wobble:
 * 1. Top-Right: "3 SEC" -> "TO GENERATE"
 * 2. Bottom-Right: "3 HOURS" -> "TO UNBREAK" with animated red EKG latency spike line.
 */
export const Beat3Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const startFrame = 360;
  const endFrame = 486;

  if (frame < startFrame || frame > endFrame) {
    return null;
  }

  // 1. Top-Right Badge: "3 SEC TO GENERATE" (frame 366)
  const card1Spr = spring({
    frame: frame - 366,
    fps,
    config: EDITORIAL_THEME.spring.heroSlam,
  });
  const card1Scale = interpolate(card1Spr, [0, 1], [1.5, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const card1Opacity = interpolate(card1Spr, [0, 0.3, 1], [0, 0.9, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 2. Bottom-Right Card: "3 HOURS TO UNBREAK" (frame 398)
  const card2Spr = spring({
    frame: frame - 398,
    fps,
    config: EDITORIAL_THEME.spring.heroSlam,
  });
  const card2Scale = interpolate(card2Spr, [0, 1], [1.55, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const card2Opacity = interpolate(card2Spr, [0, 0.3, 1], [0, 0.9, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // EKG Line Draw Progress (frames 412 to 435)
  const ekgProgress = interpolate(frame, [412, 435], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Exit fade
  const exitOpacity = interpolate(frame, [endFrame - 8, endFrame], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const jitter1 = getStopMotionJitter(frame, 3);
  const jitter2 = getStopMotionJitter(frame, 7);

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
      {/* Soft gradient only on the right edge - notebook on left/center is 100% visible */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: 440,
          height: 540,
          background:
            'linear-gradient(to left, rgba(13, 17, 23, 0.65) 0%, rgba(13, 17, 23, 0) 100%)',
        }}
      />

      {/* Floating Card 1: Top-Right (x: 580px, y: 55px) */}
      <div
        style={{
          position: 'absolute',
          left: 580,
          top: 55,
          transform: `scale(${card1Scale})`,
          opacity: card1Opacity,
        }}
      >
        <CutoutBadge
          backgroundColor="rgba(15, 17, 21, 0.92)"
          borderColor={EDITORIAL_THEME.colors.paper}
          rotation={4}
          style={{
            padding: '14px 22px',
            borderRadius: '10px',
            transform: `translate3d(${jitter1.x}px, ${jitter1.y}px, 0) rotate(${4 + jitter1.rotation}deg)`,
            boxShadow:
              '0 12px 30px rgba(0,0,0,0.7), 0 0 20px rgba(255, 214, 10, 0.15)',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span
                style={{
                  fontFamily: EDITORIAL_THEME.typography.heroSans,
                  fontSize: '42px',
                  fontWeight: 900,
                  color: EDITORIAL_THEME.colors.yellow,
                  lineHeight: 1,
                }}
              >
                3 SEC
              </span>
              <span
                style={{
                  fontFamily: EDITORIAL_THEME.typography.mono,
                  fontSize: '14px',
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  color: EDITORIAL_THEME.colors.paper,
                }}
              >
                TO GENERATE
              </span>
            </div>
            <div
              style={{
                fontFamily: EDITORIAL_THEME.typography.handMarker,
                fontSize: '18px',
                color: EDITORIAL_THEME.colors.textMuted,
                transform: 'rotate(-2deg)',
              }}
            >
              (the trivial step)
            </div>
          </div>
        </CutoutBadge>
      </div>

      {/* Floating Card 2: Bottom-Right (x: 550px, y: 220px) */}
      {frame >= 398 && (
        <div
          style={{
            position: 'absolute',
            left: 550,
            top: 215,
            transform: `scale(${card2Scale})`,
            opacity: card2Opacity,
          }}
        >
          <CutoutBadge
            backgroundColor="rgba(24, 12, 16, 0.94)"
            borderColor={EDITORIAL_THEME.colors.paper}
            rotation={-3}
            style={{
              padding: '18px 24px',
              borderRadius: '12px',
              border: `3px solid ${EDITORIAL_THEME.colors.paper}`,
              transform: `translate3d(${jitter2.x}px, ${jitter2.y}px, 0) rotate(${-3 + jitter2.rotation}deg)`,
              boxShadow:
                '0 16px 36px rgba(0,0,0,0.8), 0 0 32px rgba(255, 59, 48, 0.4)',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {/* Top Warning Chip */}
              <div
                style={{
                  fontFamily: EDITORIAL_THEME.typography.mono,
                  fontSize: '12px',
                  fontWeight: 900,
                  letterSpacing: '0.12em',
                  color: EDITORIAL_THEME.colors.crimson,
                  textTransform: 'uppercase',
                }}
              >
                ⚠️ LATENCY SPIKE / PROD SEV-1
              </div>

              {/* Main Typography: 3 HOURS TO UNBREAK */}
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
                <span
                  style={{
                    fontFamily: EDITORIAL_THEME.typography.heroSans,
                    fontSize: '60px',
                    fontWeight: 900,
                    letterSpacing: '-0.03em',
                    lineHeight: 1,
                    color: EDITORIAL_THEME.colors.crimson,
                    textShadow: '0 4px 18px rgba(255,59,48,0.5)',
                  }}
                >
                  3 HOURS
                </span>
                <span
                  style={{
                    fontFamily: EDITORIAL_THEME.typography.editorialSerif,
                    fontSize: '28px',
                    fontStyle: 'italic',
                    fontWeight: 700,
                    color: EDITORIAL_THEME.colors.paper,
                  }}
                >
                  to unbreak.
                </span>
              </div>

              {/* Animated EKG Latency Waveform */}
              {frame >= 412 && (
                <div style={{ marginTop: '4px' }}>
                  <AnimatedEkgSpike
                    progress={ekgProgress}
                    color={EDITORIAL_THEME.colors.crimson}
                    strokeWidth={3.5}
                    width={260}
                    height={42}
                  />
                </div>
              )}
            </div>
          </CutoutBadge>
        </div>
      )}
    </div>
  );
};
