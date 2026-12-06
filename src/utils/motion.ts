import { interpolate, spring } from 'remotion';
import { EDITORIAL_THEME } from '../constants/theme';
import { StopMotionTransform } from '../types/motion-graphics';

/**
 * Generates an analog 3-4 FPS stepped stop-motion jitter.
 * Prevents elements from looking like sterile digital floats.
 */
export function getStopMotionJitter(
  frame: number,
  seed: number = 0,
  stepFrames: number = 4
): StopMotionTransform {
  const step = Math.floor(frame / stepFrames) + seed;
  const rotations = [-2.5, 1.8, -1.2, 2.4, -0.8, 1.6, -1.9, 0.9];
  const transX = [-2, 3, -1, 2, -3, 1, -2, 2];
  const transY = [2, -2, 3, -1, 1, -2, 2, -1];
  
  const idx = Math.abs(step) % rotations.length;
  return {
    rotation: rotations[idx],
    x: transX[idx],
    y: transY[idx],
  };
}

/**
 * Aggressive spring impact physics calculation.
 * Returns { scale, opacity, translateY }.
 */
export function calculateHeroSlam(
  frame: number,
  startFrame: number,
  fps: number = 30
) {
  const spr = spring({
    frame: frame - startFrame,
    fps,
    config: EDITORIAL_THEME.spring.heroSlam,
  });

  const scale = interpolate(spr, [0, 1], [1.6, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity = interpolate(spr, [0, 0.25, 1], [0, 0.9, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(spr, [0, 1], [35, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return { spr, scale, opacity, translateY };
}
