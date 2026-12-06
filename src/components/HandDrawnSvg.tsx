import React from 'react';
import { interpolate } from 'remotion';

interface AnimatedSvgProps {
  progress: number; // 0 to 1
  color?: string;
  strokeWidth?: number;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

/**
 * Animated hand-drawn curved arrow pointing from top-left towards notebook focal point.
 */
export const AnimatedCurvedArrow: React.FC<AnimatedSvgProps> = ({
  progress,
  color = '#FF3B30',
  strokeWidth = 4,
  width = 160,
  height = 130,
  style,
}) => {
  const pathLength = 220;
  const strokeDashoffset = interpolate(progress, [0, 1], [pathLength, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{
        overflow: 'visible',
        pointerEvents: 'none',
        filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.6))',
        ...style,
      }}
    >
      {/* Curved arrow stem */}
      <path
        d="M 15 15 Q 90 20, 125 85"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={pathLength}
        strokeDashoffset={strokeDashoffset}
      />
      {/* Arrowhead side 1 */}
      <path
        d="M 100 78 L 128 88"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={40}
        strokeDashoffset={interpolate(progress, [0.7, 1], [40, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })}
      />
      {/* Arrowhead side 2 */}
      <path
        d="M 124 64 L 128 88"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={40}
        strokeDashoffset={interpolate(progress, [0.7, 1], [40, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })}
      />
    </svg>
  );
};

/**
 * Animated EKG / Latency spike waveform line.
 */
export const AnimatedEkgSpike: React.FC<AnimatedSvgProps> = ({
  progress,
  color = '#FF3B30',
  strokeWidth = 3.5,
  width = 240,
  height = 50,
  style,
}) => {
  const pathLength = 320;
  const strokeDashoffset = interpolate(progress, [0, 1], [pathLength, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{
        overflow: 'visible',
        pointerEvents: 'none',
        filter: 'drop-shadow(0 2px 8px rgba(255,59,48,0.5))',
        ...style,
      }}
    >
      <path
        d="M 0 25 L 60 25 L 75 20 L 85 36 L 98 4 L 112 44 L 124 18 L 135 28 L 145 25 L 240 25"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={pathLength}
        strokeDashoffset={strokeDashoffset}
      />
    </svg>
  );
};

/**
 * Animated hand-drawn multiplication symbol (×).
 */
export const AnimatedMultiplierCross: React.FC<AnimatedSvgProps> = ({
  progress,
  color = '#FFD60A',
  strokeWidth = 6,
  width = 44,
  height = 44,
  style,
}) => {
  const pathLength = 60;
  const strokeDashoffset = interpolate(progress, [0, 1], [pathLength, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{
        overflow: 'visible',
        pointerEvents: 'none',
        filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.6))',
        ...style,
      }}
    >
      <path
        d="M 8 8 Q 22 22, 36 36"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={pathLength}
        strokeDashoffset={strokeDashoffset}
      />
      <path
        d="M 36 8 Q 22 22, 8 36"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={pathLength}
        strokeDashoffset={strokeDashoffset}
      />
    </svg>
  );
};

/**
 * Animated hand-drawn organic wavy underline stroke.
 */
export const AnimatedWavyUnderline: React.FC<AnimatedSvgProps> = ({
  progress,
  color = '#FF3B30',
  strokeWidth = 6,
  width = 300,
  height = 24,
  style,
}) => {
  const pathLength = 340;
  const strokeDashoffset = interpolate(progress, [0, 1], [pathLength, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{
        display: 'block',
        overflow: 'visible',
        pointerEvents: 'none',
        filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.5))',
        ...style,
      }}
    >
      <path
        d={`M 4 12 Q ${width * 0.25} 4, ${width * 0.5} 14 T ${width - 6} 10`}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={pathLength}
        strokeDashoffset={strokeDashoffset}
      />
    </svg>
  );
};

/**
 * Animated hand-drawn bracket framing the notebook area without covering it.
 */
export const AnimatedFrameBracket: React.FC<AnimatedSvgProps> = ({
  progress,
  color = '#FFD60A',
  strokeWidth = 3,
  width = 360,
  height = 280,
  style,
}) => {
  const pathLength = 500;
  const strokeDashoffset = interpolate(progress, [0, 1], [pathLength, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{
        overflow: 'visible',
        pointerEvents: 'none',
        filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.7))',
        ...style,
      }}
    >
      {/* Top-left corner mark */}
      <path
        d="M 60 15 L 15 15 L 15 60"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={pathLength}
        strokeDashoffset={strokeDashoffset}
      />
      {/* Bottom-right corner mark */}
      <path
        d={`M ${width - 60} ${height - 15} L ${width - 15} ${height - 15} L ${width - 15} ${height - 60}`}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={pathLength}
        strokeDashoffset={strokeDashoffset}
      />
    </svg>
  );
};
