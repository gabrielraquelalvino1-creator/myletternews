import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Globe,
  X,
  Sparkles,
  Check,
  RefreshCw,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Languages,
} from 'lucide-react';
import { ReportData } from '../types';
import {
  SUPPORTED_LANGUAGES,
  SupportedLanguage,
  requestReportTranslation,
} from '../lib/translationHelper';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  report: ReportData;
  onChange: (updatedReport: ReportData) => void;
}

export const TranslationModal: React.FC<Props> = ({
  isOpen,
  onClose,
  report,
  onChange,
}) => {
  const [selectedLang, setSelectedLang] = useState<string>(
    report.activeLanguage || 'pt'
  );
  const [translateBibleVerses, setTranslateBibleVerses] = useState<boolean>(true);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const currentLangObj =
    SUPPORTED_LANGUAGES.find((l) => l.code === selectedLang) ||
    SUPPORTED_LANGUAGES[0];

  const hasCachedTranslation = (code: string) => {
    if (code === 'pt') return true;
    return Boolean(report.translations?.[code]);
  };

  const handleSelectLanguage = async (lang: SupportedLanguage) => {
    setSelectedLang(lang.code);
    setErrorMessage(null);

    if (lang.code === 'pt') {
      onChange({
        ...report,
        activeLanguage: 'pt',
        updatedAt: new Date().toISOString(),
      });
      return;
    }

    // Check if translation exists
    if (report.translations?.[lang.code]) {
      onChange({
        ...report,
        activeLanguage: lang.code,
        updatedAt: new Date().toISOString(),
      });
      return;
    }

    // Otherwise trigger translation
    await performTranslation(lang.code, translateBibleVerses);
  };

  const performTranslation = async (targetCode: string, translateVerses: boolean = translateBibleVerses) => {
    setLoading(true);
    setErrorMessage(null);
    try {
      const { detectedSourceLanguage, translationData } =
        await requestReportTranslation(report, targetCode, translateVerses);

      const updatedTranslations = {
        ...(report.translations || {}),
        [targetCode]: translationData,
      };

      onChange({
        ...report,
        activeLanguage: targetCode,
        detectedSourceLanguage: detectedSourceLanguage || 'Português',
        translations: updatedTranslations,
        updatedAt: new Date().toISOString(),
      });
    } catch (err: any) {
      console.error('Failed to translate:', err);
      setErrorMessage(
        err?.message || 'Ocorreu um erro ao realizar a tradução com IA.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="bg-white rounded-3xl shadow-2xl border border-slate-200 max-w-xl w-full overflow-hidden my-8"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white p-6 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-600/30 border border-blue-400/40 flex items-center justify-center text-blue-300 shadow-inner">
              <Globe className="w-5 h-5 text-blue-300" />
            </div>
            <div>
              <h3 className="font-bold text-lg font-serif tracking-tight text-white flex items-center gap-2">
                Tradução do Relatório
                <span className="text-[10px] bg-amber-500/20 text-amber-300 font-mono px-2 py-0.5 rounded border border-amber-500/30 font-sans">
                  IA em Tempo Real
                </span>
              </h3>
              <p className="text-xs text-slate-300">
                Selecione o idioma desejado. Atualização instantânea do PDF e Firebase.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Source Language Info Pill */}
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2.5 text-xs text-slate-700 font-medium">
              <Languages className="w-4 h-4 text-blue-600" />
              <span>
                Idioma do Conteúdo Original:{' '}
                <strong className="text-slate-900 font-bold">
                  {report.detectedSourceLanguage || 'Português'}
                </strong>
              </span>
            </div>
            <span className="text-[10px] bg-emerald-100 text-emerald-800 font-semibold px-2.5 py-1 rounded-full border border-emerald-200">
              Detectado
            </span>
          </div>

          {/* Bible Verses Toggle Option */}
          <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <BookOpen className="w-4 h-4 text-amber-700 shrink-0" />
              <div>
                <p className="text-xs font-bold text-amber-950">Traduzir versículos bíblicos</p>
                <p className="text-[10.5px] text-amber-800">
                  Aplica a versão bíblica oficial do idioma preservando referências exatas.
                </p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0">
              <input
                type="checkbox"
                checked={translateBibleVerses}
                onChange={(e) => {
                  const val = e.target.checked;
                  setTranslateBibleVerses(val);
                  if (selectedLang !== 'pt') {
                    performTranslation(selectedLang, val);
                  }
                }}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-amber-600"></div>
            </label>
          </div>

          {/* Target Languages Grid */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
              Escolha o Idioma Alvo:
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SUPPORTED_LANGUAGES.map((lang) => {
                const isSelected = selectedLang === lang.code;
                const isCached = hasCachedTranslation(lang.code);

                return (
                  <button
                    key={lang.code}
                    onClick={() => handleSelectLanguage(lang)}
                    disabled={loading}
                    className={`relative p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between h-full ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/80 shadow-sm ring-2 ring-blue-500/20'
                        : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{lang.flag}</span>
                        <div>
                          <p className="text-xs font-bold text-slate-900">
                            {lang.name}
                          </p>
                          <p className="text-[10px] text-slate-500">
                            {lang.nativeName}
                          </p>
                        </div>
                      </div>

                      {isSelected && (
                        <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                      )}
                    </div>

                    <div className="mt-2 pt-2 border-t border-slate-200/60 flex items-center justify-between text-[10px] text-slate-600">
                      <div className="flex items-center gap-1 font-mono text-[9.5px]">
                        <BookOpen className="w-3 h-3 text-amber-600 shrink-0" />
                        <span className="truncate max-w-[170px]" title={lang.bibleVersion}>
                          {lang.bibleVersion}
                        </span>
                      </div>
                      {isCached && lang.code !== 'pt' && (
                        <span className="text-[9px] bg-emerald-50 text-emerald-700 font-bold px-1.5 py-0.5 rounded border border-emerald-200">
                          Pronto
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Loading state */}
          {loading && (
            <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 flex items-center gap-3 text-amber-900 text-xs animate-pulse">
              <RefreshCw className="w-5 h-5 text-amber-600 animate-spin shrink-0" />
              <div>
                <p className="font-bold">Traduzindo em tempo real com Gemini IA...</p>
                <p className="text-[11px] text-amber-800">
                  Preservando nomes próprios, datas, locais e aplicando a versão bíblica oficial do idioma ({currentLangObj.bibleVersion}).
                </p>
              </div>
            </div>
          )}

          {/* Error Message */}
          {errorMessage && (
            <div className="bg-rose-50 rounded-2xl p-4 border border-rose-200 flex items-center justify-between text-rose-900 text-xs">
              <div className="flex items-center gap-2.5">
                <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                <span>{errorMessage}</span>
              </div>
              <button
                onClick={() => performTranslation(selectedLang)}
                className="px-3 py-1 rounded-lg bg-rose-600 text-white font-bold text-[11px] hover:bg-rose-700 transition"
              >
                Tentar Novamente
              </button>
            </div>
          )}

          {/* Status and Action bar */}
          {!loading && !errorMessage && (
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>
                    {selectedLang === 'pt'
                      ? 'Exibindo versão original em Português'
                      : `Tradução ativa: ${currentLangObj.name} (${currentLangObj.flag})`}
                  </span>
                </div>

                {selectedLang !== 'pt' && (
                  <button
                    onClick={() => performTranslation(selectedLang)}
                    className="flex items-center gap-1 text-[11px] font-bold text-blue-600 hover:text-blue-800 transition"
                  >
                    <RefreshCw className="w-3 h-3" />
                    Re-traduzir
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2 text-[10.5px] text-slate-500 pt-1 border-t border-slate-200">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span>
                  Tradução preserva nomes de pessoas, locais e usa a bíblia oficial. Salva no Firebase.
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-50 p-4 px-6 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={() => {
              onChange({
                ...report,
                activeLanguage: 'pt',
                updatedAt: new Date().toISOString(),
              });
              setSelectedLang('pt');
            }}
            className="text-xs font-bold text-slate-600 hover:text-slate-900 transition"
          >
            Restaurar Original (PT)
          </button>

          <button
            onClick={onClose}
            className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-5 py-2.5 rounded-xl text-xs shadow-sm transition"
          >
            Concluído
          </button>
        </div>
      </motion.div>
    </div>
  );
};
