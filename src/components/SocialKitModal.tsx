import React, { useState } from 'react';
import { ReportData } from '../types';
import { SocialCardRenderers } from './socialKit/SocialCardRenderers';
import { downloadSocialCardImage } from '../lib/socialKitGenerator';
import { getReportForDisplay } from '../lib/translationHelper';
import { X, Download, Instagram, Sparkles, AlertCircle, CheckCircle2, FileImage } from 'lucide-react';

interface Props {
  report: ReportData;
  isOpen: boolean;
  onClose: () => void;
}

export const SocialKitModal: React.FC<Props> = ({ report, isOpen, onClose }) => {
  const displayReport = getReportForDisplay(report);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [progressMsg, setProgressMsg] = useState<string | null>(null);
  const [progressPercent, setProgressPercent] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleDownload = async (elementId: string, filenameBase: string, format: 'png' | 'jpeg') => {
    setDownloadingId(elementId);
    setErrorMessage(null);
    setSuccessMsg(null);
    setProgressPercent(15);
    setProgressMsg('Preparando layout da arte...');

    const ext = format === 'png' ? '.png' : '.jpg';
    const filename = filenameBase.endsWith(ext) ? filenameBase : `${filenameBase}${ext}`;

    try {
      await downloadSocialCardImage(elementId, filename, format, (status) => {
        setProgressMsg(status);
        if (status.includes('fontes')) setProgressPercent(35);
        else if (status.includes('Otimizando')) setProgressPercent(50);
        else if (status.includes('Processando')) setProgressPercent(75);
        else if (status.includes('Finalizando')) setProgressPercent(90);
        else if (status.includes('compartilhamento') || status.includes('Iniciando')) setProgressPercent(98);
      });

      setProgressPercent(100);
      setProgressMsg('Concluído com sucesso!');
      setSuccessMsg(`Arquivo (${filename}) gerado e pronto para uso!`);
      setTimeout(() => {
        setSuccessMsg(null);
        setDownloadingId(null);
        setProgressMsg(null);
        setProgressPercent(0);
      }, 2500);
    } catch (err: any) {
      console.error('Erro ao exportar imagem:', err);
      const cause = err?.message || 'Ocorreu um erro ao converter o layout em imagem.';
      setErrorMessage(`Não foi possível gerar a imagem: ${cause}`);
      setDownloadingId(null);
      setProgressMsg(null);
      setProgressPercent(0);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      <div className="bg-slate-900 text-white rounded-2xl w-full max-w-6xl max-h-[90vh] flex flex-col shadow-2xl border border-slate-800 relative">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-tr from-amber-500 to-rose-500 rounded-xl">
              <Instagram className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-serif text-white">
                Kit de Redes Sociais Automatizado
              </h2>
              <p className="text-xs text-slate-400">
                Imagens prontas em alta qualidade para Instagram, Stories, Status do WhatsApp e Banners.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Export Progress Overlay Modal */}
        {downloadingId && (
          <div className="absolute inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-6 rounded-2xl">
            <div className="bg-slate-900 border border-slate-700 p-8 rounded-2xl max-w-md w-full text-center space-y-6 shadow-2xl">
              <div className="w-14 h-14 bg-amber-500/20 text-amber-400 rounded-full flex items-center justify-center mx-auto animate-pulse">
                <Sparkles className="w-8 h-8 animate-spin" />
              </div>

              <div>
                <h3 className="text-base font-bold text-white font-serif">Gerando Imagem Social</h3>
                <p className="text-xs text-slate-400 mt-1">{progressMsg || 'Processando em alta resolução...'}</p>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden border border-slate-700">
                  <div
                    className="bg-gradient-to-r from-amber-500 to-emerald-400 h-full transition-all duration-300 rounded-full"
                    style={{ width: `${Math.max(10, progressPercent)}%` }}
                  />
                </div>
                <div className="flex justify-between text-[11px] font-mono text-slate-400">
                  <span>Alta Qualidade 2x</span>
                  <span>{progressPercent}%</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Status Messages */}
        {errorMessage && (
          <div className="mx-6 mt-4 p-3 bg-rose-950/90 border border-rose-500/50 text-rose-200 rounded-xl text-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{errorMessage}</span>
            </div>
            <button
              onClick={() => setErrorMessage(null)}
              className="text-rose-400 font-bold hover:text-white"
            >
              OK
            </button>
          </div>
        )}

        {successMsg && (
          <div className="mx-6 mt-4 p-3 bg-emerald-950/90 border border-emerald-500/50 text-emerald-200 rounded-xl text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Content Tabs & Cards Scrollable Grid */}
        <div className="p-6 overflow-y-auto space-y-8">
          {/* SECTION 1: INSTAGRAM CAROUSEL */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="font-bold text-sm text-amber-300 font-serif flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                1. Carrossel para Instagram (Cards 1080x1350)
              </h3>
              <span className="text-xs text-slate-400">4 Slides Sequenciais</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
              {/* Slide 1: Cover */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col items-center gap-3">
                <span className="text-xs font-bold text-slate-400">Slide 1 — Capa</span>
                <div className="transform scale-[0.45] origin-top -mb-[360px]">
                  <SocialCardRenderers data={displayReport} slideType="cover" />
                </div>
                <div className="flex gap-2 w-full pt-2">
                  <button
                    type="button"
                    onClick={() => handleDownload('social-slide-cover', 'Instagram_Carrossel_01_Capa', 'png')}
                    disabled={downloadingId !== null}
                    className="flex-1 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1 shadow disabled:opacity-50"
                  >
                    <Download className="w-3 h-3" />
                    <span>PNG</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownload('social-slide-cover', 'Instagram_Carrossel_01_Capa', 'jpeg')}
                    disabled={downloadingId !== null}
                    className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1 border border-slate-700 shadow disabled:opacity-50"
                  >
                    <FileImage className="w-3 h-3 text-amber-400" />
                    <span>JPEG</span>
                  </button>
                </div>
              </div>

              {/* Slide 2: Overview */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col items-center gap-3">
                <span className="text-xs font-bold text-slate-400">Slide 2 — Resumo</span>
                <div className="transform scale-[0.45] origin-top -mb-[360px]">
                  <SocialCardRenderers data={displayReport} slideType="overview" />
                </div>
                <div className="flex gap-2 w-full pt-2">
                  <button
                    type="button"
                    onClick={() => handleDownload('social-slide-overview', 'Instagram_Carrossel_02_Resumo', 'png')}
                    disabled={downloadingId !== null}
                    className="flex-1 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1 shadow disabled:opacity-50"
                  >
                    <Download className="w-3 h-3" />
                    <span>PNG</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownload('social-slide-overview', 'Instagram_Carrossel_02_Resumo', 'jpeg')}
                    disabled={downloadingId !== null}
                    className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1 border border-slate-700 shadow disabled:opacity-50"
                  >
                    <FileImage className="w-3 h-3 text-amber-400" />
                    <span>JPEG</span>
                  </button>
                </div>
              </div>

              {/* Slide 3: Stats */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col items-center gap-3">
                <span className="text-xs font-bold text-slate-400">Slide 3 — Impacto</span>
                <div className="transform scale-[0.45] origin-top -mb-[360px]">
                  <SocialCardRenderers data={displayReport} slideType="stats" />
                </div>
                <div className="flex gap-2 w-full pt-2">
                  <button
                    type="button"
                    onClick={() => handleDownload('social-slide-stats', 'Instagram_Carrossel_03_Impacto', 'png')}
                    disabled={downloadingId !== null}
                    className="flex-1 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1 shadow disabled:opacity-50"
                  >
                    <Download className="w-3 h-3" />
                    <span>PNG</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownload('social-slide-stats', 'Instagram_Carrossel_03_Impacto', 'jpeg')}
                    disabled={downloadingId !== null}
                    className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1 border border-slate-700 shadow disabled:opacity-50"
                  >
                    <FileImage className="w-3 h-3 text-amber-400" />
                    <span>JPEG</span>
                  </button>
                </div>
              </div>

              {/* Slide 4: Prayer & PIX */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col items-center gap-3">
                <span className="text-xs font-bold text-slate-400">Slide 4 — Oração & PIX</span>
                <div className="transform scale-[0.45] origin-top -mb-[360px]">
                  <SocialCardRenderers data={displayReport} slideType="prayer" />
                </div>
                <div className="flex gap-2 w-full pt-2">
                  <button
                    type="button"
                    onClick={() => handleDownload('social-slide-prayer', 'Instagram_Carrossel_04_PIX', 'png')}
                    disabled={downloadingId !== null}
                    className="flex-1 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1 shadow disabled:opacity-50"
                  >
                    <Download className="w-3 h-3" />
                    <span>PNG</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownload('social-slide-prayer', 'Instagram_Carrossel_04_PIX', 'jpeg')}
                    disabled={downloadingId !== null}
                    className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1 border border-slate-700 shadow disabled:opacity-50"
                  >
                    <FileImage className="w-3 h-3 text-amber-400" />
                    <span>JPEG</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 2: STORIES & WHATSAPP STATUS */}
          <div className="space-y-4 pt-4 border-t border-slate-800">
            <h3 className="font-bold text-sm text-emerald-400 font-serif flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              2. Instagram Stories & Status do WhatsApp (1080x1920)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              {/* Story 1 */}
              <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 flex flex-col items-center gap-4">
                <span className="text-xs font-bold text-slate-300">Format Vertical (Story / Status)</span>
                <div className="transform scale-[0.6] origin-top -mb-[240px]">
                  <SocialCardRenderers data={displayReport} slideType="story" />
                </div>
                <div className="flex gap-3 w-full pt-2">
                  <button
                    type="button"
                    onClick={() => handleDownload('social-slide-story', 'Instagram_Story_Status', 'png')}
                    disabled={downloadingId !== null}
                    className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 shadow disabled:opacity-50"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Baixar PNG</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownload('social-slide-story', 'Instagram_Story_Status', 'jpeg')}
                    disabled={downloadingId !== null}
                    className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 border border-slate-700 shadow disabled:opacity-50"
                  >
                    <FileImage className="w-3.5 h-3.5 text-amber-400" />
                    <span>Baixar JPEG</span>
                  </button>
                </div>
              </div>

              {/* Banner */}
              <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 flex flex-col items-center gap-4">
                <span className="text-xs font-bold text-slate-300">Banner Horizontal (1200x630)</span>
                <div className="transform scale-[0.75] origin-top -mb-[70px]">
                  <SocialCardRenderers data={displayReport} slideType="banner" />
                </div>
                <div className="flex gap-3 w-full pt-2">
                  <button
                    type="button"
                    onClick={() => handleDownload('social-slide-banner', 'Banner_Informativo_Missionario', 'png')}
                    disabled={downloadingId !== null}
                    className="flex-1 py-2.5 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 shadow disabled:opacity-50"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Baixar PNG</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownload('social-slide-banner', 'Banner_Informativo_Missionario', 'jpeg')}
                    disabled={downloadingId !== null}
                    className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 border border-slate-700 shadow disabled:opacity-50"
                  >
                    <FileImage className="w-3.5 h-3.5 text-amber-400" />
                    <span>Baixar JPEG</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
