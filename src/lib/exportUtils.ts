import html2canvas from 'html2canvas';
import * as htmlToImage from 'html-to-image';
import { sanitizeClonedDocForHtml2Canvas } from './html2canvasSanitizer';

// Fallback base64 transparent 1x1 image in case an image is completely broken/unreachable
const FALLBACK_IMAGE_DATA_URL =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" fill="%23f1f5f9"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="12" fill="%2394a3b8">Imagem</text></svg>';

/**
 * Loads an image URL into a base64 Data URL to eliminate CORS & canvas tainting issues on mobile.
 */
export async function urlToDataUrl(src: string): Promise<string> {
  if (!src) return FALLBACK_IMAGE_DATA_URL;
  if (src.startsWith('data:image/')) return src;

  // 1. Try fetch blob first
  try {
    const response = await fetch(src, { mode: 'cors' });
    if (response.ok) {
      const blob = await response.blob();
      return await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string || FALLBACK_IMAGE_DATA_URL);
        reader.onerror = () => resolve(FALLBACK_IMAGE_DATA_URL);
        reader.readAsDataURL(blob);
      });
    }
  } catch (e) {
    // Fetch failed or blocked by CORS
  }

  // 2. Try offscreen HTMLImageElement with crossOrigin
  return new Promise<string>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const cvs = document.createElement('canvas');
        cvs.width = img.naturalWidth || img.width || 300;
        cvs.height = img.naturalHeight || img.height || 300;
        const ctx = cvs.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          const dataUrl = cvs.toDataURL('image/jpeg', 0.92);
          resolve(dataUrl);
          return;
        }
      } catch (err) {
        // Tainted canvas or canvas export failed
      }
      resolve(FALLBACK_IMAGE_DATA_URL);
    };
    img.onerror = () => {
      resolve(FALLBACK_IMAGE_DATA_URL);
    };
    img.src = src;
  });
}

/**
 * Pre-processes all <img> elements inside a container element, converting their src attributes to inline base64 Data URLs.
 */
export async function inlineAllImagesInContainer(
  container: HTMLElement,
  onProgress?: (msg: string) => void
): Promise<void> {
  const images = Array.from(container.querySelectorAll('img'));
  if (images.length === 0) return;

  onProgress?.(`Otimizando ${images.length} fotos para exportação...`);

  await Promise.all(
    images.map(async (img) => {
      const currentSrc = img.getAttribute('src');
      if (currentSrc && !currentSrc.startsWith('data:image/')) {
        const dataUrl = await urlToDataUrl(currentSrc);
        img.setAttribute('src', dataUrl);
      }
    })
  );
}

/**
 * Captures an HTMLElement into an HTMLCanvasElement cleanly, handling mobile scaling limits, offscreen rendering, and multi-tier library fallbacks.
 */
export async function captureElementToCanvas(
  element: HTMLElement,
  options: {
    backgroundColor?: string | null;
    onProgress?: (msg: string) => void;
  } = {}
): Promise<HTMLCanvasElement> {
  const { backgroundColor = '#ffffff', onProgress } = options;

  onProgress?.('Preparando estrutura do documento...');

  // Wait for fonts to load if browser supports document.fonts
  try {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
  } catch (e) {}

  // Calculate mobile-friendly scale factor
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  const width = element.offsetWidth || 800;
  const height = element.offsetHeight || 1200;
  const maxDim = Math.max(width, height);

  let scale = isMobile ? 1.5 : 2;
  // Maximum canvas size on mobile devices is usually 4096px
  if (maxDim * scale > 4000) {
    scale = Math.max(1, 4000 / maxDim);
  }

  // Create an offscreen wrapper at 1:1 scale to avoid parent CSS transform scale issues
  const wrapper = document.createElement('div');
  wrapper.style.position = 'fixed';
  wrapper.style.left = '-9999px';
  wrapper.style.top = '-9999px';
  wrapper.style.width = `${width}px`;
  wrapper.style.height = `${height}px`;
  wrapper.style.zIndex = '-9999';
  wrapper.style.opacity = '1';
  wrapper.style.pointerEvents = 'none';
  wrapper.style.transform = 'none';
  wrapper.style.overflow = 'visible';

  const clone = element.cloneNode(true) as HTMLElement;
  clone.style.transform = 'none';
  clone.style.margin = '0';
  clone.style.boxShadow = 'none';

  wrapper.appendChild(clone);
  document.body.appendChild(wrapper);

  try {
    // Inline images inside the clone
    await inlineAllImagesInContainer(clone, onProgress);

    onProgress?.('Processando renderização gráfica...');

    // TIER 1: html2canvas
    try {
      const canvas = await html2canvas(clone, {
        scale,
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor,
        onclone: (clonedDoc) => {
          sanitizeClonedDocForHtml2Canvas(clonedDoc);
        },
      });

      if (canvas && canvas.width > 0 && canvas.height > 0) {
        return canvas;
      }
    } catch (h2cError) {
      console.warn('html2canvas failed, initiating Tier 2 fallback (html-to-image):', h2cError);
    }

    // TIER 2: html-to-image fallback
    onProgress?.('Aplicando renderizador secundário para dispositivo móvel...');
    
    // Sanitize document rules for html-to-image
    sanitizeClonedDocForHtml2Canvas(document);

    const imgDataUrl = await htmlToImage.toPng(clone, {
      pixelRatio: scale,
      backgroundColor: backgroundColor || undefined,
      cacheBust: true,
    });

    return new Promise<HTMLCanvasElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const cvs = document.createElement('canvas');
        cvs.width = img.naturalWidth || width * scale;
        cvs.height = img.naturalHeight || height * scale;
        const ctx = cvs.getContext('2d');
        if (ctx) {
          if (backgroundColor) {
            ctx.fillStyle = backgroundColor;
            ctx.fillRect(0, 0, cvs.width, cvs.height);
          }
          ctx.drawImage(img, 0, 0);
          resolve(cvs);
        } else {
          reject(new Error('Falha ao criar contexto do canvas'));
        }
      };
      img.onerror = () => reject(new Error('Falha ao converter imagem com renderizador secundário'));
      img.src = imgDataUrl;
    });
  } finally {
    // Cleanup offscreen wrapper
    if (document.body.contains(wrapper)) {
      document.body.removeChild(wrapper);
    }
  }
}

/**
 * Downloads a Blob on mobile or desktop, with Web Share API integration on Android/iOS devices.
 */
export async function downloadBlobMobileSafe(
  blob: Blob,
  fileName: string,
  mimeType: string,
  onProgress?: (msg: string) => void
): Promise<void> {
  onProgress?.('Finalizando o arquivo...');

  const file = new File([blob], fileName, { type: mimeType });

  // 1. Attempt Web Share API on mobile devices if supported
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  if (isMobile && navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      onProgress?.('Abrindo compartilhamento no celular...');
      await navigator.share({
        files: [file],
        title: fileName,
        text: 'Informativo Missionário',
      });
      return;
    } catch (err: any) {
      if (err.name === 'AbortError') {
        // User explicitly cancelled the share menu, treat as finished
        return;
      }
      console.warn('Web Share failed, falling back to standard download link:', err);
    }
  }

  // 2. Standard Blob Download Link
  onProgress?.('Iniciando download...');
  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = fileName;
  link.style.display = 'none';
  document.body.appendChild(link);

  try {
    link.click();
  } catch (e) {
    console.warn('Direct link click error:', e);
  }

  document.body.removeChild(link);

  // Fallback for Android Chrome if automatic download is blocked
  if (isMobile) {
    setTimeout(() => {
      try {
        const windowRef = window.open(blobUrl, '_blank');
        if (!windowRef) {
          window.location.href = blobUrl;
        }
      } catch (e) {}
    }, 400);
  }

  setTimeout(() => {
    URL.revokeObjectURL(blobUrl);
  }, 60000);
}
