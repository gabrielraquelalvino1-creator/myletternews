import { ReportData, UserProfile, TemplateId } from '../types';
import { DEFAULT_BACKGROUND_CONFIG } from './backgroundLibrary';

export const TEMPLATES_LIST: { id: TemplateId; name: string; description: string; tag: string }[] = [
  {
    id: 'editorial-modern',
    name: 'Template 01 — Reportagem Moderna',
    description: 'Estilo revista jornalística contemporânea com grandes imagens, capitulares elegantes e blocos editoriais.',
    tag: 'Revista Contemporânea',
  },
  {
    id: 'revista-atualidades',
    name: 'Template 02 — Revista Fotográfica',
    description: 'Inspirado em revistas de notícias. Imagens dinamizadas, destaques em cartões e boxes de estatísticas.',
    tag: 'Informativo & Destaques',
  },
  {
    id: 'revista-internacional',
    name: 'Template 03 — Editorial Minimalista',
    description: 'Aparência refinada (estilo Time/Economist), linhas divisorias elegantes, tipografia clássica e alto impacto.',
    tag: 'Editorial Premium',
  },
  {
    id: 'storytelling',
    name: 'Template 04 — Álbum Documental',
    description: 'Narrativa visual em formato de crônica missionária, destacando cada etapa da missão e fotos no tempo.',
    tag: 'Narrativa Sequencial',
  },
  {
    id: 'relatorio-fotografico',
    name: 'Template 05 — Linha do Tempo',
    description: 'Organização cronológica das ações no campo missionário com marcos temporais e mosaicos.',
    tag: 'Linha do Tempo',
  },
  {
    id: 'mosaico-assimetrico',
    name: 'Template 06 — Mosaico Assimétrico',
    description: 'Diagramação dinâmica com fotos em tamanhos variados, cortes modernos e mosaico integrado.',
    tag: 'Mosaico Visual',
  },
  {
    id: 'destaque-pagina-inteira',
    name: 'Template 07 — Destaque em Página Inteira',
    description: 'Impacto total com fotografia de abertura de página cheia (full bleed) e minigalerias de apoio.',
    tag: 'Full Bleed / Capa Impacto',
  },
  {
    id: 'colunas-alternadas',
    name: 'Template 08 — Colunas Alternadas',
    description: 'Layout em zigue-zague com fotos e blocos de texto alternando lados para leitura fluida e ritmada.',
    tag: 'Ritmo Alternado',
  },
  {
    id: 'foto-principal-apoio',
    name: 'Template 09 — Foto Principal + Apoio',
    description: 'Uma imagem focal de grande destaque com grade de fotografias secundárias ao lado.',
    tag: 'Hero & Galeria Grid',
  },
  {
    id: 'grade-dinamica',
    name: 'Template 10 — Grade Dinâmica',
    description: 'Estrutura geométrica equilibrada dividida em células flexíveis para imagens e dados do campo.',
    tag: 'Grade Equilibrada',
  },
  {
    id: 'citacoes-destaque',
    name: 'Template 11 — Citações em Destaque',
    description: 'Foco em testemunhos e frases marcantes em caixas tipográficas destacadas com fotografias emolduradas.',
    tag: 'Testemunhos & Aspas',
  },
  {
    id: 'revista-institucional',
    name: 'Template 12 — Revista Institucional',
    description: 'Design corporativo e formal com cabeçalhos estruturados, infográficos e apresentação de prestação de contas.',
    tag: 'Institucional / Anual',
  },
];

export function createEmptyReport(userId: string, profile?: UserProfile | null): ReportData {
  const now = new Date();
  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];
  const currentMonth = monthNames[now.getMonth()];
  const currentYear = now.getFullYear().toString();

  return {
    id: `rep_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
    userId,
    title: `Informativo Missionário — ${currentMonth} ${currentYear}`,
    subtitle: 'Transformando Vidas Através do Amor de Cristo no Campo Missionário',
    missionaryName: profile?.defaultMissionaryName || 'Pr. João & Família Missionária',
    location: profile?.defaultLocation || 'Sertão do Nordeste / Comunidades Ribeirinhas',
    month: currentMonth,
    year: currentYear,
    templateId: 'editorial-modern',
    overview: 'Neste mês de trabalho no campo missionário, vimos a poderosa mão de Deus agindo em cada comunidade visitada. Foram dias de intensas orações, visitações de casa em casa e fortalecimento dos laços espirituais com as famílias locais.',
    pastoralMessage: '“Ide por todo o mundo e pregai o evangelho a toda criatura.” — Marcos 16:15. Nossa missão permanece firme em levar esperança onde há dor e luz onde há escuridão.',
    evangelismText: 'Realizamos 4 cruzadas evangelísticas ao ar livre e impactamos mais de 350 pessoas. Distribuímos Bíblias e folhetos explicativos em vilarejos afastados, onde 28 pessoas entregaram publicamente suas vidas a Jesus.',
    discipleshipText: 'Mantemos 6 grupos pequenos de discipulado ativo semanalmente. As novas famílias integradas estão crescendo na palavra, aprendendo sobre oração diária e comunhão cristã.',
    childrenMinistryText: 'O projeto infantil "Sementes de Esperança" reuniu mais de 90 crianças no último sábado para teatro bíblico, recreação, distribuição de lanches e ensino das escrituras sagradas.',
    testimoniesText: 'Dona Maria, de 64 anos, sofria há anos com isolamento e enfermidades. Após semanas de oração e visitas da nossa equipe missionária, ela aceitou Jesus, testemunha a cura de sua dor crônica e agora recebe discipulado em sua casa.',
    prayerRequests: '1. Pela saúde física e proteção da nossa família no campo.\n2. Por recursos financeiros para a compra do veículo missionário.\n3. Pela conversão das famílias do povoado vizinho.',
    gratitudeList: '1. Pelos 28 novos convertidos este mês.\n2. Pela parceria dos intercessores e mantenedores fieis.\n3. Pela provisão do lanche comunitário das crianças.',
    nextChallenges: 'Iniciar o trabalho de perfuração do poço artesiano na comunidade seca e inaugurar o novo ponto de pregação no mês que vem.',
    pixKey: profile?.defaultPixKey || 'pix.missionario@missao.org.br',
    pixName: profile?.defaultPixName || 'Missão Ide & Pregai (Pr. João Silva)',
    contactEmail: profile?.defaultContactEmail || 'contato@missaoinformational.org',
    contactPhone: profile?.defaultContactPhone || '(11) 98765-4321',
    socialInstagram: profile?.defaultSocialInstagram || '@missao_campo_sertao',
    socialFacebook: '@missaocampofiel',
    primaryColor: profile?.defaultPrimaryColor || '#1e3a8a', // Deep Royal Navy
    secondaryColor: profile?.defaultSecondaryColor || '#d97706', // Warm Amber Gold
    accentColor: '#059669', // Emerald Green accent
    fontStyle: profile?.defaultFontStyle || 'modern',
    logoUrl: profile?.logoUrl || '',
    coverPhotoUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1200&auto=format&fit=crop',
    photos: [
      {
        id: 'p1',
        url: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1200&auto=format&fit=crop',
        caption: 'Ação social e atendimento às crianças na comunidade ribeirinha.',
        orientation: 'landscape',
        tag: 'Crianças',
        order: 1,
      },
      {
        id: 'p2',
        url: 'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=800&auto=format&fit=crop',
        caption: 'Momento de leitura bíblica e discipulado com os jovens.',
        orientation: 'portrait',
        tag: 'Discipulado',
        order: 2,
      },
      {
        id: 'p3',
        url: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=800&auto=format&fit=crop',
        caption: 'Reunião de oração e louvor ao ar livre ao entardecer.',
        orientation: 'landscape',
        tag: 'Evangelismo',
        order: 3,
      },
      {
        id: 'p4',
        url: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?q=80&w=800&auto=format&fit=crop',
        caption: 'Entrega de Bíblias e cestas de mantimentos para famílias.',
        orientation: 'landscape',
        tag: 'Ação Social',
        order: 4,
      },
    ],
    stats: {
      soulsSaved: 28,
      peopleEvangelized: 350,
      groupsStarted: 6,
      childrenReached: 90,
      biblesDistributed: 45,
      foodBasketsDistributed: 30,
    },
    showStats: false,
    backgroundConfig: DEFAULT_BACKGROUND_CONFIG,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isDraft: true,
  };
}

export function shouldShowStats(data: ReportData): boolean {
  if (data.showStats === false) return false;
  if (data.showStats === true) return true;
  const s = data.stats || {};
  return (
    (s.soulsSaved || 0) > 0 ||
    (s.peopleEvangelized || 0) > 0 ||
    (s.groupsStarted || 0) > 0 ||
    (s.childrenReached || 0) > 0 ||
    (s.biblesDistributed || 0) > 0 ||
    (s.foodBasketsDistributed || 0) > 0
  );
}
