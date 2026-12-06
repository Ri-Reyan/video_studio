import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL_THEME } from '../constants/theme';
import { KineticBeat } from '../types/motion-graphics';
import { CutoutBadge } from './CutoutBadge';
import {
  AnimatedCurvedArrow,
  AnimatedEkgSpike,
  AnimatedFrameBracket,
  AnimatedMultiplierCross,
  AnimatedWavyUnderline,
} from './HandDrawnSvg';
import { getStopMotionJitter } from '../utils/motion';

interface EditorialBeatRendererProps {
  beat: KineticBeat;
}

/**
 * Generic renderer that maps structured KineticBeat definitions into
 * visual counterpoint overlays adhering to the 35-45% screen budget.
 */
export const EditorialBeatRenderer: React.FC<EditorialBeatRendererProps> = ({
  beat,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const startFrame = Math.round(beat.startInSeconds * fps);
  const endFrame = Math.round(beat.endInSeconds * fps);

  if (frame < startFrame || frame > endFrame) {
    return null;
  }

  // If beat provides a custom scene component override, render it directly
  if (beat.renderScene && (typeof beat.renderScene === 'function' || typeof beat.renderScene === 'string')) {
    const CustomScene = beat.renderScene;
    return <CustomScene />;
  }

  const localFrame = frame - startFrame;
  const exitOpacity = interpolate(frame, [endFrame - 8, endFrame], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // =========================================================================
  // LAYOUT 1: PERIMETER CALLOUT (Top-Left Stamp + Badge + Arrow)
  // =========================================================================
  if (beat.layout === 'perimeter-callout') {
    const mythSpr = spring({
      frame: localFrame - 4,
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

    const badgeSpr = spring({
      frame: localFrame - 18,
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

    const arrowProgress = interpolate(localFrame, [28, 44], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    const jitter = getStopMotionJitter(frame, 1);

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
          {beat.title && (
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
              {beat.title}
            </div>
          )}

          {localFrame >= 18 && beat.badgeText && (
            <div
              style={{
                transform: `scale(${badgeScale})`,
                opacity: badgeOpacity,
              }}
            >
              <CutoutBadge
                backgroundColor={
                  beat.badgeColor || EDITORIAL_THEME.colors.crimson
                }
                borderColor={EDITORIAL_THEME.colors.paper}
                rotation={-3}
                style={{
                  padding: '6px 18px',
                  borderRadius: '6px',
                  transform: `translate3d(${jitter.x}px, ${jitter.y}px, 0) rotate(${-3 + jitter.rotation}deg)`,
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
                  {beat.badgeText}
                </span>
              </CutoutBadge>
            </div>
          )}
        </div>

        {localFrame >= 28 && (
          <AnimatedCurvedArrow
            progress={arrowProgress}
            color={beat.badgeColor || EDITORIAL_THEME.colors.crimson}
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

        {beat.annotation && (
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
            {beat.annotation}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // LAYOUT 2: TRANSLUCENT LEFT-THIRD PANEL
  // =========================================================================
  if (beat.layout === 'side-panel-left') {
    const panelSpr = spring({
      frame: localFrame,
      fps,
      config: EDITORIAL_THEME.spring.snappyReveal,
    });
    const panelX = interpolate(panelSpr, [0, 1], [-350, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    const leadSpr = spring({
      frame: localFrame - 15,
      fps,
      config: EDITORIAL_THEME.spring.snappyReveal,
    });
    const leadOpacity = interpolate(leadSpr, [0, 1], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    const heroSpr = spring({
      frame: localFrame - 28,
      fps,
      config: EDITORIAL_THEME.spring.heroSlam,
    });
    const heroScale = interpolate(heroSpr, [0, 1], [1.5, 1.0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const heroOpacity = interpolate(heroSpr, [0, 0.3, 1], [0, 0.9, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    const subSpr = spring({
      frame: localFrame - 60,
      fps,
      config: EDITORIAL_THEME.spring.snappyReveal,
    });
    const subOpacity = interpolate(subSpr, [0, 1], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    const stampSpr = spring({
      frame: localFrame - 75,
      fps,
      config: EDITORIAL_THEME.spring.heroSlam,
    });
    const stampScale = interpolate(stampSpr, [0, 1], [1.55, 1.0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const stampOpacity = interpolate(stampSpr, [0, 0.3, 1], [0, 0.9, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    const blink = Math.floor(frame / 15) % 2 === 0;
    const jitter = getStopMotionJitter(frame, 2);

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
          {/* Status Indicator */}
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

          {/* Typography Stack */}
          <div
            style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}
          >
            {beat.leadText && (
              <div>
                <div
                  style={{
                    fontFamily: EDITORIAL_THEME.typography.mono,
                    fontSize: '18px',
                    fontWeight: 800,
                    letterSpacing: '0.1em',
                    color: EDITORIAL_THEME.colors.textMuted,
                    textTransform: 'uppercase',
                    opacity: leadOpacity,
                    marginBottom: '2px',
                  }}
                >
                  {beat.leadText}
                </div>
                {beat.heroText && (
                  <div
                    style={{
                      fontFamily: EDITORIAL_THEME.typography.heroSans,
                      fontSize: '76px',
                      fontWeight: 900,
                      letterSpacing: '-0.04em',
                      lineHeight: 0.95,
                      color: EDITORIAL_THEME.colors.textWhite,
                      textTransform: 'uppercase',
                      transform: `scale(${heroScale})`,
                      transformOrigin: 'left center',
                      opacity: heroOpacity,
                    }}
                  >
                    {beat.heroText}
                  </div>
                )}
              </div>
            )}

            <div
              style={{
                width: '100%',
                height: '1px',
                backgroundColor: 'rgba(245, 242, 235, 0.15)',
              }}
            />

            {beat.subText && (
              <div>
                <div
                  style={{
                    fontFamily: EDITORIAL_THEME.typography.editorialSerif,
                    fontSize: '30px',
                    fontStyle: 'italic',
                    fontWeight: 600,
                    color: EDITORIAL_THEME.colors.paper,
                    opacity: subOpacity,
                    marginBottom: '6px',
                  }}
                >
                  {beat.subText}
                </div>

                {localFrame >= 75 && beat.accentStamp && (
                  <div
                    style={{
                      display: 'inline-flex',
                      transform: `scale(${stampScale})`,
                      transformOrigin: 'left center',
                      opacity: stampOpacity,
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
                        transform: `translate3d(${jitter.x}px, ${jitter.y}px, 0) rotate(${-2.5 + jitter.rotation}deg)`,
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
                        {beat.accentStamp}
                      </span>
                    </CutoutBadge>
                  </div>
                )}
              </div>
            )}
          </div>

          {beat.annotation && (
            <div
              style={{
                fontFamily: EDITORIAL_THEME.typography.handMarker,
                fontSize: '22px',
                color: EDITORIAL_THEME.colors.yellow,
                transform: 'rotate(-2deg)',
              }}
            >
              {beat.annotation}
            </div>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // LAYOUT 3: FLOATING CARDS (RIGHT SIDE)
  // =========================================================================
  if (beat.layout === 'floating-cards-right') {
    const card1Spr = spring({
      frame: localFrame - 6,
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

    const card2Spr = spring({
      frame: localFrame - 38,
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

    const ekgProgress = interpolate(localFrame, [52, 75], [0, 1], {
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

        {beat.metrics && (
          <>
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
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      gap: '8px',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: EDITORIAL_THEME.typography.heroSans,
                        fontSize: '42px',
                        fontWeight: 900,
                        color: EDITORIAL_THEME.colors.yellow,
                        lineHeight: 1,
                      }}
                    >
                      {beat.metrics.fastVal}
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
                      {beat.metrics.fastLabel}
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

            {localFrame >= 38 && (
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
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '6px',
                    }}
                  >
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
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'baseline',
                        gap: '10px',
                      }}
                    >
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
                        {beat.metrics.slowVal}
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
                        {beat.metrics.slowLabel}
                      </span>
                    </div>

                    {localFrame >= 52 && (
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
          </>
        )}
      </div>
    );
  }

  // =========================================================================
  // LAYOUT 4: DIAGONAL EQUATION CLUSTER
  // =========================================================================
  if (beat.layout === 'diagonal-equation') {
    const term1Spr = spring({
      frame: localFrame - 3,
      fps,
      config: EDITORIAL_THEME.spring.heroSlam,
    });
    const term1Scale = interpolate(term1Spr, [0, 1], [1.5, 1.0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const term1Opacity = interpolate(term1Spr, [0, 0.3, 1], [0, 0.9, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    const crossProgress = interpolate(localFrame, [23, 39], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    const term2Spr = spring({
      frame: localFrame - 35,
      fps,
      config: EDITORIAL_THEME.spring.heroSlam,
    });
    const term2Scale = interpolate(term2Spr, [0, 1], [1.55, 1.0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const term2Opacity = interpolate(term2Spr, [0, 0.3, 1], [0, 0.9, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    const underlineProgress = interpolate(localFrame, [49, 67], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    const tagSpr = spring({
      frame: localFrame - 70,
      fps,
      config: EDITORIAL_THEME.spring.snappyReveal,
    });
    const tagOpacity = interpolate(tagSpr, [0, 1], [0, 1], {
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
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse at 40% 40%, rgba(13, 17, 23, 0.6) 0%, rgba(13, 17, 23, 0.15) 70%)',
          }}
        />

        {beat.equation && (
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              padding: '60px 80px',
              boxSizing: 'border-box',
            }}
          >
            {/* Term 1 */}
            <div
              style={{
                position: 'absolute',
                left: 80,
                top: 70,
                transform: `scale(${term1Scale})`,
                transformOrigin: 'left center',
                opacity: term1Opacity,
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
                {beat.equation.term1}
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

            {/* Operator: Multiplier Cross */}
            {localFrame >= 23 && (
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

            {/* Term 2 */}
            {localFrame >= 35 && (
              <div
                style={{
                  position: 'absolute',
                  left: 440,
                  top: 215,
                  display: 'inline-flex',
                  flexDirection: 'column',
                  transform: `scale(${term2Scale})`,
                  transformOrigin: 'left center',
                  opacity: term2Opacity,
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
                  {beat.equation.term2}
                </span>

                {localFrame >= 49 && (
                  <AnimatedWavyUnderline
                    progress={underlineProgress}
                    color={EDITORIAL_THEME.colors.crimson}
                    strokeWidth={7}
                    width={330}
                    height={26}
                    style={{ marginTop: '2px' }}
                  />
                )}
              </div>
            )}

            {/* Sub-tag Badge */}
            {localFrame >= 70 && beat.equation.tag && (
              <div
                style={{
                  position: 'absolute',
                  bottom: 45,
                  right: 60,
                  opacity: tagOpacity,
                }}
              >
                <CutoutBadge
                  backgroundColor="rgba(15, 17, 21, 0.88)"
                  borderColor={EDITORIAL_THEME.colors.paper}
                  rotation={2}
                  style={{ padding: '8px 18px', borderRadius: '6px' }}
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
                    {beat.equation.tag}
                  </span>
                </CutoutBadge>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // LAYOUT 5: CORNER INDEX TAG & FRAMING BRACKET
  // =========================================================================
  if (beat.layout === 'corner-index-tag') {
    const tagSpr = spring({
      frame: localFrame - 2,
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

    const bracketProgress = interpolate(localFrame, [14, 44], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    const recBlink = Math.floor(frame / 18) % 2 === 0;
    const jitter = getStopMotionJitter(frame, 5);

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
        {localFrame >= 14 && (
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

        {beat.indexTag && (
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
              <span>{beat.indexTag.timecode || 'REC [30.00s]'}</span>
            </div>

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
              {beat.indexTag.logId}
            </div>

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
              {beat.indexTag.seriesTitle}
            </div>
          </div>
        )}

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
  }

  return null;
};
