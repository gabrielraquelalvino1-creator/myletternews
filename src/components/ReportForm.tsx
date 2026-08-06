import React, { useState } from 'react';
import { ReportData, TemplateId, PhotoItem, BackgroundConfig } from '../types';
import { PhotoGalleryManager } from './PhotoGalleryManager';
import { TemplateSelector } from './TemplateSelector';
import { BackgroundGallery } from './BackgroundGallery';
import {
  FileText,
  Heart,
  Users,
  Compass,
  Smile,
  Image as ImageIcon,
  MessageSquare,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  FileDown,
  Share2,
  Save,
  Palette,
  Globe,
} from 'lucide-react';

interface Props {
  report: ReportData;
  onChange: (updatedReport: ReportData) => void;
  onPreviewPdf: () => void;
  onOpenSocialKit: () => void;
  onOpenTranslation?: () => void;
  onManualSave: () => void;
}

export const FORM_STEPS = [
  { id: 1, name: 'Informações Gerais', icon: FileText },
  { id: 2, name: 'Resumo & Mensagem', icon: MessageSquare },
  { id: 3, name: 'Testemunhos', icon: Heart },
  { id: 4, name: 'Evangelismo', icon: Compass },
  { id: 5, name: 'Discipulado', icon: Users },
  { id: 6, name: 'Crianças & Projetos', icon: Smile },
  { id: 7, name: 'Galeria de Fotos', icon: ImageIcon },
  { id: 8, name: 'Oração & Gratidão', icon: Heart },
  { id: 9, name: 'Seleção do Template', icon: Sparkles },
  { id: 10, name: 'Plano de Fundo', icon: Palette },
  { id: 11, name: 'Exportar & Finalizar', icon: FileDown },
];

export const ReportForm: React.FC<Props> = ({
  report,
  onChange,
  onPreviewPdf,
  onOpenSocialKit,
  onOpenTranslation,
  onManualSave,
}) => {
  const [currentStep, setCurrentStep] = useState(1);

  const updateField = (field: keyof ReportData, value: any) => {
    onChange({
      ...report,
      [field]: value,
      updatedAt: new Date().toISOString(),
    });
  };

  const updateStats = (statField: keyof typeof report.stats, value: number) => {
    onChange({
      ...report,
      stats: {
        ...report.stats,
        [statField]: value,
      },
      updatedAt: new Date().toISOString(),
    });
  };

  const progressPercentage = Math.round((currentStep / FORM_STEPS.length) * 100);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      {/* Top Header & Progress Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block">
              Etapa {currentStep} de {FORM_STEPS.length}
            </span>
            <h2 className="text-xl font-bold font-serif text-slate-900">
              {FORM_STEPS[currentStep - 1].name}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onManualSave}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition"
              title="Salvar Rascunho no Firebase"
            >
              <Save className="w-3.5 h-3.5 text-slate-500" />
              <span>Salvar</span>
            </button>

            {onOpenTranslation && (
              <button
                type="button"
                onClick={onOpenTranslation}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold transition border border-blue-200"
                title="Traduzir o relatório com IA para outros idiomas"
              >
                <Globe className="w-3.5 h-3.5 text-blue-600" />
                <span>🌐 Tradução</span>
                {report.activeLanguage && report.activeLanguage !== 'pt' && (
                  <span className="text-[10px] bg-blue-600 text-white font-mono px-1.5 py-0.2 rounded uppercase">
                    {report.activeLanguage}
                  </span>
                )}
              </button>
            )}

            <button
              onClick={onPreviewPdf}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition shadow-sm"
            >
              <FileDown className="w-4 h-4 text-amber-400" />
              <span>Visualizar PDF</span>
            </button>

            <button
              onClick={onOpenSocialKit}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold transition shadow-sm"
            >
              <Share2 className="w-4 h-4" />
              <span>Kit Redes</span>
            </button>
          </div>
        </div>

        {/* Visual Progress Bar */}
        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
          <div
            className="bg-gradient-to-r from-blue-600 to-amber-500 h-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        {/* Step Tabs Row */}
        <div className="flex items-center gap-1 overflow-x-auto pb-2 scrollbar-none">
          {FORM_STEPS.map((step) => {
            const Icon = step.icon;
            const isActive = currentStep === step.id;
            const isCompleted = currentStep > step.id;

            return (
              <button
                key={step.id}
                onClick={() => setCurrentStep(step.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition ${
                  isActive
                    ? 'bg-blue-600 text-white font-bold shadow-sm'
                    : isCompleted
                    ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                ) : (
                  <Icon className="w-3.5 h-3.5" />
                )}
                <span>{step.id}. {step.name.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Step Body */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        {/* STEP 1: INFORMAÇÕES GERAIS */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <h3 className="font-serif font-bold text-lg text-slate-900 border-b pb-2">
              Informações Gerais do Relatório
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Mês de Referência</label>
                <select
                  value={report.month}
                  onChange={(e) => updateField('month', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-white"
                >
                  {[
                    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
                    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
                  ].map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Ano</label>
                <input
                  type="text"
                  value={report.year}
                  onChange={(e) => updateField('year', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-mono font-semibold"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">Título do Informativo</label>
                <input
                  type="text"
                  value={report.title}
                  onChange={(e) => updateField('title', e.target.value)}
                  placeholder="Ex: Informativo Missionário — Março 2026"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-bold text-slate-900"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">Subtítulo / Versículo Tema</label>
                <input
                  type="text"
                  value={report.subtitle}
                  onChange={(e) => updateField('subtitle', e.target.value)}
                  placeholder="Ex: Leve a luz de Cristo aos confins da terra"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nome do Missionário / Família</label>
                <input
                  type="text"
                  value={report.missionaryName}
                  onChange={(e) => updateField('missionaryName', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Local / Campo de Atuação</label>
                <input
                  type="text"
                  value={report.location}
                  onChange={(e) => updateField('location', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Chave PIX para Ofertas</label>
                <input
                  type="text"
                  value={report.pixKey}
                  onChange={(e) => updateField('pixKey', e.target.value)}
                  placeholder="E-mail, CPF, CNPJ ou Celular"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nome do Favorecido do PIX</label>
                <input
                  type="text"
                  value={report.pixName}
                  onChange={(e) => updateField('pixName', e.target.value)}
                  placeholder="Ex: Pr. João Silva / Missão Ide"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: RESUMO DO MÊS */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <h3 className="font-serif font-bold text-lg text-slate-900 border-b pb-2">
              Resumo do Mês & Mensagem Pastoral
            </h3>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Visão Geral / Panorama do Mês
              </label>
              <textarea
                rows={6}
                value={report.overview}
                onChange={(e) => updateField('overview', e.target.value)}
                placeholder="Escreva como foi o trabalho missionário neste mês..."
                className="w-full p-3.5 rounded-xl border border-slate-200 text-xs leading-relaxed focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Mensagem Pastoral / Palavra de Agradecimento (opcional)
              </label>
              <textarea
                rows={3}
                value={report.pastoralMessage || ''}
                onChange={(e) => updateField('pastoralMessage', e.target.value)}
                placeholder="Uma palavra bíblica ou pensamento para os intercessores..."
                className="w-full p-3.5 rounded-xl border border-slate-200 text-xs italic focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Quick Stats inputs */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <div className="flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-slate-200">
                <div>
                  <h4 className="font-bold text-xs uppercase text-slate-800">Estatísticas do Mês no PDF</h4>
                  <p className="text-[11px] text-slate-500">
                    Ative ou desative para decidir se as caixas de números e estatísticas vão aparecer no PDF gerado.
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer shrink-0 ml-3">
                  <input
                    type="checkbox"
                    checked={report.showStats === true}
                    onChange={(e) => updateField('showStats', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              {report.showStats === true ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-1">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Decisões / Conversões</label>
                    <input
                      type="number"
                      value={report.stats?.soulsSaved || 0}
                      onChange={(e) => updateStats('soulsSaved', parseInt(e.target.value) || 0)}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Pessoas Evangelizadas</label>
                    <input
                      type="number"
                      value={report.stats?.peopleEvangelized || 0}
                      onChange={(e) => updateStats('peopleEvangelized', parseInt(e.target.value) || 0)}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Grupos / PG Iniciados</label>
                    <input
                      type="number"
                      value={report.stats?.groupsStarted || 0}
                      onChange={(e) => updateStats('groupsStarted', parseInt(e.target.value) || 0)}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Crianças Alcançadas</label>
                    <input
                      type="number"
                      value={report.stats?.childrenReached || 0}
                      onChange={(e) => updateStats('childrenReached', parseInt(e.target.value) || 0)}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-mono font-bold"
                    />
                  </div>
                </div>
              ) : (
                <div className="p-3 bg-amber-50/60 border border-amber-200/60 rounded-xl text-center text-xs text-amber-800">
                  <span className="font-semibold">Bloco de Estatísticas desativado:</span> As caixas de texto e métricas numéricas foram removidas do PDF. Se desejar exibi-las, ative o botão acima.
                </div>
              )}
            </div>
          </div>
        )}

        {/* STEP 3: TESTEMUNHOS */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <h3 className="font-serif font-bold text-lg text-slate-900 border-b pb-2">
              Testemunhos & Histórias de Transformação
            </h3>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Testemunho em Destaque
              </label>
              <textarea
                rows={6}
                value={report.testimoniesText}
                onChange={(e) => updateField('testimoniesText', e.target.value)}
                placeholder="Conte a história de alguém cujas vidas foram transformadas..."
                className="w-full p-3.5 rounded-xl border border-slate-200 text-xs leading-relaxed focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        )}

        {/* STEP 4: EVANGELISMO */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <h3 className="font-serif font-bold text-lg text-slate-900 border-b pb-2">
              Ações de Evangelismo
            </h3>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Relato das Cruzadas, Viagens & Impactos Evangelísticos
              </label>
              <textarea
                rows={6}
                value={report.evangelismText}
                onChange={(e) => updateField('evangelismText', e.target.value)}
                placeholder="Descreva as expedições evangelísticas, povoados alcançados..."
                className="w-full p-3.5 rounded-xl border border-slate-200 text-xs leading-relaxed focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        )}

        {/* STEP 5: DISCIPULADO */}
        {currentStep === 5 && (
          <div className="space-y-6">
            <h3 className="font-serif font-bold text-lg text-slate-900 border-b pb-2">
              Discipulado & Crescimento
            </h3>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Acompanhamento dos Novos Convertidos & Grupos Pequenos
              </label>
              <textarea
                rows={6}
                value={report.discipleshipText}
                onChange={(e) => updateField('discipleshipText', e.target.value)}
                placeholder="Detalhe o discipulado, estudos bíblicos e batismos..."
                className="w-full p-3.5 rounded-xl border border-slate-200 text-xs leading-relaxed focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        )}

        {/* STEP 6: CRIANÇAS */}
        {currentStep === 6 && (
          <div className="space-y-6">
            <h3 className="font-serif font-bold text-lg text-slate-900 border-b pb-2">
              Ministério Infantil & Projetos Sociais
            </h3>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Atividades com Crianças, EBF, Lanches & Ação Social
              </label>
              <textarea
                rows={6}
                value={report.childrenMinistryText}
                onChange={(e) => updateField('childrenMinistryText', e.target.value)}
                placeholder="Descreva os encontros infantis, distribuição de material escolar ou cestas..."
                className="w-full p-3.5 rounded-xl border border-slate-200 text-xs leading-relaxed focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        )}

        {/* STEP 7: GALERIA DE FOTOS */}
        {currentStep === 7 && (
          <div className="space-y-6">
            <h3 className="font-serif font-bold text-lg text-slate-900 border-b pb-2">
              Galeria de Fotos do Campo
            </h3>
            <PhotoGalleryManager
              photos={report.photos || []}
              onChange={(updatedPhotos) => updateField('photos', updatedPhotos)}
              userId={report.userId}
              reportId={report.id}
            />
          </div>
        )}

        {/* STEP 8: ORAÇÃO & GRATIDÃO */}
        {currentStep === 8 && (
          <div className="space-y-6">
            <h3 className="font-serif font-bold text-lg text-slate-900 border-b pb-2">
              Pedidos de Oração, Gratidão & Próximos Desafios
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label className="block text-xs font-bold text-amber-900 mb-1">
                  Pedidos de Oração (1 por linha)
                </label>
                <textarea
                  rows={6}
                  value={report.prayerRequests}
                  onChange={(e) => updateField('prayerRequests', e.target.value)}
                  placeholder="1. Pela saúde da equipe..."
                  className="w-full p-3 rounded-xl border border-amber-200 bg-amber-50/30 text-xs leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-emerald-900 mb-1">
                  Motivos de Gratidão (1 por linha)
                </label>
                <textarea
                  rows={6}
                  value={report.gratitudeList}
                  onChange={(e) => updateField('gratitudeList', e.target.value)}
                  placeholder="1. Pelas vidas salvas..."
                  className="w-full p-3 rounded-xl border border-emerald-200 bg-emerald-50/30 text-xs leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-blue-900 mb-1">
                  Próximos Desafios
                </label>
                <textarea
                  rows={6}
                  value={report.nextChallenges}
                  onChange={(e) => updateField('nextChallenges', e.target.value)}
                  placeholder="Inaugurar novo ponto de pregação..."
                  className="w-full p-3 rounded-xl border border-blue-200 bg-blue-50/30 text-xs leading-relaxed"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 9: SELEÇÃO DO TEMPLATE */}
        {currentStep === 9 && (
          <div className="space-y-8">
            <TemplateSelector
              selectedTemplateId={report.templateId}
              onSelect={(tplId) => updateField('templateId', tplId)}
            />
          </div>
        )}

        {/* STEP 10: PLANO DE FUNDO */}
        {currentStep === 10 && (
          <div className="space-y-8">
            <BackgroundGallery
              config={report.backgroundConfig}
              onChange={(newBgConfig: BackgroundConfig) => updateField('backgroundConfig', newBgConfig)}
            />

            <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
              <div className="space-y-1 text-center sm:text-left">
                <h4 className="text-xl font-bold font-serif text-white">
                  Visualizar com o Novo Fundo
                </h4>
                <p className="text-xs text-slate-300">
                  Veja como o seu plano de fundo interage em tempo real com o layout e as fotos do relatório.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={onPreviewPdf}
                  className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 px-5 py-3 rounded-xl font-bold text-xs transition shadow-lg active:scale-95"
                >
                  <FileDown className="w-4 h-4" />
                  Abrir Previsualização do PDF
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 11: EXPORTAR & FINALIZAR */}
        {currentStep === 11 && (
          <div className="space-y-8">
            <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
              <div className="space-y-1 text-center sm:text-left">
                <h4 className="text-xl font-bold font-serif text-white">
                  Seu Relatório está Pronto!
                </h4>
                <p className="text-xs text-slate-300">
                  Gere seu arquivo PDF em alta definição ou crie o kit completo para o Instagram e WhatsApp.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={onPreviewPdf}
                  className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 px-5 py-3 rounded-xl font-bold text-xs transition shadow-lg active:scale-95"
                >
                  <FileDown className="w-4 h-4" />
                  Visualizar / Baixar PDF
                </button>

                <button
                  onClick={onOpenSocialKit}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-3 rounded-xl font-bold text-xs transition shadow-lg active:scale-95"
                >
                  <Share2 className="w-4 h-4" />
                  Gerar Kit Redes
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step Navigation Controls */}
        <div className="pt-6 mt-8 border-t border-slate-100 flex items-center justify-between">
          <button
            onClick={() => setCurrentStep((s) => Math.max(1, s - 1))}
            disabled={currentStep === 1}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Anterior
          </button>

          <span className="text-xs text-slate-400 font-medium">
            Passo {currentStep} de {FORM_STEPS.length}
          </span>

          {currentStep < FORM_STEPS.length ? (
            <button
              onClick={() => setCurrentStep((s) => Math.min(FORM_STEPS.length, s + 1))}
              className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition"
            >
              Próximo
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={onPreviewPdf}
              className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 text-xs font-bold shadow-md transition"
            >
              Finalizar & Exportar
              <Sparkles className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
