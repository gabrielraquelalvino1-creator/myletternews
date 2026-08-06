import React from 'react';
import { ReportData, PhotoItem } from '../../types';
import { DocumentBackgroundRenderer } from '../DocumentBackgroundRenderer';
import { getReportForDisplay } from '../../lib/translationHelper';
import { TemplateEditorialModern } from './TemplateEditorialModern';
import { TemplateRevistaAtualidades } from './TemplateRevistaAtualidades';
import { TemplateRevistaInternacional } from './TemplateRevistaInternacional';
import { TemplateStorytelling } from './TemplateStorytelling';
import { TemplateRelatorioFotografico } from './TemplateRelatorioFotografico';
import { TemplateMosaicoAssimetrico } from './TemplateMosaicoAssimetrico';
import { TemplateDestaquePaginaInteira } from './TemplateDestaquePaginaInteira';
import { TemplateColunasAlternadas } from './TemplateColunasAlternadas';
import { TemplateFotoPrincipalApoio } from './TemplateFotoPrincipalApoio';
import { TemplateGradeDinamica } from './TemplateGradeDinamica';
import { TemplateCitacoesDestaque } from './TemplateCitacoesDestaque';
import { TemplateRevistaInstitucional } from './TemplateRevistaInstitucional';

interface Props {
  data: ReportData;
  isEditingLayout?: boolean;
  onUpdatePhoto?: (updatedPhoto: PhotoItem) => void;
}

export const PdfContainer: React.FC<Props> = ({
  data,
  isEditingLayout = false,
  onUpdatePhoto,
}) => {
  const displayData = getReportForDisplay(data);

  const renderTemplateContent = () => {
    switch (displayData.templateId) {
      case 'revista-atualidades':
        return <TemplateRevistaAtualidades data={displayData} isEditingLayout={isEditingLayout} onUpdatePhoto={onUpdatePhoto} />;
      case 'revista-internacional':
        return <TemplateRevistaInternacional data={displayData} isEditingLayout={isEditingLayout} onUpdatePhoto={onUpdatePhoto} />;
      case 'storytelling':
        return <TemplateStorytelling data={displayData} isEditingLayout={isEditingLayout} onUpdatePhoto={onUpdatePhoto} />;
      case 'relatorio-fotografico':
        return <TemplateRelatorioFotografico data={displayData} isEditingLayout={isEditingLayout} onUpdatePhoto={onUpdatePhoto} />;
      case 'mosaico-assimetrico':
        return <TemplateMosaicoAssimetrico data={displayData} isEditingLayout={isEditingLayout} onUpdatePhoto={onUpdatePhoto} />;
      case 'destaque-pagina-inteira':
        return <TemplateDestaquePaginaInteira data={displayData} isEditingLayout={isEditingLayout} onUpdatePhoto={onUpdatePhoto} />;
      case 'colunas-alternadas':
        return <TemplateColunasAlternadas data={displayData} isEditingLayout={isEditingLayout} onUpdatePhoto={onUpdatePhoto} />;
      case 'foto-principal-apoio':
        return <TemplateFotoPrincipalApoio data={displayData} isEditingLayout={isEditingLayout} onUpdatePhoto={onUpdatePhoto} />;
      case 'grade-dinamica':
        return <TemplateGradeDinamica data={displayData} isEditingLayout={isEditingLayout} onUpdatePhoto={onUpdatePhoto} />;
      case 'citacoes-destaque':
        return <TemplateCitacoesDestaque data={displayData} isEditingLayout={isEditingLayout} onUpdatePhoto={onUpdatePhoto} />;
      case 'revista-institucional':
        return <TemplateRevistaInstitucional data={displayData} isEditingLayout={isEditingLayout} onUpdatePhoto={onUpdatePhoto} />;
      case 'editorial-modern':
      default:
        return <TemplateEditorialModern data={displayData} isEditingLayout={isEditingLayout} onUpdatePhoto={onUpdatePhoto} />;
    }
  };

  return (
    <div className="relative w-[800px] h-[1131px] shadow-2xl rounded-sm">
      <DocumentBackgroundRenderer config={displayData.backgroundConfig}>
        {renderTemplateContent()}
      </DocumentBackgroundRenderer>
    </div>
  );
};
