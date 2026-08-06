import React from 'react';
import { BackgroundConfig } from '../types';
import { DEFAULT_BACKGROUND_CONFIG, getPresetById } from '../lib/backgroundLibrary';

interface Props {
  config?: BackgroundConfig;
  children: React.ReactNode;
  className?: string;
}

export const DocumentBackgroundRenderer: React.FC<Props> = ({
  config = DEFAULT_BACKGROUND_CONFIG,
  children,
  className = '',
}) => {
  const mergedConfig: BackgroundConfig = {
    ...DEFAULT_BACKGROUND_CONFIG,
    ...config,
  };

  const {
    category,
    presetId,
    color = '#ffffff',
    gradient = '',
    texturePattern = '',
    customImageUrl = '',
    fitMode = 'cover',
    opacity = 100,
    brightness = 100,
    contrast = 100,
    saturate = 100,
    blur = 0,
    scale = 100,
    positionX = 0,
    positionY = 0,
    rotation = 0,
    repeat = false,
    enableLegibilityGuard = true,
    guardOpacity = 15,
  } = mergedConfig;

  const preset = getPresetById(presetId);
  const isDark = preset?.isDark || ['solid-azul-petroleo', 'solid-preto', 'solid-bordo', 'solid-azul-marinho', 'solid-terracota', 'solid-verde-musgo', 'solid-verde-oliva'].includes(presetId || '') || category === 'social' || category === 'institutional';

  // Determine SVG pattern or overlay graphic for texture / pattern / social / institutional
  const renderPatternSvg = () => {
    switch (texturePattern) {
      case 'papel-reciclado':
      case 'papel-premium':
      case 'pergaminho':
      case 'algodao':
        return (
          <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none mix-blend-multiply" xmlns="http://www.w3.org/2000/svg">
            <filter id="paper-noise">
              <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
              <feColorMatrix type="matrix" values="0 0 0 0 0.5   0 0 0 0 0.45   0 0 0 0 0.4   0 0 0 0.25 0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#paper-noise)" />
          </svg>
        );

      case 'linho':
      case 'canvas':
        return (
          <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none mix-blend-overlay" xmlns="http://www.w3.org/2000/svg">
            <pattern id="linen-grid" width="8" height="8" patternUnits="userSpaceOnUse">
              <path d="M 0 0 L 8 0 M 0 4 L 8 4 M 0 0 L 0 8 M 4 0 L 4 8" fill="none" stroke="#000" strokeWidth="0.5" strokeOpacity="0.4" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#linen-grid)" />
          </svg>
        );

      case 'marmore':
        return (
          <svg className="absolute inset-0 w-full h-full opacity-25 pointer-events-none mix-blend-overlay" xmlns="http://www.w3.org/2000/svg">
            <filter id="marble-filter">
              <feTurbulence type="turbulence" baseFrequency="0.01 0.03" numOctaves="5" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="30" xChannelSelector="R" yChannelSelector="G" />
            </filter>
            <rect width="100%" height="100%" fill="#ffffff" filter="url(#marble-filter)" opacity="0.5" />
          </svg>
        );

      case 'madeira-clara':
      case 'madeira-escura':
        return (
          <svg className="absolute inset-0 w-full h-full opacity-25 pointer-events-none mix-blend-overlay" xmlns="http://www.w3.org/2000/svg">
            <pattern id="wood-lines" width="100" height="20" patternUnits="userSpaceOnUse">
              <path d="M0 5 Q 25 2, 50 5 T 100 5 M0 15 Q 25 12, 50 15 T 100 15" fill="none" stroke="#888" strokeWidth="0.8" opacity="0.5" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#wood-lines)" />
          </svg>
        );

      case 'concreto-claro':
        return (
          <svg className="absolute inset-0 w-full h-full opacity-35 pointer-events-none mix-blend-multiply" xmlns="http://www.w3.org/2000/svg">
            <filter id="concrete-noise">
              <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#concrete-noise)" opacity="0.15" />
          </svg>
        );

      case 'pontos':
        return (
          <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            <pattern id="dots-pat" width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="8" cy="8" r="1.5" fill="#334155" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#dots-pat)" />
          </svg>
        );

      case 'linhas-finas':
        return (
          <svg className="absolute inset-0 w-full h-full opacity-15 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            <pattern id="lines-pat" width="12" height="12" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="12" stroke="#334155" strokeWidth="1" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#lines-pat)" />
          </svg>
        );

      case 'hexagonos':
        return (
          <svg className="absolute inset-0 w-full h-full opacity-15 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            <pattern id="hex-pat" width="28" height="49" patternUnits="userSpaceOnUse">
              <path d="M14 0 L28 8 L28 24 L14 32 L0 24 L0 8 Z M14 49 L28 41 L28 25 L14 17 L0 25 L0 41 Z" fill="none" stroke="#334155" strokeWidth="0.8" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#hex-pat)" />
          </svg>
        );

      case 'geometricos':
        return (
          <svg className="absolute inset-0 w-full h-full opacity-15 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            <pattern id="geo-pat" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M0 0 L30 30 M30 0 L0 30" fill="none" stroke="#475569" strokeWidth="0.6" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#geo-pat)" />
          </svg>
        );

      case 'ondas':
        return (
          <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            <pattern id="waves-pat" width="60" height="30" patternUnits="userSpaceOnUse">
              <path d="M0 15 Q 15 0, 30 15 T 60 15" fill="none" stroke="#0284c7" strokeWidth="1" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#waves-pat)" />
          </svg>
        );

      case 'losangos':
        return (
          <svg className="absolute inset-0 w-full h-full opacity-15 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            <pattern id="diamond-pat" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M12 0 L24 12 L12 24 L0 12 Z" fill="none" stroke="#334155" strokeWidth="0.8" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#diamond-pat)" />
          </svg>
        );

      case 'quadriculado':
        return (
          <svg className="absolute inset-0 w-full h-full opacity-15 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            <pattern id="grid-pat" width="20" height="20" patternUnits="userSpaceOnUse">
              <rect width="20" height="20" fill="none" stroke="#334155" strokeWidth="0.5" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid-pat)" />
          </svg>
        );

      case 'social-sunset':
      case 'social-aqua':
      case 'social-lilas':
      case 'social-organicas':
      case 'social-bokeh':
      case 'social-ondas':
        return (
          <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
            {/* Glowing organic fluid shapes */}
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-pink-500/30 rounded-full blur-3xl animate-pulse" />
            <div className="absolute top-1/3 -right-24 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 left-1/4 w-[500px] h-[500px] bg-amber-400/20 rounded-full blur-3xl" />
          </div>
        );

      case 'social-neon':
        return (
          <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none bg-slate-950">
            <div className="absolute top-10 right-10 w-80 h-80 bg-fuchsia-600/40 rounded-full blur-3xl" />
            <div className="absolute bottom-10 left-10 w-96 h-96 bg-cyan-500/30 rounded-full blur-3xl" />
          </div>
        );

      case 'inst-azul':
      case 'inst-cinza':
      case 'inst-diagonais':
      case 'inst-laterais':
      case 'inst-geometria':
        return (
          <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
            {/* Elegant side framing stripe */}
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-blue-600 via-amber-500 to-blue-800" />
            <div className="absolute top-0 right-0 w-2 h-full bg-gradient-to-b from-blue-600 via-amber-500 to-blue-800 opacity-40" />
            {/* Corporate subtle diagonal pattern */}
            <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
              <pattern id="diag-inst" width="30" height="30" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="30" stroke="#ffffff" strokeWidth="2" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#diag-inst)" />
            </svg>
          </div>
        );

      default:
        return null;
    }
  };

  // Image fit object-fit mode
  let objectFitClass = 'object-cover';
  if (fitMode === 'contain') objectFitClass = 'object-contain';
  if (fitMode === 'fill') objectFitClass = 'object-fill';
  if (fitMode === 'center') objectFitClass = 'object-none object-center';

  // Base style computation
  const filterStyle = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturate}%) blur(${blur}px)`;
  const transformStyle = `scale(${scale / 100}) translate(${positionX}%, ${positionY}%) rotate(${rotation}deg)`;

  const hasGradient = Boolean(gradient && (category === 'gradient' || category === 'social' || gradient.includes('gradient')));
  const bgColor = color || (category === 'solid' || category === 'texture' || category === 'pattern' || category === 'institutional' ? color : undefined);

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      {/* BACKGROUND LAYER (z-0) */}
      <div
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none transition-all duration-300"
        style={{
          opacity: opacity / 100,
          filter: filterStyle,
          backgroundColor: bgColor || undefined,
          backgroundImage: hasGradient ? gradient : undefined,
        }}
      >
        {/* Render Custom Image if uploaded */}
        {category === 'custom' && customImageUrl && (
          <div
            className="w-full h-full relative overflow-hidden"
            style={{ transform: transformStyle }}
          >
            <img
              src={customImageUrl}
              alt="Plano de Fundo Customizado"
              className={`w-full h-full ${repeat ? 'repeat' : objectFitClass}`}
              style={{
                backgroundRepeat: repeat ? 'repeat' : 'no-repeat',
              }}
            />
          </div>
        )}

        {/* SVG Texture / Pattern Overlay */}
        {renderPatternSvg()}
      </div>

      {/* SMART LEGIBILITY GUARD OVERLAY LAYER (z-[1]) */}
      {enableLegibilityGuard && (
        <div
          className="absolute inset-0 z-[1] pointer-events-none transition-opacity duration-300"
          style={{
            backgroundColor: isDark ? 'rgba(15, 23, 42, 0.45)' : 'rgba(255, 255, 255, 0.35)',
            opacity: Math.max(0, Math.min(100, guardOpacity)) / 100,
            backdropFilter: isDark ? 'blur(1px)' : undefined,
          }}
        />
      )}

      {/* CONTENT LAYER (z-10) */}
      <div className="relative z-10 w-full h-full template-content-transparent">
        <style>{`
          .template-content-transparent > div,
          .template-content-transparent div[class*="w-[800px]"] {
            background-color: transparent !important;
          }
        `}</style>
        {children}
      </div>
    </div>
  );
};
