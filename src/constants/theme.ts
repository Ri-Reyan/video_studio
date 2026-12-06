/**
 * Design tokens and typography configurations for 960x540 (16:9)
 * Funky Editorial Mixed-Media Kinetic Typography & Motion Graphics.
 */

export const EDITORIAL_THEME = {
  canvas: {
    width: 960,
    height: 540,
    fps: 30,
    durationInFrames: 832, // 27.72s @ 30fps
  },

  colors: {
    // Stage & Editorial Color-Block Backdrops
    burgundy: '#3B131E', // Deep editorial burgundy
    paper: '#F5F2EB',    // Warm off-white paper
    paperCream: '#F5F0E6', // Inverted stamp cream
    charcoal: '#0F1115', // Midnight deep charcoal
    
    // High-Impact Accents & Highlights
    crimson: '#FF3B30',  // Aggressive warning crimson
    yellow: '#FFD60A',   // Cyber gold / yellow
    green: '#2EA043',    // Engineering emerald green
    cyan: '#00E5FF',     // HUD electric cyan
    
    // Base Typography
    textWhite: '#FFFFFF',
    textDark: '#121214',
    textMuted: '#94A3B8',
  },

  typography: {
    // 1. Heavy Condensed/Geometric Sans-Serif for massive hero slams
    heroSans:
      "'Space Grotesk', 'Impact', 'Trebuchet MS', 'Arial Black', sans-serif",
    
    // 2. Editorial Serif & Italic for graceful contrasting accents
    editorialSerif:
      "'Playfair Display', 'Instrument Serif', 'Georgia', 'Times New Roman', serif",
    
    // 3. Raw Marker & Handwriting for tactile, human notes
    handMarker:
      "'Caveat', 'Permanent Marker', 'Brush Script MT', cursive",
    
    // 4. Monospace Terminal / HUD font
    mono:
      "'JetBrains Mono', 'Fira Code', 'Liberation Mono', 'DejaVu Sans Mono', monospace",
  },

  // Aggressive snappy spring physics for hero impacts and slams
  spring: {
    heroSlam: {
      damping: 11,
      stiffness: 280,
      mass: 0.5,
    },
    snappyReveal: {
      damping: 14,
      stiffness: 240,
      mass: 0.6,
    },
    gentleSettle: {
      damping: 18,
      stiffness: 180,
      mass: 0.8,
    },
  },

  // Paper-cut mixed-media aesthetics
  cutout: {
    border: '3px solid #F5F2EB',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45), 0 2px 6px rgba(0, 0, 0, 0.3)',
    darkBoxShadow: '0 8px 24px rgba(0, 0, 0, 0.6), 0 2px 8px rgba(0, 0, 0, 0.4)',
  },
} as const;
