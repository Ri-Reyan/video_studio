import React from 'react';

interface TornPaperEdgeProps {
  color?: string;
  orientation?: 'top' | 'bottom' | 'left' | 'right';
  height?: number;
  width?: number;
  style?: React.CSSProperties;
}

/**
 * Organic SVG torn-paper edge divider.
 * Creates an authentic analog zine ripped-paper edge.
 */
export const TornPaperEdge: React.FC<TornPaperEdgeProps> = ({
  color = '#3B131E',
  orientation = 'top',
  height = 48,
  width = 960,
  style,
}) => {
  // Jagged paper tear coordinates spanning 960px
  const points = [
    'M 0 0',
    'L 960 0',
    'L 960 22',
    'L 925 36',
    'L 890 18',
    'L 855 42',
    'L 820 25',
    'L 780 44',
    'L 745 20',
    'L 710 38',
    'L 670 24',
    'L 630 46',
    'L 590 22',
    'L 550 40',
    'L 510 18',
    'L 470 38',
    'L 430 20',
    'L 390 42',
    'L 350 24',
    'L 310 44',
    'L 270 20',
    'L 230 38',
    'L 190 22',
    'L 150 42',
    'L 110 24',
    'L 70 40',
    'L 35 22',
    'L 0 36',
    'Z',
  ].join(' ');

  const isFlipped = orientation === 'bottom';

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        width,
        height,
        transform: isFlipped ? 'scaleY(-1)' : undefined,
        pointerEvents: 'none',
        zIndex: 5,
        ...style,
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox="0 0 960 48"
        preserveAspectRatio="none"
        style={{ display: 'block', width: '100%', height: '100%' }}
      >
        {/* Subtle white ripped paper fiber edge shadow */}
        <path
          d={points}
          fill="#F5F2EB"
          transform="translate(0, 3)"
          opacity={0.8}
        />
        {/* Main colored torn sheet */}
        <path d={points} fill={color} />
      </svg>
    </div>
  );
};
