import { captureElementToCanvas, downloadBlobMobileSafe } from './exportUtils';

export async function downloadSocialCardImage(
  elementId: string,
  filename: string,
  format: 'png' | 'jpeg' = 'png',
  onProgress?: (msg: string) => void
): Promise<void> {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error(`Elemento de imagem (${elementId}) não foi encontrado na página.`);
  }

  const isJpeg = format === 'jpeg';
  const mimeType = isJpeg ? 'image/jpeg' : 'image/png';
  const bgColor = isJpeg ? '#0f172a' : null;

  onProgress?.('Aguardando pré-carregamento de fontes e imagens...');

  const canvas = await captureElementToCanvas(element, {
    backgroundColor: bgColor,
    onProgress,
  });

  onProgress?.(`Processando arquivo ${format.toUpperCase()} em alta resolução (2x)...`);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => {
        if (b) resolve(b);
        else reject(new Error(`Falha ao gerar o arquivo de imagem ${format.toUpperCase()}.`));
      },
      mimeType,
      isJpeg ? 0.95 : undefined
    );
  });

  await downloadBlobMobileSafe(blob, filename, mimeType, onProgress);
}

export async function downloadSocialCardAsPng(
  elementId: string,
  filename: string,
  onProgress?: (msg: string) => void
): Promise<void> {
  return downloadSocialCardImage(elementId, filename, 'png', onProgress);
}
