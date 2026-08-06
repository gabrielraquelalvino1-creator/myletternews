import React, { useState } from 'react';
import { BackgroundConfig, BackgroundCategory } from '../types';
import {
  ALL_PRESETS_BY_CATEGORY,
  DEFAULT_BACKGROUND_CONFIG,
  BackgroundPreset,
} from '../lib/backgroundLibrary';
import {
  Palette,
  Sparkles,
  Layers,
  UploadCloud,
  Sliders,
  ShieldCheck,
  RotateCcw,
  Check,
  Eye,
  Maximize2,
  Minimize2,
  Grid,
  Sun,
  Contrast,
  SlidersHorizontal,
  Move,
  RotateCw,
} from 'lucide-react';

interface Props {
  config?: BackgroundConfig;
  onChange: (newConfig: BackgroundConfig) => void;
}

const CATEGORY_TABS: { id: BackgroundCategory; label: string; icon: any; count: number }[] = [
  { id: 'solid', label: 'Cores Sólidas', icon: Palette, count: ALL_PRESETS_BY_CATEGORY.solid.length },
  { id: 'gradient', label: 'Gradientes', icon: Sparkles, count: ALL_PRESETS_BY_CATEGORY.gradient.length },
  { id: 'texture', label: 'Texturas', icon: Layers, count: ALL_PRESETS_BY_CATEGORY.texture.length },
  { id: 'pattern', label: 'Padrões', icon: Grid, count: ALL_PRESETS_BY_CATEGORY.pattern.length },
  { id: 'social', label: 'Redes Sociais', icon: Sparkles, count: ALL_PRESETS_BY_CATEGORY.social.length },
  { id: 'institutional', label: 'Institucionais', icon: ShieldCheck, count: ALL_PRESETS_BY_CATEGORY.institutional.length },
  { id: 'custom', label: 'Upload Próprio', icon: UploadCloud, count: 0 },
];

export const BackgroundCustomizer: React.FC<Props> = ({ config, onChange }) => {
  const currentConfig: BackgroundConfig = {
    ...DEFAULT_BACKGROUND_CONFIG,
    ...config,
  };

  const [activeCategory, setActiveCategory] = useState<BackgroundCategory>(
    currentConfig.category || 'solid'
  );
  const [showAdvancedControls, setShowAdvancedControls] = useState(false);

  const updateConfig = (updates: Partial<BackgroundConfig>) => {
    onChange({
      ...currentConfig,
      ...updates,
    });
  };

  const selectPreset = (preset: BackgroundPreset) => {
    updateConfig({
      category: preset.category,
      presetId: preset.id,
      color: preset.config.color || currentConfig.color,
      gradient: preset.config.gradient || '',
      texturePattern: preset.config.texturePattern || '',
      customImageUrl: preset.category === 'custom' ? currentConfig.customImageUrl : '',
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(file.type)) {
      alert('Por favor, envie um arquivo nos formatos JPG, PNG ou WEBP.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        updateConfig({
          category: 'custom',
          presetId: 'custom-user-image',
          customImageUrl: result,
          fitMode: 'cover',
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const presets = ALL_PRESETS_BY_CATEGORY[activeCategory] || [];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
      {/* Title & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-blue-50 text-blue-600 font-bold text-xs">
              <Palette className="w-4 h-4" />
            </span>
            <h3 className="font-serif font-bold text-lg text-slate-900">
              Personalização do Plano de Fundo
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Escolha uma cor, gradiente, textura ou envie sua própria imagem. Seu conteúdo permanece 100% protegido e legível.
          </p>
        </div>

        <button
          onClick={() => onChange(DEFAULT_BACKGROUND_CONFIG)}
          className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg font-semibold transition"
          title="Restaurar o fundo branco padrão"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Restaurar Padrão
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none border-b border-slate-100">
        {CATEGORY_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
              {tab.count > 0 && (
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive ? 'bg-blue-500 text-white' : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* CATEGORY GALLERY PRESETS */}
      {activeCategory !== 'custom' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {presets.map((preset) => {
            const isSelected = currentConfig.presetId === preset.id;
            return (
              <button
                key={preset.id}
                onClick={() => selectPreset(preset)}
                className={`group relative rounded-xl border p-2 flex flex-col items-center gap-2 text-left transition ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50/50 ring-2 ring-blue-600/20 shadow-sm'
                    : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50'
                }`}
              >
                {/* Visual Preview Box */}
                <div
                  className="w-full h-16 rounded-lg border border-slate-200/80 shadow-2xs relative overflow-hidden flex items-center justify-center"
                  style={{
                    background: preset.previewCss.startsWith('#')
                      ? preset.previewCss
                      : undefined,
                    backgroundImage: !preset.previewCss.startsWith('#')
                      ? preset.previewCss
                      : undefined,
                  }}
                >
                  {isSelected && (
                    <div className="absolute top-1 right-1 w-5 h-5 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-md">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}

                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-black/40 text-white backdrop-blur-xs opacity-0 group-hover:opacity-100 transition">
                    Aplicar
                  </span>
                </div>

                <div className="w-full text-center">
                  <span className="block text-xs font-bold text-slate-800 truncate">
                    {preset.name}
                  </span>
                  <span className="block text-[10px] text-slate-400 truncate">
                    {preset.description}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* CUSTOM IMAGE UPLOAD PANEL */}
      {activeCategory === 'custom' && (
        <div className="space-y-4">
          <div className="border-2 border-dashed border-slate-300 rounded-2xl p-6 text-center hover:border-blue-500 transition bg-slate-50/50">
            <input
              type="file"
              id="bg-file-upload"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileUpload}
              className="hidden"
            />
            <label
              htmlFor="bg-file-upload"
              className="cursor-pointer flex flex-col items-center gap-2"
            >
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                <UploadCloud className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-800 block">
                  Clique aqui para enviar uma Imagem de Fundo
                </span>
                <span className="text-[11px] text-slate-500 block">
                  Suporta JPG, PNG e WEBP (recomendado alta resolução)
                </span>
              </div>
            </label>
          </div>

          {currentConfig.customImageUrl && (
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">Imagem Carregada:</span>
                <button
                  onClick={() => updateConfig({ customImageUrl: '' })}
                  className="text-xs text-rose-600 hover:underline font-semibold"
                >
                  Remover Imagem
                </button>
              </div>

              {/* Mode of fit */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {[
                  { id: 'cover', label: 'Preencher' },
                  { id: 'contain', label: 'Ajustar' },
                  { id: 'fill', label: 'Esticar' },
                  { id: 'center', label: 'Centralizar' },
                  { id: 'repeat', label: 'Repetir (Mosaico)' },
                ].map((mode) => (
                  <button
                    key={mode.id}
                    onClick={() =>
                      updateConfig({
                        fitMode: mode.id as any,
                        repeat: mode.id === 'repeat',
                      })
                    }
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                      currentConfig.fitMode === mode.id
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* SMART CONTENT PROTECTION (PROTEÇÃO INTELIGENTE DO CONTEÚDO) */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/80 rounded-2xl p-4 sm:p-5 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-blue-950 uppercase tracking-wider">
                Proteção Inteligente do Conteúdo
              </h4>
              <p className="text-xs text-blue-800">
                Preserva automaticamente a leitura perfeita de títulos, textos, legendas, QR Codes e fotos sobre qualquer plano de fundo.
              </p>
            </div>
          </div>

          <label className="relative inline-flex items-center cursor-pointer shrink-0">
            <input
              type="checkbox"
              checked={currentConfig.enableLegibilityGuard !== false}
              onChange={(e) => updateConfig({ enableLegibilityGuard: e.target.checked })}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>

        {currentConfig.enableLegibilityGuard !== false && (
          <div className="pt-2 border-t border-blue-200/50 flex flex-col sm:flex-row items-center gap-4">
            <span className="text-xs font-semibold text-blue-900 whitespace-nowrap">
              Intensidade da Máscara de Leitura: {currentConfig.guardOpacity ?? 15}%
            </span>
            <input
              type="range"
              min={0}
              max={80}
              value={currentConfig.guardOpacity ?? 15}
              onChange={(e) => updateConfig({ guardOpacity: Number(e.target.value) })}
              className="w-full accent-blue-600 h-1.5 bg-blue-200 rounded-lg cursor-pointer"
            />
          </div>
        )}
      </div>

      {/* FINE ADJUSTMENTS CONTROLS (OPACIDADE, BRILHO, CONTRASTE, DESFOQUE, ESCALA, ROTAÇÃO) */}
      <div className="border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4 bg-slate-50/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-slate-700" />
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Ajustes Finos de Imagem & Efeitos
            </h4>
          </div>

          <button
            onClick={() => setShowAdvancedControls(!showAdvancedControls)}
            className="text-xs text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1"
          >
            {showAdvancedControls ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            {showAdvancedControls ? 'Ocultar Controles' : 'Expandir Ajustes'}
          </button>
        </div>

        {showAdvancedControls && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2">
            {/* Opacidade */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Opacidade</span>
                <span>{currentConfig.opacity ?? 100}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={currentConfig.opacity ?? 100}
                onChange={(e) => updateConfig({ opacity: Number(e.target.value) })}
                className="w-full accent-blue-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>

            {/* Brilho */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Brilho</span>
                <span>{currentConfig.brightness ?? 100}%</span>
              </div>
              <input
                type="range"
                min={20}
                max={180}
                value={currentConfig.brightness ?? 100}
                onChange={(e) => updateConfig({ brightness: Number(e.target.value) })}
                className="w-full accent-blue-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>

            {/* Contraste */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Contraste</span>
                <span>{currentConfig.contrast ?? 100}%</span>
              </div>
              <input
                type="range"
                min={20}
                max={180}
                value={currentConfig.contrast ?? 100}
                onChange={(e) => updateConfig({ contrast: Number(e.target.value) })}
                className="w-full accent-blue-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>

            {/* Saturação */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Saturação</span>
                <span>{currentConfig.saturate ?? 100}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={200}
                value={currentConfig.saturate ?? 100}
                onChange={(e) => updateConfig({ saturate: Number(e.target.value) })}
                className="w-full accent-blue-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>

            {/* Desfoque */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Desfoque (Blur)</span>
                <span>{currentConfig.blur ?? 0}px</span>
              </div>
              <input
                type="range"
                min={0}
                max={15}
                value={currentConfig.blur ?? 0}
                onChange={(e) => updateConfig({ blur: Number(e.target.value) })}
                className="w-full accent-blue-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>

            {/* Escala */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Escala (Zoom)</span>
                <span>{currentConfig.scale ?? 100}%</span>
              </div>
              <input
                type="range"
                min={50}
                max={200}
                value={currentConfig.scale ?? 100}
                onChange={(e) => updateConfig({ scale: Number(e.target.value) })}
                className="w-full accent-blue-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>

            {/* Posição X */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Posição X</span>
                <span>{currentConfig.positionX ?? 0}%</span>
              </div>
              <input
                type="range"
                min={-50}
                max={50}
                value={currentConfig.positionX ?? 0}
                onChange={(e) => updateConfig({ positionX: Number(e.target.value) })}
                className="w-full accent-blue-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>

            {/* Posição Y */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Posição Y</span>
                <span>{currentConfig.positionY ?? 0}%</span>
              </div>
              <input
                type="range"
                min={-50}
                max={50}
                value={currentConfig.positionY ?? 0}
                onChange={(e) => updateConfig({ positionY: Number(e.target.value) })}
                className="w-full accent-blue-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>

            {/* Rotação */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Rotação</span>
                <span>{currentConfig.rotation ?? 0}°</span>
              </div>
              <input
                type="range"
                min={-180}
                max={180}
                value={currentConfig.rotation ?? 0}
                onChange={(e) => updateConfig({ rotation: Number(e.target.value) })}
                className="w-full accent-blue-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
