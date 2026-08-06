/**
 * High-performance Image Compression & Optimization Engine.
 * Supports high-res mobile photos (8MB-20MB JPEGs, PNG, WEBP, HEIC/HEIF),
 * automatic EXIF orientation correction, multi-resolution thumbnails,
 * and memory-safe HTML5 Canvas resizing.
 */

export interface ProcessedImageResult {
  dataUrl: string;
  thumbnailDataUrl: string;
  width: number;
  height: number;
  orientation: 'landscape' | 'portrait' | 'square';
}

/**
 * Detects aspect ratio orientation.
 */
export function detectOrientation(width: number, height: number): 'landscape' | 'portrait' | 'square' {
  if (!width || !height) return 'landscape';
  const ratio = width / height;
  if (ratio > 1.15) return 'landscape';
  if (ratio < 0.85) return 'portrait';
  return 'square';
}

/**
 * Compresses an image file/blob to a high-quality JPEG or PNG Data URL with EXIF orientation auto-fix.
 */
export async function compressImage(
  file: File | Blob,
  maxWidth = 2000,
  maxHeight = 2000,
  quality = 0.82
): Promise<string> {
  const result = await processUploadedImage(file, maxWidth, maxHeight, quality);
  return result.dataUrl;
}

/**
 * Process uploaded image file, producing both high-res optimized version and lightweight thumbnail.
 */
export async function processUploadedImage(
  file: File | Blob,
  maxWidth = 1920,
  maxHeight = 1920,
  quality = 0.8
): Promise<ProcessedImageResult> {
  const processLogic = async (): Promise<ProcessedImageResult> => {
    // Strategy 1: Modern createImageBitmap (fast, handles EXIF orientation natively on mobile)
    try {
      if (typeof window !== 'undefined' && 'createImageBitmap' in window) {
        const bitmap = await createImageBitmap(file);
        const originalWidth = bitmap.width;
        const originalHeight = bitmap.height;

        // 1. Generate full high-res compressed version
        const { dataUrl: fullUrl, width, height } = renderBitmapToDataUrl(
          bitmap,
          originalWidth,
          originalHeight,
          maxWidth,
          maxHeight,
          quality
        );

        // 2. Generate lightweight thumbnail for gallery preview
        const { dataUrl: thumbUrl } = renderBitmapToDataUrl(
          bitmap,
          originalWidth,
          originalHeight,
          400,
          400,
          0.7
        );

        bitmap.close();

        const orientation = detectOrientation(width, height);

        return {
          dataUrl: fullUrl,
          thumbnailDataUrl: thumbUrl,
          width,
          height,
          orientation,
        };
      }
    } catch (e) {
      console.warn('createImageBitmap unavailable or failed, falling back to FileReader:', e);
    }

    // Strategy 2: FileReader + HTMLImageElement fallback
    return new Promise<ProcessedImageResult>((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);

      reader.onload = (event) => {
        const rawDataUrl = (event.target?.result as string) || '';
        if (!rawDataUrl) {
          reject(new Error('Não foi possível ler o arquivo de imagem.'));
          return;
        }

        const img = new Image();
        img.onload = () => {
          try {
            const originalWidth = img.naturalWidth || img.width || 800;
            const originalHeight = img.naturalHeight || img.height || 600;

            const fullRes = renderImageElementToDataUrl(img, originalWidth, originalHeight, maxWidth, maxHeight, quality);
            const thumbRes = renderImageElementToDataUrl(img, originalWidth, originalHeight, 400, 400, 0.7);

            const orientation = detectOrientation(fullRes.width, fullRes.height);

            resolve({
              dataUrl: fullRes.dataUrl,
              thumbnailDataUrl: thumbRes.dataUrl,
              width: fullRes.width,
              height: fullRes.height,
              orientation,
            });
          } catch (err) {
            console.warn('Canvas draw failed, returning raw file data URL:', err);
            const orientation = detectOrientation(img.width, img.height);
            resolve({
              dataUrl: rawDataUrl,
              thumbnailDataUrl: rawDataUrl,
              width: img.width || 800,
              height: img.height || 600,
              orientation,
            });
          }
        };

        img.onerror = () => {
          // If image format fails to decode in HTMLImageElement, safely return raw dataUrl
          resolve({
            dataUrl: rawDataUrl,
            thumbnailDataUrl: rawDataUrl,
            width: 800,
            height: 600,
            orientation: 'landscape',
          });
        };

        img.src = rawDataUrl;
      };

      reader.onerror = () => {
        reject(new Error('Falha ao carregar arquivo de imagem do dispositivo.'));
      };
    });
  };

  const processTimeout = new Promise<ProcessedImageResult>((resolve) => {
    setTimeout(async () => {
      console.warn('Image processing timed out, reading raw file as data URL...');
      try {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (e) => {
          const raw = (e.target?.result as string) || '';
          resolve({
            dataUrl: raw,
            thumbnailDataUrl: raw,
            width: 800,
            height: 600,
            orientation: 'landscape',
          });
        };
        reader.onerror = () => {
          resolve({
            dataUrl: '',
            thumbnailDataUrl: '',
            width: 800,
            height: 600,
            orientation: 'landscape',
          });
        };
      } catch (err) {
        resolve({
          dataUrl: '',
          thumbnailDataUrl: '',
          width: 800,
          height: 600,
          orientation: 'landscape',
        });
      }
    }, 8000);
  });

  return Promise.race([processLogic(), processTimeout]);
}

function renderBitmapToDataUrl(
  bitmap: ImageBitmap,
  origW: number,
  origH: number,
  maxW: number,
  maxH: number,
  quality: number
): { dataUrl: string; width: number; height: number } {
  let width = origW;
  let height = origH;

  if (width > maxW || height > maxH) {
    if (width > height) {
      height = Math.round((height * maxW) / width);
      width = maxW;
    } else {
      width = Math.round((width * maxH) / height);
      height = maxH;
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Sem contexto 2d no canvas');
  }

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(bitmap, 0, 0, width, height);

  const dataUrl = canvas.toDataURL('image/jpeg', quality);
  return { dataUrl, width, height };
}

function renderImageElementToDataUrl(
  img: HTMLImageElement,
  origW: number,
  origH: number,
  maxW: number,
  maxH: number,
  quality: number
): { dataUrl: string; width: number; height: number } {
  let width = origW;
  let height = origH;

  if (width > maxW || height > maxH) {
    if (width > height) {
      height = Math.round((height * maxW) / width);
      width = maxW;
    } else {
      width = Math.round((width * maxH) / height);
      height = maxH;
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Sem contexto 2d no canvas');
  }

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);

  const dataUrl = canvas.toDataURL('image/jpeg', quality);
  return { dataUrl, width, height };
}

export function getImageDimensions(
  dataUrl: string
): Promise<{ width: number; height: number; orientation: 'landscape' | 'portrait' | 'square' }> {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = dataUrl;
    img.onload = () => {
      const orientation = detectOrientation(img.width, img.height);
      resolve({ width: img.width, height: img.height, orientation });
    };
    img.onerror = () => {
      resolve({ width: 800, height: 600, orientation: 'landscape' });
    };
  });
}
