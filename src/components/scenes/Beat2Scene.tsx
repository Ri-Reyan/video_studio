import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL_THEME } from '../../constants/theme';
import { CutoutBadge } from '../CutoutBadge';
import { getStopMotionJitter } from '../../utils/motion';

/**
 * Beat 2 (5.0s - 11.8s | Frames 150 to 354)
 * Left-Third Translucent Editorial Panel:
 * Right and center code editor (pricing.service.ts) remains clearly visible.
 * Staggered typography: "SYNTAX IS" -> "CHEAP" -> "CONTEXT IS" -> "EXPENSIVE" stamp
 * + Animated terminal status indicator [PROD_ENV: LIVE].
 */
export const Beat2Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const startFrame = 150;
  const endFrame = 354;

  if (frame < startFrame || frame > endFrame) {
    return null;
  }

  // 1. Panel Slide-in from Left (frames 150 - 170)
  const panelSpr = spring({
    frame: frame - 150,
    fps,
    config: EDITORIAL_THEME.spring.snappyReveal,
  });
  const panelX = interpolate(panelSpr, [0, 1], [-350, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 2. "SYNTAX IS" (frame 165)
  const synSpr = spring({
    frame: frame - 165,
    fps,
    config: EDITORIAL_THEME.spring.snappyReveal,
  });
  const synOpacity = interpolate(synSpr, [0, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 3. Hero "CHEAP" Slam (frame 178)
  const cheapSpr = spring({
    frame: frame - 178,
    fps,
    config: EDITORIAL_THEME.spring.heroSlam,
  });
  const cheapScale = interpolate(cheapSpr, [0, 1], [1.5, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cheapOpacity = interpolate(cheapSpr, [0, 0.3, 1], [0, 0.9, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 4. "CONTEXT IS" (frame 212)
  const ctxSpr = spring({
    frame: frame - 212,
    fps,
    config: EDITORIAL_THEME.spring.snappyReveal,
  });
  const ctxOpacity = interpolate(ctxSpr, [0, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 5. Inverted Cream Stamp "EXPENSIVE" (frame 228)
  const expSpr = spring({
    frame: frame - 228,
    fps,
    config: EDITORIAL_THEME.spring.heroSlam,
  });
  const expScale = interpolate(expSpr, [0, 1], [1.55, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const expOpacity = interpolate(expSpr, [0, 0.3, 1], [0, 0.9, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Blinking Live Status indicator
  const blink = Math.floor(frame / 15) % 2 === 0;

  // Global exit
  const exitOpacity = interpolate(frame, [endFrame - 8, endFrame], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const stampJitter = getStopMotionJitter(frame, 2);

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
      {/* Partial Left-Third Translucent Editorial Panel (Width: 340px) */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 340,
          height: 540,
          backgroundColor: 'rgba(15, 17, 21, 0.82)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderRight: '2px solid rgba(245, 242, 235, 0.2)',
          boxShadow: '12px 0 36px rgba(0, 0, 0, 0.65)',
          transform: `translate3d(${panelX}px, 0, 0)`,
          padding: '36px 30px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Top: Terminal Status Indicator */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontFamily: EDITORIAL_THEME.typography.mono,
            fontSize: '13px',
            fontWeight: 800,
            letterSpacing: '0.12em',
            color: EDITORIAL_THEME.colors.green,
            backgroundColor: 'rgba(46, 160, 67, 0.12)',
            padding: '6px 12px',
            borderRadius: '4px',
            border: '1px solid rgba(46, 160, 67, 0.35)',
            width: 'fit-content',
          }}
        >
          <span style={{ opacity: blink ? 1 : 0.3 }}>●</span>
          <span>[PROD_ENV: LIVE]</span>
        </div>

        {/* Center: Counterpoint Typography Stack */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
          {/* Pair 1: SYNTAX IS CHEAP */}
          <div>
            <div
              style={{
                fontFamily: EDITORIAL_THEME.typography.mono,
                fontSize: '18px',
                fontWeight: 800,
                letterSpacing: '0.1em',
                color: EDITORIAL_THEME.colors.textMuted,
                textTransform: 'uppercase',
                opacity: synOpacity,
                marginBottom: '2px',
              }}
            >
              Syntax is
            </div>
            <div
              style={{
                fontFamily: EDITORIAL_THEME.typography.heroSans,
                fontSize: '76px',
                fontWeight: 900,
                letterSpacing: '-0.04em',
                lineHeight: 0.95,
                color: EDITORIAL_THEME.colors.textWhite,
                textTransform: 'uppercase',
                transform: `scale(${cheapScale})`,
                transformOrigin: 'left center',
                opacity: cheapOpacity,
              }}
            >
              CHEAP
            </div>
          </div>

          {/* Divider rule */}
          <div
            style={{
              width: '100%',
              height: '1px',
              backgroundColor: 'rgba(245, 242, 235, 0.15)',
            }}
          />

          {/* Pair 2: CONTEXT IS EXPENSIVE */}
          <div>
            <div
              style={{
                fontFamily: EDITORIAL_THEME.typography.editorialSerif,
                fontSize: '30px',
                fontStyle: 'italic',
                fontWeight: 600,
                color: EDITORIAL_THEME.colors.paper,
                opacity: ctxOpacity,
                marginBottom: '6px',
              }}
            >
              Context is
            </div>

            {/* Inverted Cream Paper Stamp: EXPENSIVE */}
            {frame >= 228 && (
              <div
                style={{
                  display: 'inline-flex',
                  transform: `scale(${expScale})`,
                  transformOrigin: 'left center',
                  opacity: expOpacity,
                }}
              >
                <CutoutBadge
                  backgroundColor={EDITORIAL_THEME.colors.paperCream}
                  borderColor="#0F1115"
                  textColor="#0F1115"
                  rotation={-2.5}
                  style={{
                    padding: '6px 18px',
                    borderRadius: '4px',
                    transform: `translate3d(${stampJitter.x}px, ${stampJitter.y}px, 0) rotate(${-2.5 + stampJitter.rotation}deg)`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: EDITORIAL_THEME.typography.heroSans,
                      fontSize: '48px',
                      fontWeight: 900,
                      letterSpacing: '-0.03em',
                      textTransform: 'uppercase',
                      color: EDITORIAL_THEME.colors.textDark,
                    }}
                  >
                    EXPENSIVE
                  </span>
                </CutoutBadge>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Annotation */}
        <div
          style={{
            fontFamily: EDITORIAL_THEME.typography.handMarker,
            fontSize: '22px',
            color: EDITORIAL_THEME.colors.yellow,
            transform: 'rotate(-2deg)',
          }}
        >
          // real systems bite back
        </div>
      </div>
    </div>
  );
};
