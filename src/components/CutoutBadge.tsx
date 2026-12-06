import React from 'react';
import { useCurrentFrame } from 'remotion';
import { EDITORIAL_THEME } from '../constants/theme';
import { CutoutBadgeProps } from '../types/motion-graphics';
import { getStopMotionJitter } from '../utils/motion';

/**
 * Analog mixed-media paper cutout badge.
 * Features a tactile 3px solid paper-cut border, deep drop shadow,
 * and stepped stop-motion rotational wobble.
 */
export const CutoutBadge: React.FC<CutoutBadgeProps> = ({
  children,
  backgroundColor = EDITORIAL_THEME.colors.crimson,
  borderColor = EDITORIAL_THEME.colors.paper,
  textColor = EDITORIAL_THEME.colors.textWhite,
  rotation = 0,
  style,
  enableWobble = true,
}) => {
  const frame = useCurrentFrame();
  const wobble = enableWobble ? getStopMotionJitter(frame, Math.round(rotation * 10)) : { rotation: 0, x: 0, y: 0 };
  const totalRotation = rotation + wobble.rotation;

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor,
        color: textColor,
        border: `3px solid ${borderColor}`,
        borderRadius: '8px',
        padding: '8px 18px',
        boxShadow: EDITORIAL_THEME.cutout.boxShadow,
        transform: `translate3d(${wobble.x}px, ${wobble.y}px, 0) rotate(${totalRotation}deg)`,
        willChange: 'transform',
        userSelect: 'none',
        ...style,
      }}
    >
      {children}
    </div>
  );
};
