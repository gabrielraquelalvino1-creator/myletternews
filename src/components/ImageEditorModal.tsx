import React, { useState, useEffect, useCallback } from 'react';
import Cropper, { Area, Point } from 'react-easy-crop';
import {
  RotateCw,
  RotateCcw,
  FlipHorizontal,
  ZoomIn,
  ZoomOut,
  Check,
  X,
  Crop as CropIcon,
  Sparkles,
  RefreshCw,
  Move
} from 'lucide-react';
import { ProcessedImageResult } from '../lib/storageHelper';

export interface CropPreset {
  id: string;
  name: string;
  ratio: number | null; // width / height ratio, or null for free
  description: string;
}

export const ASPECT_RATIO_PRESETS: CropPreset[] = [
  { id: 'free', name: 'Livre', ratio: null, description: 'Sem restrição de proporção' },
  { id: '1:1', name: '1:1 (Quadrado)', ratio: 1, description: 'Instagram / Perfil' },
  { id: '4:5', name: '4:5 (Feed)', ratio: 4 / 5, description: 'Instagram Feed (1080×1350)' },
  { id: '9:16', name: '9:16 (Stories)', ratio: 9 / 16, description: 'Stories / Reels / TikTok' },
  { id: '16:9', name: '16:9 (Horizontal)', ratio: 16 / 9, description: 'Widescreen / YouTube' },
  { id: '4:3', name: '4:3 (Foto)', ratio: 4 / 3, description: 'Câmeras padrão' },
  { id: '3:2', name: '3:2 (Fotografia)', ratio: 3 / 2, description: 'Câmeras DSLR' },
  { id: 'A4', name: 'A4 (Relatório)', ratio: 210 / 297, description: 'Formatos de impressão A4' },
];

interface Props {
  file: File;
  fileIndex: number;
  totalFiles: number;
  onConfirm: (processedResult: ProcessedImageResult) => void;
  onSkip: () => void;
  onCancelAll: () => void;
}

// Helper functions for canvas crop processing
function createImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.addEventListener('load', () => resolve(image));
    image.addEventListener('error', (error) => reject(error));
    image.setAttribute('crossOrigin', 'anonymous');
    image.src = url;
  });
}

function rotateSize(width: number, height: number, rotation: number) {
  const rotRad = (rotation * Math.PI) / 180;
  return {
    width: Math.abs(Math.cos(rotRad) * width) + Math.abs(Math.sin(rotRad) * height),
    height: Math.abs(Math.sin(rotRad) * width) + Math.abs(Math.cos(rotRad) * height),
  };
}

async function getCroppedImg(
  imageSrc: string,
  pixelCrop: Area,
  rotation = 0,
  flipH = false
): Promise<ProcessedImageResult> {
  const image = await createImage(imageSrc);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    throw new Error('Não foi possível obter contexto de edição de imagem.');
  }

  const rotRad = (rotation * Math.PI) / 180;

  // Calculate bounding box size after rotation
  const { width: bBoxWidth, height: bBoxHeight } = rotateSize(image.width, image.height, rotation);

  canvas.width = bBoxWidth;
  canvas.height = bBoxHeight;

  ctx.translate(bBoxWidth / 2, bBoxHeight / 2);
  ctx.rotate(rotRad);
  ctx.scale(flipH ? -1 : 1, 1);
  ctx.translate(-image.width / 2, -image.height / 2);

  ctx.drawImage(image, 0, 0);

  // Now create the final cropped canvas
  const croppedCanvas = document.createElement('canvas');
  const croppedCtx = croppedCanvas.getContext('2d');

  if (!croppedCtx) {
    throw new Error('Não foi possível criar canvas para exportação.');
  }

  // Output max width for performance and quality (max 2000px)
  const targetWidth = Math.min(2000, Math.max(600, Math.round(pixelCrop.width)));
  const scale = targetWidth / pixelCrop.width;
  const targetHeight = Math.round(pixelCrop.height * scale);

  croppedCanvas.width = targetWidth;
  croppedCanvas.height = targetHeight;

  croppedCtx.fillStyle = '#FFFFFF';
  croppedCtx.fillRect(0, 0, targetWidth, targetHeight);

  croppedCtx.drawImage(
    canvas,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    targetWidth,
    targetHeight
  );

  const fullDataUrl = croppedCanvas.toDataURL('image/jpeg', 0.85);

  // Thumbnail creation (400px wide)
  const thumbCanvas = document.createElement('canvas');
  const thumbWidth = 400;
  const thumbHeight = Math.max(1, Math.round(thumbWidth * (targetHeight / targetWidth)));
  thumbCanvas.width = thumbWidth;
  thumbCanvas.height = thumbHeight;
  const thumbCtx = thumbCanvas.getContext('2d');
  if (thumbCtx) {
    thumbCtx.drawImage(croppedCanvas, 0, 0, thumbWidth, thumbHeight);
  }
  const thumbDataUrl = thumbCanvas.toDataURL('image/jpeg', 0.7);

  const orientation =
    targetWidth > targetHeight ? 'landscape' : targetWidth < targetHeight ? 'portrait' : 'square';

  return {
    dataUrl: fullDataUrl,
    thumbnailDataUrl: thumbDataUrl,
    width: targetWidth,
    height: targetHeight,
    orientation,
  };
}

export const ImageEditorModal: React.FC<Props> = ({
  file,
  fileIndex,
  totalFiles,
  onConfirm,
  onSkip,
  onCancelAll,
}) => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Cropper state
  const [crop, setCrop] = useState<Point>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState<number>(1);
  const [rotation, setRotation] = useState<number>(0);
  const [flipH, setFlipH] = useState<boolean>(false);
  const [selectedPreset, setSelectedPreset] = useState<CropPreset>(ASPECT_RATIO_PRESETS[0]);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [processing, setProcessing] = useState<boolean>(false);

  // Read file as data URL
  useEffect(() => {
    setLoading(true);
    setLoadError(null);
    setRotation(0);
    setFlipH(false);
    setZoom(1);
    setCrop({ x: 0, y: 0 });

    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (result) {
        setImageSrc(result);
        setLoading(false);
      } else {
        setLoadError('Não foi possível ler o arquivo de imagem.');
        setLoading(false);
      }
    };

    reader.onerror = () => {
      setLoadError('Erro ao acessar a imagem no dispositivo.');
      setLoading(false);
    };
  }, [file]);

  const onCropComplete = useCallback((_croppedArea: Area, croppedPixels: Area) => {
    setCroppedAreaPixels(croppedPixels);
  }, []);

  const handleRotate = (deg: number) => {
    setRotation((prev) => (prev + deg + 360) % 360);
  };

  const handleReset = () => {
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setRotation(0);
    setFlipH(false);
    setSelectedPreset(ASPECT_RATIO_PRESETS[0]);
  };

  const handleConfirmEdit = async () => {
    if (!imageSrc || !croppedAreaPixels) return;

    setProcessing(true);
    try {
      const croppedResult = await getCroppedImg(
        imageSrc,
        croppedAreaPixels,
        rotation,
        flipH
      );
      onConfirm(croppedResult);
    } catch (err: any) {
      console.error('Erro ao recortar imagem:', err);
      // Fallback skip crop
      onSkip();
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden my-auto flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="p-4 sm:px-6 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center border border-blue-500/30">
              <CropIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-100 flex items-center gap-2">
                <span>Ajuste & Enquadramento da Foto</span>
                {totalFiles > 1 && (
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                    Foto {fileIndex} de {totalFiles}
                  </span>
                )}
              </h3>
              <p className="text-xs text-slate-400 truncate max-w-xs sm:max-w-md">
                {file.name} ({(file.size / (1024 * 1024)).toFixed(2)} MB)
              </p>
            </div>
          </div>

          <button
            onClick={onCancelAll}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
            title="Cancelar upload de fotos"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 flex-1">

          {/* Loading / Error States */}
          {loading && (
            <div className="py-24 text-center space-y-3">
              <Sparkles className="w-8 h-8 text-blue-400 animate-spin mx-auto" />
              <p className="text-sm text-slate-300 font-medium">Carregando foto para ajuste...</p>
            </div>
          )}

          {loadError && (
            <div className="p-5 bg-rose-950/60 border border-rose-800/80 rounded-xl text-rose-200 text-xs leading-relaxed space-y-3">
              <p className="font-bold text-sm text-rose-400 flex items-center gap-2">
                <span>⚠️ Não foi possível carregar imagem</span>
              </p>
              <p>{loadError}</p>
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={onSkip}
                  className="px-4 py-2 bg-rose-900 hover:bg-rose-800 text-white font-bold rounded-lg transition"
                >
                  Pular Esta Foto
                </button>
                <button
                  onClick={onCancelAll}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-lg transition"
                >
                  Cancelar
                </button>
              </div>
            </div>
          )}

          {!loading && !loadError && imageSrc && (
            <>
              {/* Aspect Ratio Presets */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Formatos de Enquadramento
                </label>
                <div className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-thin">
                  {ASPECT_RATIO_PRESETS.map((preset) => {
                    const isSelected = selectedPreset.id === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setSelectedPreset(preset)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition flex items-center gap-1.5 border cursor-pointer ${
                          isSelected
                            ? 'bg-blue-600 text-white border-blue-400 shadow-md shadow-blue-600/30'
                            : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:bg-slate-700/80'
                        }`}
                        title={preset.description}
                      >
                        <span>{preset.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Cropper Workspace */}
              <div className="relative w-full h-72 sm:h-96 bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden select-none">
                <Cropper
                  image={imageSrc}
                  crop={crop}
                  zoom={zoom}
                  rotation={rotation}
                  aspect={selectedPreset.ratio || undefined}
                  onCropChange={setCrop}
                  onRotationChange={setRotation}
                  onCropComplete={onCropComplete}
                  onZoomChange={setZoom}
                  showGrid={true}
                  style={{
                    containerStyle: {
                      width: '100%',
                      height: '100%',
                      transform: flipH ? 'scaleX(-1)' : 'none',
                    },
                    cropAreaStyle: {
                      borderColor: '#3b82f6',
                      boxShadow: '0 0 0 9999px rgba(15, 23, 42, 0.75)',
                    },
                  }}
                />

                {/* Gesture hint */}
                <div className="absolute bottom-3 left-3 bg-slate-900/90 backdrop-blur px-3 py-1 rounded-full text-[11px] text-slate-300 border border-slate-800 flex items-center gap-1.5 pointer-events-none shadow-md">
                  <Move className="w-3.5 h-3.5 text-blue-400" />
                  <span>Arraste ou dê zoom para ajustar a foto</span>
                </div>
              </div>

              {/* Control Toolbar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-800/40 border border-slate-800 p-3.5 rounded-xl">
                {/* Zoom Control */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-bold text-slate-300">
                    <span className="flex items-center gap-1.5">
                      <ZoomIn className="w-4 h-4 text-blue-400" /> Zoom:
                    </span>
                    <span className="text-blue-400">{Math.round(zoom * 100)}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ZoomOut
                      className="w-4 h-4 text-slate-400 cursor-pointer hover:text-white"
                      onClick={() => setZoom((z) => Math.max(1, z - 0.2))}
                    />
                    <input
                      type="range"
                      min="1"
                      max="3"
                      step="0.05"
                      value={zoom}
                      onChange={(e) => setZoom(parseFloat(e.target.value))}
                      className="w-full accent-blue-500 cursor-pointer"
                    />
                    <ZoomIn
                      className="w-4 h-4 text-slate-400 cursor-pointer hover:text-white"
                      onClick={() => setZoom((z) => Math.min(3, z + 0.2))}
                    />
                  </div>
                </div>

                {/* Rotation & Flip Controls */}
                <div className="flex items-center justify-between sm:justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => handleRotate(-90)}
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition flex items-center gap-1.5 text-xs font-bold cursor-pointer"
                    title="Girar -90°"
                  >
                    <RotateCcw className="w-4 h-4 text-amber-400" />
                    <span>-90°</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleRotate(90)}
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition flex items-center gap-1.5 text-xs font-bold cursor-pointer"
                    title="Girar +90°"
                  >
                    <RotateCw className="w-4 h-4 text-amber-400" />
                    <span>+90°</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFlipH(!flipH)}
                    className={`p-2.5 rounded-xl border transition flex items-center gap-1.5 text-xs font-bold cursor-pointer ${
                      flipH
                        ? 'bg-blue-600/30 border-blue-500 text-blue-300'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                    }`}
                    title="Espelhar Imagem"
                  >
                    <FlipHorizontal className="w-4 h-4 text-blue-400" />
                    <span className="hidden sm:inline">Espelhar</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 border border-slate-700 transition flex items-center gap-1.5 text-xs font-bold cursor-pointer"
                    title="Redefinir Ajustes"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span className="hidden sm:inline">Reset</span>
                  </button>
                </div>
              </div>
            </>
          )}

        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:px-6 bg-slate-900 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={onSkip}
            disabled={processing}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition border border-slate-700 cursor-pointer disabled:opacity-50"
          >
            Usar Foto Original (Sem Recorte)
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onCancelAll}
              disabled={processing}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white font-bold text-xs transition cursor-pointer disabled:opacity-50"
            >
              Cancelar
            </button>

            <button
              type="button"
              onClick={handleConfirmEdit}
              disabled={loading || !!loadError || processing}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition shadow-lg shadow-blue-600/40 flex items-center gap-2 disabled:opacity-50 cursor-pointer active:scale-95"
            >
              {processing ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span>Processando Recorte...</span>
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  <span>Confirmar & Enviar Foto</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
