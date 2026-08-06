import React, { useState, useRef } from 'react';
import { PhotoItem, PhotoFitMode } from '../types';
import {
  Move,
  ZoomIn,
  ZoomOut,
  RotateCw,
  RotateCcw,
  Maximize2,
  Minimize2,
  Crosshair,
  Sliders,
  Check,
} from 'lucide-react';

interface Props {
  photo?: PhotoItem | null;
  fallbackUrl?: string;
  alt?: string;
  className?: string;
  imgClassName?: string;
  bgColor?: string;
  showCaptionOverlay?: boolean;
  captionBgClassName?: string;
  captionTextClassName?: string;
  onPositionChange?: (pos: { x: number; y: number }) => void;
  isEditingLayout?: boolean;
  onUpdatePhoto?: (updated: PhotoItem) => void;
  photoLabel?: string;
}

export const SmartPhotoFrame: React.FC<Props> = ({
  photo,
  fallbackUrl,
  alt = 'Foto do relatório',
  className = 'w-full h-full',
  imgClassName = '',
  bgColor = 'bg-slate-900',
  showCaptionOverlay = false,
  captionBgClassName = 'bg-black/60 backdrop-blur-xs text-white p-2',
  captionTextClassName = 'text-[9.5px]',
  onPositionChange,
  isEditingLayout = false,
  onUpdatePhoto,
  photoLabel,
}) => {
  const imageUrl = photo?.url || fallbackUrl;
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [showControlsMenu, setShowControlsMenu] = useState(false);

  const dragStartRef = useRef<{ startX: number; startY: number; initialPosX: number; initialPosY: number }>({
    startX: 0,
    startY: 0,
    initialPosX: 50,
    initialPosY: 50,
  });

  const touchDistanceRef = useRef<number | null>(null);

  if (!imageUrl) {
    return (
      <div className={`flex items-center justify-center text-slate-400 text-xs italic ${bgColor} ${className}`}>
        Sem imagem
      </div>
    );
  }

  const mode: PhotoFitMode = photo?.fitMode || 'smart';
  const posX = photo?.objectPosition?.x ?? 50;
  const posY = photo?.objectPosition?.y ?? 50;
  const zoom = photo?.zoom ?? 1;
  const rotation = photo?.rotation ?? 0;

  // Determine image object-fit and transform styles
  let objectFitClass = 'object-contain w-full h-full';
  
  switch (mode) {
    case 'contain':
      objectFitClass = 'object-contain w-full h-full';
      break;
    case 'cover':
      objectFitClass = 'object-cover w-full h-full';
      break;
    case 'original':
      objectFitClass = 'max-w-full max-h-full w-auto h-auto object-contain';
      break;
    case 'smart':
    default:
      objectFitClass = 'object-contain w-full h-full';
      break;
  }

  const transforms: string[] = [];
  if (zoom !== 1) transforms.push(`scale(${zoom})`);
  if (rotation !== 0) transforms.push(`rotate(${rotation}deg)`);

  const imgStyle: React.CSSProperties = {
    objectPosition: `${posX}% ${posY}%`,
    transform: transforms.length > 0 ? transforms.join(' ') : undefined,
    transformOrigin: `${posX}% ${posY}%`,
  };

  // Position change handlers (Mouse)
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!onPositionChange && !onUpdatePhoto) return;
    if (e.button !== 0) return; // Left click only
    setIsDragging(true);
    dragStartRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      initialPosX: posX,
      initialPosY: posY,
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const deltaX = e.clientX - dragStartRef.current.startX;
    const deltaY = e.clientY - dragStartRef.current.startY;

    const percentX = (deltaX / rect.width) * 100;
    const percentY = (deltaY / rect.height) * 100;

    const newX = Math.max(0, Math.min(100, Math.round(dragStartRef.current.initialPosX - percentX)));
    const newY = Math.max(0, Math.min(100, Math.round(dragStartRef.current.initialPosY - percentY)));

    if (onPositionChange) {
      onPositionChange({ x: newX, y: newY });
    } else if (onUpdatePhoto && photo) {
      onUpdatePhoto({ ...photo, objectPosition: { x: newX, y: newY } });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch handlers for mobile positioning & pinch zoom
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1 && (onPositionChange || onUpdatePhoto)) {
      setIsDragging(true);
      dragStartRef.current = {
        startX: e.touches[0].clientX,
        startY: e.touches[0].clientY,
        initialPosX: posX,
        initialPosY: posY,
      };
    } else if (e.touches.length === 2 && onUpdatePhoto && photo) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      touchDistanceRef.current = dist;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isDragging && e.touches.length === 1 && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const deltaX = e.touches[0].clientX - dragStartRef.current.startX;
      const deltaY = e.touches[0].clientY - dragStartRef.current.startY;

      const percentX = (deltaX / rect.width) * 100;
      const percentY = (deltaY / rect.height) * 100;

      const newX = Math.max(0, Math.min(100, Math.round(dragStartRef.current.initialPosX - percentX)));
      const newY = Math.max(0, Math.min(100, Math.round(dragStartRef.current.initialPosY - percentY)));

      if (onPositionChange) {
        onPositionChange({ x: newX, y: newY });
      } else if (onUpdatePhoto && photo) {
        onUpdatePhoto({ ...photo, objectPosition: { x: newX, y: newY } });
      }
    } else if (e.touches.length === 2 && touchDistanceRef.current && onUpdatePhoto && photo) {
      const currentDist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const factor = currentDist / touchDistanceRef.current;
      const newZoom = Math.max(1, Math.min(3, Math.round(zoom * factor * 100) / 100));
      onUpdatePhoto({ ...photo, zoom: newZoom });
      touchDistanceRef.current = currentDist;
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    touchDistanceRef.current = null;
  };

  // Quick helper updates
  const setFitMode = (newMode: PhotoFitMode) => {
    if (onUpdatePhoto && photo) {
      onUpdatePhoto({ ...photo, fitMode: newMode });
    }
  };

  const setZoomLevel = (newZoom: number) => {
    if (onUpdatePhoto && photo) {
      onUpdatePhoto({ ...photo, zoom: Math.max(1, Math.min(3, Math.round(newZoom * 10) / 10)) });
    }
  };

  const setRotationAngle = (deg: number) => {
    if (onUpdatePhoto && photo) {
      onUpdatePhoto({ ...photo, rotation: ((deg % 360) + 360) % 360 });
    }
  };

  const centerPhoto = () => {
    if (onPositionChange) {
      onPositionChange({ x: 50, y: 50 });
    } else if (onUpdatePhoto && photo) {
      onUpdatePhoto({ ...photo, objectPosition: { x: 50, y: 50 } });
    }
  };

  const resetAllTransforms = () => {
    if (onPositionChange) {
      onPositionChange({ x: 50, y: 50 });
    }
    if (onUpdatePhoto && photo) {
      onUpdatePhoto({
        ...photo,
        fitMode: 'smart',
        objectPosition: { x: 50, y: 50 },
        zoom: 1,
        rotation: 0,
      });
    }
  };

  const isInteractive = Boolean(isEditingLayout || onPositionChange || onUpdatePhoto);

  return (
    <div
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className={`relative overflow-hidden flex items-center justify-center ${bgColor} ${className} ${
        isEditingLayout ? 'ring-2 ring-blue-500 ring-offset-1 group' : ''
      } ${isInteractive ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : ''}`}
    >
      <img
        src={imageUrl}
        alt={alt}
        loading="lazy"
        draggable={false}
        className={`${objectFitClass} transition-transform duration-100 ease-out select-none ${imgClassName}`}
        style={imgStyle}
      />

      {/* Editing Overlay Badge and Interactive Floating Tools */}
      {isEditingLayout && (
        <>
          {/* Top Info Tag */}
          <div className="absolute top-1 left-1 z-20 flex items-center gap-1 bg-blue-600 text-white text-[9px] font-bold px-2 py-0.5 rounded shadow pointer-events-none">
            <Move className="w-2.5 h-2.5" />
            <span>{photoLabel || 'Foto Editable'}</span>
          </div>

          {/* Floating Diagramation Controls Menu */}
          <div className="absolute top-1 right-1 z-20 flex items-center gap-1 bg-slate-900/90 backdrop-blur-md p-1 rounded-lg shadow-lg border border-slate-700 text-white text-[10px]">
            <button
              type="button"
              onClick={() => setShowControlsMenu(!showControlsMenu)}
              className="p-1 hover:bg-slate-700 rounded text-amber-400 flex items-center gap-1 font-bold"
              title="Ajustes da Foto"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Ajustar</span>
            </button>
            <button
              type="button"
              onClick={centerPhoto}
              className="p-1 hover:bg-slate-700 rounded text-slate-200"
              title="Centralizar X/Y"
            >
              <Crosshair className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoomLevel(zoom + 0.15)}
              className="p-1 hover:bg-slate-700 rounded text-slate-200"
              title="Aumentar Zoom"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoomLevel(zoom - 0.15)}
              className="p-1 hover:bg-slate-700 rounded text-slate-200"
              title="Diminuir Zoom"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setRotationAngle(rotation + 90)}
              className="p-1 hover:bg-slate-700 rounded text-slate-200"
              title="Rotacionar 90°"
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Quick Floating Controls Popover */}
          {showControlsMenu && (
            <div
              className="absolute inset-x-2 top-8 z-30 bg-slate-900/95 text-white p-2.5 rounded-xl border border-slate-700 shadow-2xl space-y-2 text-[10px] animate-in fade-in zoom-in-95 duration-100"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center border-b border-slate-800 pb-1 font-bold text-amber-400">
                <span>Diagramação da Foto</span>
                <button
                  type="button"
                  onClick={() => setShowControlsMenu(false)}
                  className="text-slate-400 hover:text-white"
                >
                  <Check className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Fit Mode Switcher */}
              <div>
                <span className="text-[9px] text-slate-400 font-semibold block mb-1">Modo de Exibição:</span>
                <div className="grid grid-cols-4 gap-1">
                  {(['smart', 'contain', 'cover', 'original'] as PhotoFitMode[]).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setFitMode(m)}
                      className={`py-1 rounded text-[9px] font-bold uppercase transition ${
                        mode === m
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {m === 'smart' ? 'Auto' : m === 'contain' ? 'Ajustar' : m === 'cover' ? 'Preencher' : 'Original'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Zoom & Rotation Sliders */}
              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-800">
                <div>
                  <div className="flex justify-between text-[9px] text-slate-400 mb-0.5">
                    <span>Zoom:</span>
                    <span className="font-mono text-white">{Math.round(zoom * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="2.5"
                    step="0.05"
                    value={zoom}
                    onChange={(e) => setZoomLevel(parseFloat(e.target.value))}
                    className="w-full accent-amber-400 h-1 bg-slate-800 rounded cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-[9px] text-slate-400 mb-0.5">
                    <span>Rotação:</span>
                    <span className="font-mono text-white">{rotation}°</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="360"
                    step="15"
                    value={rotation}
                    onChange={(e) => setRotationAngle(parseInt(e.target.value, 10))}
                    className="w-full accent-amber-400 h-1 bg-slate-800 rounded cursor-pointer"
                  />
                </div>
              </div>

              {/* Reset Controls */}
              <div className="flex items-center justify-between pt-1 border-t border-slate-800">
                <button
                  type="button"
                  onClick={resetAllTransforms}
                  className="text-slate-400 hover:text-amber-400 text-[9px] flex items-center gap-1 underline"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Restaurar Padrão</span>
                </button>
                <button
                  type="button"
                  onClick={centerPhoto}
                  className="bg-blue-600/80 hover:bg-blue-600 text-white text-[9px] px-2 py-0.5 rounded font-bold"
                >
                  Centralizar
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {showCaptionOverlay && photo?.caption && (
        <div className={`absolute bottom-0 inset-x-0 ${captionBgClassName}`}>
          <p className={`${captionTextClassName} line-clamp-2 leading-tight`}>
            {photo.caption}
          </p>
        </div>
      )}
    </div>
  );
};


