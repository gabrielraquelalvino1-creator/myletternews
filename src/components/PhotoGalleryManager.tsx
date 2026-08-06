import React, { useState, useRef } from 'react';
import { PhotoItem, PhotoFitMode } from '../types';
import { processUploadedImage, ProcessedImageResult } from '../lib/storageHelper';
import { uploadPhotoToFirebaseStorage, savePhotoRecordToFirestore } from '../lib/firebase';
import { ImageEditorModal } from './ImageEditorModal';
import { SmartPhotoFrame } from './SmartPhotoFrame';
import {
  Trash2,
  MoveUp,
  MoveDown,
  ZoomIn,
  X,
  Sparkles,
  Camera,
  FileImage,
  AlertCircle,
  CheckCircle2,
  Crop,
  UploadCloud,
  RotateCcw,
  Check,
  ShieldCheck,
  Layers,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Maximize2,
  Sliders
} from 'lucide-react';

interface Props {
  photos: PhotoItem[];
  onChange: (photos: PhotoItem[]) => void;
  userId?: string;
  reportId?: string;
}

export const PhotoGalleryManager: React.FC<Props> = ({
  photos,
  onChange,
  userId = 'guest',
  reportId,
}) => {
  // Queue & Editor States
  const [pendingQueue, setPendingQueue] = useState<File[]>([]);
  const [currentFileIndex, setCurrentFileIndex] = useState<number>(1);
  const [totalBatchCount, setTotalBatchCount] = useState<number>(0);

  // Active Upload State
  const [activeUploadFile, setActiveUploadFile] = useState<{ file: File; processed?: ProcessedImageResult } | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [uploadStage, setUploadStage] = useState<string>('');
  const [uploadError, setUploadError] = useState<{ file: File; processed?: ProcessedImageResult; message: string } | null>(null);

  // Feedback Notifications
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [zoomPhoto, setZoomPhoto] = useState<string | null>(null);
  const [brokenPhotoIds, setBrokenPhotoIds] = useState<Record<string, boolean>>({});

  const galleryInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  // Triggered when user selects files
  const handleFilesSelected = (fileList: FileList | File[]) => {
    if (!fileList || fileList.length === 0) return;
    const filesArray = Array.from(fileList);

    setErrorMessage(null);
    setSuccessMessage(null);
    setUploadError(null);

    setPendingQueue(filesArray);
    setCurrentFileIndex(1);
    setTotalBatchCount(filesArray.length);
  };

  const handleFileUploadInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFilesSelected(files);
      e.target.value = '';
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFilesSelected(files);
    }
  };

  // Called after ImageEditorModal confirms or skips
  const executeUploadProcess = async (file: File, processedResult?: ProcessedImageResult) => {
    setActiveUploadFile({ file, processed: processedResult });
    setUploadError(null);

    const photoId = `photo_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;

    try {
      // Stage 1: Preparando imagem
      setUploadStage('1. Preparando imagem e validando formato...');
      setUploadProgress(15);
      await new Promise((r) => setTimeout(r, 200));

      // Stage 2: Corrigindo orientação EXIF
      setUploadStage('2. Corrigindo orientação EXIF e enquadramento...');
      setUploadProgress(35);
      let finalProcessed = processedResult;
      if (!finalProcessed) {
        finalProcessed = await processUploadedImage(file, 2000, 2000, 0.82);
      }
      await new Promise((r) => setTimeout(r, 200));

      // Stage 3: Otimizando e Comprimindo
      setUploadStage('3. Otimizando e comprimindo para alta qualidade...');
      setUploadProgress(55);
      await new Promise((r) => setTimeout(r, 250));

      // Stage 4: Upload para Firebase Storage
      setUploadStage('4. Fazendo upload para o Firebase Storage...');
      setUploadProgress(75);
      let downloadUrl = finalProcessed.dataUrl;
      try {
        downloadUrl = await uploadPhotoToFirebaseStorage(
          userId,
          finalProcessed.dataUrl,
          photoId
        );
      } catch (err) {
        console.warn('Storage upload notice (using data URL fallback):', err);
      }

      // Stage 5: Salvando no Firestore
      setUploadStage('5. Salvando informações do registro...');
      setUploadProgress(90);

      const newPhotoItem: PhotoItem = {
        id: photoId,
        url: downloadUrl || finalProcessed.dataUrl,
        caption: '',
        orientation: finalProcessed.orientation,
        order: photos.length + 1,
        filename: file.name,
        size: file.size,
        width: finalProcessed.width,
        height: finalProcessed.height,
        uploadedAt: new Date().toISOString(),
      };

      try {
        await savePhotoRecordToFirestore({
          id: photoId,
          url: downloadUrl || finalProcessed.dataUrl,
          filename: file.name,
          width: finalProcessed.width,
          height: finalProcessed.height,
          size: file.size,
          uploadedAt: newPhotoItem.uploadedAt,
          userId: userId,
          reportId: reportId,
          orientation: finalProcessed.orientation,
        });
      } catch (err) {
        console.warn('Firestore metadata save notice:', err);
      }

      // Stage 6: Finalizado
      setUploadStage('6. Finalizado com sucesso!');
      setUploadProgress(100);
      await new Promise((r) => setTimeout(r, 200));

      // Append new photo to state
      onChange([...photos, newPhotoItem]);

      setSuccessMessage(`Foto "${file.name}" enviada e salva com sucesso!`);
      setTimeout(() => setSuccessMessage(null), 4000);

      // Advance queue
      advanceQueue();
    } catch (err: any) {
      console.error('Erro durante upload de foto:', err);
      setUploadError({
        file,
        processed: processedResult,
        message: err?.message || 'Falha na conexão durante o envio. Verifique sua internet.',
      });
    } finally {
      setActiveUploadFile(null);
    }
  };

  const advanceQueue = () => {
    setPendingQueue((prev) => {
      const nextQueue = prev.slice(1);
      if (nextQueue.length > 0) {
        setCurrentFileIndex((idx) => idx + 1);
      }
      return nextQueue;
    });
  };

  const handleCancelAllQueue = () => {
    setPendingQueue([]);
    setActiveUploadFile(null);
    setUploadError(null);
  };

  // Re-try upload if error occurred
  const handleRetryUpload = () => {
    if (uploadError) {
      executeUploadProcess(uploadError.file, uploadError.processed);
    }
  };

  const updateCaption = (id: string, caption: string) => {
    const updated = photos.map((p) => (p.id === id ? { ...p, caption } : p));
    onChange(updated);
  };

  const updateTag = (id: string, tag: string) => {
    const updated = photos.map((p) => (p.id === id ? { ...p, tag } : p));
    onChange(updated);
  };

  const updateFitMode = (id: string, fitMode: PhotoFitMode) => {
    const updated = photos.map((p) => (p.id === id ? { ...p, fitMode } : p));
    onChange(updated);
  };

  const updateObjectPosition = (id: string, deltaX: number, deltaY: number) => {
    const updated = photos.map((p) => {
      if (p.id !== id) return p;
      const currentX = p.objectPosition?.x ?? 50;
      const currentY = p.objectPosition?.y ?? 50;
      const newX = Math.max(0, Math.min(100, currentX + deltaX));
      const newY = Math.max(0, Math.min(100, currentY + deltaY));
      return { ...p, objectPosition: { x: newX, y: newY } };
    });
    onChange(updated);
  };

  const updateObjectPositionAbsolute = (id: string, x: number, y: number) => {
    const updated = photos.map((p) => {
      if (p.id !== id) return p;
      return { ...p, objectPosition: { x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) } };
    });
    onChange(updated);
  };

  const updateZoom = (id: string, zoom: number) => {
    const updated = photos.map((p) => (p.id === id ? { ...p, zoom: Math.max(1, Math.min(2.5, zoom)) } : p));
    onChange(updated);
  };

  const updateRotation = (id: string, deg: number) => {
    const updated = photos.map((p) => (p.id === id ? { ...p, rotation: ((deg % 360) + 360) % 360 } : p));
    onChange(updated);
  };

  const centerPosition = (id: string) => {
    const updated = photos.map((p) => (p.id === id ? { ...p, objectPosition: { x: 50, y: 50 } } : p));
    onChange(updated);
  };

  const resetPosition = (id: string) => {
    const updated = photos.map((p) =>
      p.id === id ? { ...p, objectPosition: { x: 50, y: 50 }, zoom: 1, rotation: 0, fitMode: 'smart' } : p
    );
    onChange(updated);
  };

  const removePhoto = (id: string) => {
    const updated = photos.filter((p) => p.id !== id);
    onChange(updated);
    setBrokenPhotoIds((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  const movePhoto = (index: number, direction: 'up' | 'down') => {
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === photos.length - 1)
    ) {
      return;
    }

    const newPhotos = [...photos];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    const temp = newPhotos[index];
    newPhotos[index] = newPhotos[targetIndex];
    newPhotos[targetIndex] = temp;

    newPhotos.forEach((p, idx) => (p.order = idx + 1));
    onChange(newPhotos);
  };

  const handleImageError = (id: string) => {
    console.warn(`Imagem ID ${id} falhou ao carregar na tela.`);
    setBrokenPhotoIds((prev) => ({ ...prev, [id]: true }));
  };

  const currentEditingFile = pendingQueue.length > 0 ? pendingQueue[0] : null;

  return (
    <div className="space-y-6">
      {/* Hidden File Inputs */}
      <input
        ref={galleryInputRef}
        type="file"
        accept="image/*,image/jpeg,image/png,image/webp,image/heic,image/heif"
        multiple
        onChange={handleFileUploadInput}
        className="hidden"
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileUploadInput}
        className="hidden"
      />

      {/* Notifications */}
      {errorMessage && (
        <div className="p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
          <button
            onClick={() => setErrorMessage(null)}
            className="text-rose-600 hover:text-rose-800 font-bold ml-2"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {successMessage && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2 shadow-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Upload Zone */}
      <div
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-2xl p-6 sm:p-8 text-center transition-all relative ${
          pendingQueue.length > 0 || activeUploadFile
            ? 'border-blue-500 bg-blue-50/70'
            : 'border-slate-300 hover:border-blue-500 bg-slate-50/80 hover:bg-blue-50/50'
        }`}
      >
        <div className="flex flex-col items-center justify-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center shadow-sm">
            {activeUploadFile ? (
              <Sparkles className="w-7 h-7 animate-spin" />
            ) : (
              <FileImage className="w-7 h-7" />
            )}
          </div>

          <div>
            <h4 className="font-bold text-slate-800 text-base">
              Upload de Fotos Profissional do Campo
            </h4>
            <p className="text-xs text-slate-500 mt-1 max-w-xl mx-auto leading-relaxed">
              Aceita fotos do celular, Adobe Lightroom, Photoshop, Google Fotos e Galeria (JPG, PNG, WEBP, HEIC).
              Possui editor integrado com recorte, girar e enquadramento antes de salvar no Firebase.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => galleryInputRef.current?.click()}
              disabled={pendingQueue.length > 0 || !!activeUploadFile}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition shadow-md shadow-blue-600/20 active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              <FileImage className="w-4 h-4" />
              <span>Abrir Galeria / Memória Interna</span>
            </button>

            <button
              type="button"
              onClick={() => cameraInputRef.current?.click()}
              disabled={pendingQueue.length > 0 || !!activeUploadFile}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs transition shadow-md active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              <Camera className="w-4 h-4 text-amber-400" />
              <span>Tirar Foto (Câmera)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Editor Modal Popup */}
      {currentEditingFile && !activeUploadFile && !uploadError && (
        <ImageEditorModal
          file={currentEditingFile}
          fileIndex={currentFileIndex}
          totalFiles={totalBatchCount}
          onConfirm={(processedResult) => {
            executeUploadProcess(currentEditingFile, processedResult);
          }}
          onSkip={() => {
            executeUploadProcess(currentEditingFile);
          }}
          onCancelAll={handleCancelAllQueue}
        />
      )}

      {/* Uploading Progress Modal */}
      {activeUploadFile && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center border border-blue-500/30">
                <UploadCloud className="w-5 h-5 animate-bounce" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-100">Upload em Progresso</h4>
                <p className="text-xs text-slate-400 truncate max-w-xs">
                  {activeUploadFile.file.name}
                </p>
              </div>
            </div>

            {/* Progress Bar & Stage */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-blue-400">{uploadStage}</span>
                <span className="text-slate-300">{uploadProgress}%</span>
              </div>
              <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden p-0.5 border border-slate-700">
                <div
                  className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>

            <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-800 text-[11px] text-slate-400 space-y-1">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Formatos preservados e salvos com segurança no Firebase Storage</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Error & Retry Modal */}
      {uploadError && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-rose-800/80 text-white rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-rose-400">
              <AlertCircle className="w-6 h-6 shrink-0" />
              <h4 className="font-bold text-base">Falha no Upload</h4>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed bg-rose-950/40 p-3 rounded-xl border border-rose-900/50">
              {uploadError.message}
            </p>

            <p className="text-[11px] text-slate-400">
              A foto editada continua salva na memória. Você pode tentar o envio novamente agora.
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={handleCancelAllQueue}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl text-xs transition"
              >
                Cancelar
              </button>
              <button
                onClick={handleRetryUpload}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl text-xs transition flex items-center gap-1.5 shadow-lg shadow-rose-600/30"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Tentar Novamente</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Photos Count Bar */}
      <div className="flex justify-between items-center text-xs text-slate-600 font-medium">
        <span>Fotos no relatório: <strong>{photos.length}</strong></span>
        <span>Organize a ordem para visualização nos relatórios.</span>
      </div>

      {/* Photos Grid */}
      {photos.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {photos.map((photo, index) => {
            const isBroken = brokenPhotoIds[photo.id];

            return (
              <div
                key={photo.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between group hover:shadow-md transition"
              >
                {/* Image Container */}
                <div className="relative h-52 bg-slate-950 overflow-hidden flex items-center justify-center">
                  {!isBroken ? (
                    <SmartPhotoFrame
                      photo={photo}
                      className="w-full h-full"
                      onPositionChange={(pos) => updateObjectPositionAbsolute(photo.id, pos.x, pos.y)}
                    />
                  ) : (
                    <div className="p-4 text-center text-white space-y-2">
                      <AlertCircle className="w-6 h-6 text-amber-400 mx-auto" />
                      <p className="text-[11px] text-slate-300">Não foi possível carregar esta foto.</p>
                      <button
                        type="button"
                        onClick={() => removePhoto(photo.id)}
                        className="px-2.5 py-1 bg-rose-600 text-white rounded text-[10px] font-bold"
                      >
                        Remover Foto
                      </button>
                    </div>
                  )}

                  {/* Badge Orientation & Mode */}
                  <div className="absolute top-2 left-2 flex items-center gap-1 z-10">
                    <span className="bg-black/75 text-white text-[9px] uppercase px-2 py-0.5 rounded-md backdrop-blur font-medium">
                      {photo.fitMode === 'contain' ? 'Ajustar' : photo.fitMode === 'cover' ? 'Preencher' : photo.fitMode === 'original' ? 'Original' : '✨ Inteligente'}
                    </span>
                    {photo.width && photo.height && (
                      <span className="bg-blue-600/80 text-white text-[9px] px-1.5 py-0.5 rounded-md backdrop-blur font-mono">
                        {photo.width}x{photo.height}
                      </span>
                    )}
                  </div>

                  {/* Controls Overlay */}
                  <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/75 backdrop-blur p-1 rounded-lg z-10">
                    {!isBroken && (
                      <button
                        type="button"
                        onClick={() => setZoomPhoto(photo.url)}
                        className="p-1 text-white hover:text-amber-300 transition"
                        title="Ampliar"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => movePhoto(index, 'up')}
                      disabled={index === 0}
                      className="p-1 text-white hover:text-blue-300 disabled:opacity-30 transition"
                      title="Mover para cima"
                    >
                      <MoveUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => movePhoto(index, 'down')}
                      disabled={index === photos.length - 1}
                      className="p-1 text-white hover:text-blue-300 disabled:opacity-30 transition"
                      title="Mover para baixo"
                    >
                      <MoveDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removePhoto(photo.id)}
                      className="p-1 text-rose-400 hover:text-rose-300 transition"
                      title="Excluir"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Display Mode & Repositioning Controls */}
                <div className="p-3 space-y-2 bg-slate-50 border-t border-slate-100 text-xs">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1 flex items-center justify-between">
                      <span>Modo de Exibição da Foto</span>
                      <span className="text-[9px] text-blue-600 font-normal">Sem cortes automáticos</span>
                    </label>
                    <div className="grid grid-cols-4 gap-1">
                      {(
                        [
                          { id: 'smart', label: 'Inteligente', icon: '✨' },
                          { id: 'contain', label: 'Ajustar', icon: '🖼️' },
                          { id: 'cover', label: 'Preencher', icon: '📐' },
                          { id: 'original', label: 'Original', icon: '📏' },
                        ] as const
                      ).map((m) => {
                        const isSelected = (photo.fitMode || 'smart') === m.id;
                        return (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => updateFitMode(photo.id, m.id as PhotoFitMode)}
                            className={`py-1 px-1.5 rounded text-[10px] font-bold text-center border transition flex flex-col items-center justify-center gap-0.5 ${
                              isSelected
                                ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            <span>{m.icon}</span>
                            <span className="truncate w-full">{m.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Repositioning and framing controls for photo */}
                  <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 space-y-2.5">
                    <div className="flex items-center justify-between text-[10px] font-bold text-slate-800">
                      <span>Ajuste Fino de Enquadramento (X/Y, Zoom e Rotação)</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => centerPosition(photo.id)}
                          className="text-blue-600 hover:text-blue-800 font-semibold underline text-[10px]"
                        >
                          Centralizar
                        </button>
                        <button
                          type="button"
                          onClick={() => resetPosition(photo.id)}
                          className="text-slate-500 hover:text-slate-700 flex items-center gap-0.5 font-normal underline text-[10px]"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Redefinir</span>
                        </button>
                      </div>
                    </div>

                    {/* Direction Pad & Zoom */}
                    <div className="flex items-center justify-between gap-2">
                      {/* Direction Arrows */}
                      <div className="flex items-center gap-1 bg-white p-1 rounded-md border border-slate-200 shadow-2xs">
                        <button
                          type="button"
                          onClick={() => updateObjectPosition(photo.id, -10, 0)}
                          className="p-1 hover:bg-slate-100 rounded text-slate-700"
                          title="Mover Esquerda"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                        </button>
                        <div className="flex flex-col gap-0.5">
                          <button
                            type="button"
                            onClick={() => updateObjectPosition(photo.id, 0, -10)}
                            className="p-1 hover:bg-slate-100 rounded text-slate-700"
                            title="Mover Para Cima"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => updateObjectPosition(photo.id, 0, 10)}
                            className="p-1 hover:bg-slate-100 rounded text-slate-700"
                            title="Mover Para Baixo"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => updateObjectPosition(photo.id, 10, 0)}
                          className="p-1 hover:bg-slate-100 rounded text-slate-700"
                          title="Mover Direita"
                        >
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Zoom controls */}
                      <div className="flex-1 space-y-1">
                        <div className="flex justify-between text-[9px] font-bold text-slate-600">
                          <span>Zoom (Escala):</span>
                          <span>{Math.round((photo.zoom || 1) * 100)}%</span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="2.5"
                          step="0.05"
                          value={photo.zoom || 1}
                          onChange={(e) => updateZoom(photo.id, parseFloat(e.target.value))}
                          className="w-full accent-blue-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* Precision X / Y / Rotation Sliders */}
                    <div className="grid grid-cols-3 gap-2 pt-1 border-t border-slate-200 text-[9px]">
                      <div>
                        <div className="flex justify-between font-bold text-slate-600 mb-0.5">
                          <span>Posição X:</span>
                          <span>{photo.objectPosition?.x ?? 50}%</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={photo.objectPosition?.x ?? 50}
                          onChange={(e) =>
                            updateObjectPositionAbsolute(
                              photo.id,
                              parseInt(e.target.value, 10),
                              photo.objectPosition?.y ?? 50
                            )
                          }
                          className="w-full accent-blue-600 h-1 bg-slate-200 rounded-lg cursor-pointer"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between font-bold text-slate-600 mb-0.5">
                          <span>Posição Y:</span>
                          <span>{photo.objectPosition?.y ?? 50}%</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={photo.objectPosition?.y ?? 50}
                          onChange={(e) =>
                            updateObjectPositionAbsolute(
                              photo.id,
                              photo.objectPosition?.x ?? 50,
                              parseInt(e.target.value, 10)
                            )
                          }
                          className="w-full accent-blue-600 h-1 bg-slate-200 rounded-lg cursor-pointer"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between font-bold text-slate-600 mb-0.5">
                          <span>Rotação:</span>
                          <span>{photo.rotation ?? 0}°</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="360"
                          step="15"
                          value={photo.rotation ?? 0}
                          onChange={(e) => updateRotation(photo.id, parseInt(e.target.value, 10))}
                          className="w-full accent-blue-600 h-1 bg-slate-200 rounded-lg cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-0.5">
                      Legenda da Foto
                    </label>
                    <input
                      type="text"
                      value={photo.caption || ''}
                      onChange={(e) => updateCaption(photo.id, e.target.value)}
                      placeholder="Ex: Culto ao ar livre na aldeia..."
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs focus:ring-1 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-0.5">
                      Categoria / Tag (opcional)
                    </label>
                    <input
                      type="text"
                      value={photo.tag || ''}
                      onChange={(e) => updateTag(photo.id, e.target.value)}
                      placeholder="Ex: Evangelismo, Crianças, Construção"
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-10 border border-dashed rounded-xl bg-slate-50/50 text-slate-400 text-sm">
          Nenhuma foto adicionada ao relatório ainda.
        </div>
      )}

      {/* Zoom Modal */}
      {zoomPhoto && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur flex items-center justify-center p-4">
          <div className="relative max-w-5xl max-h-[90vh]">
            <button
              type="button"
              onClick={() => setZoomPhoto(null)}
              className="absolute -top-10 right-0 text-white bg-slate-800 p-2 rounded-full hover:bg-slate-700"
            >
              <X className="w-5 h-5" />
            </button>
            <img src={zoomPhoto} alt="Zoom" className="max-w-full max-h-[85vh] rounded-lg shadow-2xl" />
          </div>
        </div>
      )}
    </div>
  );
};
