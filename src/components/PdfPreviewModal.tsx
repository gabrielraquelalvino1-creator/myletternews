import React, { useState } from 'react';
import { ReportData, TemplateId, PhotoItem, BackgroundConfig } from '../types';
import { PdfContainer } from './pdfTemplates/PdfContainer';
import { BackgroundCustomizer } from './BackgroundCustomizer';
import { downloadReportPdf } from '../lib/pdfGenerator';
import { TEMPLATES_LIST } from '../lib/defaults';
import {
  X,
  Download,
  Printer,
  Sparkles,
  Layout,
  ZoomIn,
  ZoomOut,
  Share2,
  AlertCircle,
  CheckCircle2,
  Move,
  Check,
  BarChart2,
  Palette,
  Globe,
} from 'lucide-react';

interface Props {
  report: ReportData;
  isOpen: boolean;
  onClose: () => void;
  onTemplateChange: (tplId: TemplateId) => void;
  onOpenSocialKit: () => void;
  onOpenTranslation?: () => void;
  onReportChange?: (updatedReport: ReportData) => void;
}

export const PdfPreviewModal: React.FC<Props> = ({
  report,
  isOpen,
  onClose,
  onTemplateChange,
  onOpenSocialKit,
  onOpenTranslation,
  onReportChange,
}) => {
  const [downloading, setDownloading] = useState(false);
  const [progressMsg, setProgressMsg] = useState<string | null>(null);
  const [progressPercent, setProgressPercent] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState(0.85);
  const [isEditingLayout, setIsEditingLayout] = useState(false);
  const [showBgCustomizer, setShowBgCustomizer] = useState(false);

  if (!isOpen) return null;

  const handleUpdatePhoto = (updatedPhoto: PhotoItem) => {
    if (!onReportChange) return;
    const currentPhotos = report.photos || [];
    const updatedPhotos = currentPhotos.map((p) => (p.id === updatedPhoto.id ? updatedPhoto : p));
    onReportChange({
      ...report,
      photos: updatedPhotos,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleDownloadPdf = async () => {
    setDownloading(true);
    setErrorMessage(null);
    setSuccessMsg(null);
    setProgressPercent(15);
    setProgressMsg('Preparando documento A4...');

    try {
      await downloadReportPdf(report, 'pdf-render-target', (status) => {
        setProgressMsg(status);
        if (status.includes('fotos') || status.includes('Otimizando')) setProgressPercent(35);
        else if (status.includes('renderização') || status.includes('Processando')) setProgressPercent(65);
        else if (status.includes('Formatando') || status.includes('A4')) setProgressPercent(85);
        else if (status.includes('Finalizando') || status.includes('download')) setProgressPercent(95);
      });

      setProgressPercent(100);
      setProgressMsg('PDF A4 gerado com sucesso!');
      setSuccessMsg('PDF gerado e enviado para download com sucesso!');
      setTimeout(() => {
        setSuccessMsg(null);
        setDownloading(false);
        setProgressMsg(null);
        setProgressPercent(0);
      }, 2500);
    } catch (err: any) {
      console.error('Erro na exportação de PDF:', err);
      const cause = err?.message || 'Falha ao processar imagens e layout no seu navegador.';
      setErrorMessage(`Não foi possível baixar o PDF: ${cause}`);
      setDownloading(false);
      setProgressMsg(null);
      setProgressPercent(0);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-between p-4 sm:p-6 overflow-hidden relative">
      {/* Top Modal Controls */}
      <div className="w-full max-w-6xl bg-slate-900 text-white rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-xl border border-slate-800 z-10">
        <div>
          <h2 className="text-base font-bold font-serif text-white flex items-center gap-2">
            Visualização do PDF A4
            <span className="text-[10px] bg-amber-500/20 text-amber-300 font-mono px-2 py-0.5 rounded border border-amber-500/30">
              Pronto para Impressão
            </span>
          </h2>
          <p className="text-xs text-slate-400">
            {report.title} • {report.month} {report.year}
          </p>
        </div>

        {/* Template Quick Switcher */}
        <div className="flex items-center gap-2">
          <Layout className="w-4 h-4 text-slate-400" />
          <select
            value={report.templateId}
            onChange={(e) => onTemplateChange(e.target.value as TemplateId)}
            className="bg-slate-800 text-white text-xs rounded-lg px-3 py-1.5 border border-slate-700 font-medium focus:ring-1 focus:ring-blue-500"
          >
            {TEMPLATES_LIST.map((tpl) => (
              <option key={tpl.id} value={tpl.id}>
                {tpl.name}
              </option>
            ))}
          </select>
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg border border-slate-700">
          <button
            onClick={() => setZoomLevel((z) => Math.max(0.5, z - 0.1))}
            className="p-1 hover:bg-slate-700 rounded text-slate-300"
            title="Reduzir zoom"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono px-2 text-slate-300">{Math.round(zoomLevel * 100)}%</span>
          <button
            onClick={() => setZoomLevel((z) => Math.min(1.2, z + 0.1))}
            className="p-1 hover:bg-slate-700 rounded text-slate-300"
            title="Aumentar zoom"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
        </div>

        {/* Edit Layout Mode Toggle Button */}
        <button
          onClick={() => setIsEditingLayout(!isEditingLayout)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition shadow-sm border ${
            isEditingLayout
              ? 'bg-amber-500 text-slate-950 border-amber-400 ring-2 ring-amber-400/50'
              : 'bg-slate-800 hover:bg-slate-700 text-blue-300 border-blue-500/30'
          }`}
          title="Alternar modo de edição visual de fotos e posições"
        >
          {isEditingLayout ? <Check className="w-4 h-4 text-slate-950" /> : <Move className="w-4 h-4 text-blue-400" />}
          <span>{isEditingLayout ? 'Concluir Edição' : 'Editar Layout'}</span>
        </button>

        {/* Toggle Stats in PDF */}
        <button
          onClick={() => {
            if (!onReportChange) return;
            const newShowStats = report.showStats === true ? false : true;
            onReportChange({
              ...report,
              showStats: newShowStats,
              updatedAt: new Date().toISOString(),
            });
          }}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition border ${
            report.showStats === true
              ? 'bg-blue-600/30 text-blue-300 border-blue-500/50 hover:bg-blue-600/40'
              : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
          }`}
          title="Exibir ou remover o bloco de estatísticas numéricas do PDF"
        >
          <BarChart2 className={`w-4 h-4 ${report.showStats === true ? 'text-blue-400' : 'text-slate-500'}`} />
          <span>{report.showStats === true ? 'Estatísticas: Visíveis' : 'Estatísticas: Ocultas'}</span>
        </button>

        {/* Toggle Background Customizer */}
        <button
          onClick={() => setShowBgCustomizer(!showBgCustomizer)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition border ${
            showBgCustomizer
              ? 'bg-blue-600 text-white border-blue-500 ring-2 ring-blue-500/30'
              : 'bg-slate-800 hover:bg-slate-700 text-purple-300 border-purple-500/30'
          }`}
          title="Personalizar plano de fundo (Cores, Gradientes, Texturas, Imagens)"
        >
          <Palette className="w-4 h-4 text-purple-400" />
          <span>Plano de Fundo</span>
        </button>

        {/* Translation Option Button */}
        {onOpenTranslation && (
          <button
            onClick={onOpenTranslation}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-blue-300 px-3 py-1.5 rounded-lg text-xs font-bold transition border border-blue-500/40 shadow-sm"
            title="Traduzir o relatório em tempo real para múltiplos idiomas"
          >
            <Globe className="w-4 h-4 text-blue-400" />
            <span>🌐 Tradução</span>
            {report.activeLanguage && report.activeLanguage !== 'pt' && (
              <span className="text-[10px] bg-blue-500 text-slate-950 font-bold px-1.5 py-0.2 rounded uppercase">
                {report.activeLanguage}
              </span>
            )}
          </button>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenSocialKit}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 px-3 py-1.5 rounded-lg text-xs font-semibold transition border border-amber-500/30"
          >
            <Share2 className="w-4 h-4 text-amber-400" />
            <span>Gerar Kit Redes Sociais</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition border border-slate-700"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimir</span>
          </button>

          <button
            onClick={handleDownloadPdf}
            disabled={downloading}
            className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 px-4 py-1.5 rounded-lg text-xs font-bold transition shadow-md active:scale-95 disabled:opacity-50"
          >
            {downloading ? (
              <Sparkles className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            <span>{downloading ? 'Gerando PDF...' : 'Baixar PDF A4'}</span>
          </button>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Progress Overlay Modal */}
      {downloading && (
        <div className="absolute inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-6">
          <div className="bg-slate-900 border border-slate-700 p-8 rounded-2xl max-w-md w-full text-center space-y-6 shadow-2xl">
            <div className="w-14 h-14 bg-amber-500/20 text-amber-400 rounded-full flex items-center justify-center mx-auto animate-pulse">
              <Sparkles className="w-8 h-8 animate-spin" />
            </div>

            <div>
              <h3 className="text-base font-bold text-white font-serif">Exportando Relatório PDF A4</h3>
              <p className="text-xs text-slate-400 mt-1">{progressMsg || 'Formatando páginas para impressão...'}</p>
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
                <span>Alta Definição A4</span>
                <span>{progressPercent}%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Status Notifications */}
      {errorMessage && (
        <div className="w-full max-w-6xl bg-rose-950/90 border border-rose-500/50 text-rose-200 px-4 py-2.5 rounded-xl mt-3 flex items-center justify-between text-xs z-10 shadow-lg">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{errorMessage}</span>
          </div>
          <button
            onClick={handleDownloadPdf}
            className="bg-rose-800 hover:bg-rose-700 text-white px-2.5 py-1 rounded text-[11px] font-bold"
          >
            Tentar Novamente
          </button>
        </div>
      )}

      {successMsg && (
        <div className="w-full max-w-6xl bg-emerald-950/90 border border-emerald-500/50 text-emerald-200 px-4 py-2.5 rounded-xl mt-3 flex items-center gap-2 text-xs z-10 shadow-lg">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Layout Editing Active Banner */}
      {isEditingLayout && (
        <div className="w-full max-w-6xl bg-amber-500/10 border border-amber-500/40 text-amber-200 px-4 py-2 rounded-xl mt-2 flex items-center justify-between text-xs z-10 shadow-lg animate-in fade-in">
          <div className="flex items-center gap-2">
            <Move className="w-4 h-4 text-amber-400 animate-pulse shrink-0" />
            <span className="font-medium">
              <strong className="text-amber-300">Modo de Diagramação Ativo:</strong> Arraste as fotos com o mouse/dedo, use a pinça de zoom, ou altere rotação e enquadramento nos controles das fotos.
            </span>
          </div>
          <button
            onClick={() => setIsEditingLayout(false)}
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 px-3 py-1 rounded text-[11px] font-bold shadow-xs shrink-0"
          >
            Concluir Edição
          </button>
        </div>
      )}

      {/* Background Customizer Drawer Panel */}
      {showBgCustomizer && (
        <div className="w-full max-w-5xl bg-slate-900/95 border border-purple-500/30 rounded-2xl p-4 mt-3 z-20 shadow-2xl backdrop-blur-md animate-in slide-in-from-top-4">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Palette className="w-4 h-4 text-purple-400" />
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                Personalização de Plano de Fundo em Tempo Real
              </h4>
            </div>
            <button
              onClick={() => setShowBgCustomizer(false)}
              className="text-xs text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 px-2.5 py-1 rounded-lg"
            >
              Fechar Painel
            </button>
          </div>
          <BackgroundCustomizer
            config={report.backgroundConfig}
            onChange={(newBgConfig: BackgroundConfig) => {
              if (onReportChange) {
                onReportChange({
                  ...report,
                  backgroundConfig: newBgConfig,
                  updatedAt: new Date().toISOString(),
                });
              }
            }}
          />
        </div>
      )}

      {/* Main Preview Container Scrollable Area */}
      <div className="w-full h-full overflow-auto flex items-start justify-center p-6 my-4 relative">
        {/* Blueprint Grid Lines Overlay in Layout Edit Mode */}
        {isEditingLayout && (
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f615_1px,transparent_1px),linear-gradient(to_bottom,#3b82f615_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none z-0" />
        )}
        <div
          style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'top center' }}
          className="transition-transform duration-150 relative z-10"
        >
          <div id="pdf-render-target" className="shadow-2xl">
            <PdfContainer
              data={report}
              isEditingLayout={isEditingLayout}
              onUpdatePhoto={handleUpdatePhoto}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
