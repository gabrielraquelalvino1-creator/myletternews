import React from 'react';
import { TEMPLATES_LIST } from '../lib/defaults';
import { TemplateId } from '../types';
import {
  Check,
  BookOpen,
  Layers,
  Newspaper,
  Sparkles,
  Image as ImageIcon,
  Grid,
  Maximize,
  Columns,
  LayoutGrid,
  Quote,
  Building,
} from 'lucide-react';

interface Props {
  selectedTemplateId: TemplateId;
  onSelect: (id: TemplateId) => void;
}

export const TemplateSelector: React.FC<Props> = ({ selectedTemplateId, onSelect }) => {
  const getIcon = (id: TemplateId) => {
    switch (id) {
      case 'editorial-modern':
        return <BookOpen className="w-5 h-5 text-blue-600" />;
      case 'revista-atualidades':
        return <Newspaper className="w-5 h-5 text-amber-600" />;
      case 'revista-internacional':
        return <Layers className="w-5 h-5 text-emerald-600" />;
      case 'storytelling':
        return <Sparkles className="w-5 h-5 text-purple-600" />;
      case 'relatorio-fotografico':
        return <ImageIcon className="w-5 h-5 text-rose-600" />;
      case 'mosaico-assimetrico':
        return <Grid className="w-5 h-5 text-indigo-600" />;
      case 'destaque-pagina-inteira':
        return <Maximize className="w-5 h-5 text-cyan-600" />;
      case 'colunas-alternadas':
        return <Columns className="w-5 h-5 text-orange-600" />;
      case 'foto-principal-apoio':
        return <LayoutGrid className="w-5 h-5 text-teal-600" />;
      case 'grade-dinamica':
        return <Grid className="w-5 h-5 text-violet-600" />;
      case 'citacoes-destaque':
        return <Quote className="w-5 h-5 text-amber-700" />;
      case 'revista-institucional':
        return <Building className="w-5 h-5 text-slate-700" />;
      default:
        return <BookOpen className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-bold text-slate-900 font-serif">
          Escolha o Estilo Editorial do Relatório
        </h3>
        <p className="text-xs text-slate-500">
          O sistema reorganizará automaticamente fotos, textos e blocos visuais conforme a sua escolha.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {TEMPLATES_LIST.map((tpl) => {
          const isSelected = selectedTemplateId === tpl.id;
          return (
            <div
              key={tpl.id}
              onClick={() => onSelect(tpl.id)}
              className={`relative cursor-pointer rounded-xl p-4 border-2 transition-all flex flex-col justify-between ${
                isSelected
                  ? 'border-blue-600 bg-blue-50/50 shadow-md ring-2 ring-blue-500/20'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
              }`}
            >
              {isSelected && (
                <div className="absolute top-3 right-3 bg-blue-600 text-white rounded-full p-1 shadow">
                  <Check className="w-3.5 h-3.5" />
                </div>
              )}

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-2 rounded-lg bg-slate-100">{getIcon(tpl.id)}</div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                    {tpl.tag}
                  </span>
                </div>

                <h4 className="font-bold text-sm text-slate-900 font-serif mb-1">
                  {tpl.name}
                </h4>

                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  {tpl.description}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span>Formato A4 PDF</span>
                <span className={`font-semibold ${isSelected ? 'text-blue-600' : 'text-slate-400'}`}>
                  {isSelected ? 'Selecionado' : 'Clique para usar'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
