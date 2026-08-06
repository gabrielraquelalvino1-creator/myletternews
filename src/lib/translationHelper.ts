import { ReportData } from '../types';

export interface SupportedLanguage {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  bibleVersion: string;
}

export const SUPPORTED_LANGUAGES: SupportedLanguage[] = [
  {
    code: 'pt',
    name: 'Português',
    nativeName: 'Português',
    flag: '🇵🇹',
    bibleVersion: 'NVI / Almeida Revista e Atualizada (ARA)',
  },
  {
    code: 'en',
    name: 'Inglês',
    nativeName: 'English',
    flag: '🇬🇧',
    bibleVersion: 'King James Version (KJV) / NIV',
  },
  {
    code: 'es',
    name: 'Espanhol',
    nativeName: 'Español',
    flag: '🇪🇸',
    bibleVersion: 'Biblia Reina-Valera (RVR1960)',
  },
  {
    code: 'fr',
    name: 'Francês',
    nativeName: 'Français',
    flag: '🇫🇷',
    bibleVersion: 'Bible Louis Segond (LSG)',
  },
  {
    code: 'de',
    name: 'Alemão',
    nativeName: 'Deutsch',
    flag: '🇩🇪',
    bibleVersion: 'Lutherbibel (LUT)',
  },
  {
    code: 'it',
    name: 'Italiano',
    nativeName: 'Italiano',
    flag: '🇮🇹',
    bibleVersion: 'Nuova Riveduta (NR1990)',
  },
];

export const UI_LABELS_I18N: Record<string, Record<string, string>> = {
  pt: {
    'BOLETIM EDITORIAL MISSIONÁRIO': 'BOLETIM EDITORIAL MISSIONÁRIO',
    'REVISTA INFORMATIVA MISSIONÁRIA': 'REVISTA INFORMATIVA MISSIONÁRIA',
    'INTERNATIONAL MISSIONARY CHRONICLE': 'CRÔNICA MISSIONÁRIA INTERNACIONAL',
    'RELATÓRIO EDITORIAL NARRATIVO': 'RELATÓRIO EDITORIAL NARRATIVO',
    'RELATÓRIO FOTOGRÁFICO DE CAMPO': 'RELATÓRIO FOTOGRÁFICO DE CAMPO',
    'BOLETIM INFORMATIVO VISUAL': 'BOLETIM INFORMATIVO VISUAL',
    'EDIÇÃO ESPECIAL DE CAMPO': 'EDIÇÃO ESPECIAL DE CAMPO',
    'BOLETIM EM COLUNAS': 'BOLETIM EM COLUNAS',
    'BOLETIM DE IMPACTO VISUAL': 'BOLETIM DE IMPACTO VISUAL',
    'INFORMATIVO EM GRADE DINÂMICA': 'INFORMATIVO EM GRADE DINÂMICA',
    'INFORMATIVO DE CITAÇÕES E REFLEXÕES': 'INFORMATIVO DE CITAÇÕES E REFLEXÕES',
    'RELATÓRIO INSTITUCIONAL MISSIONÁRIO': 'RELATÓRIO INSTITUCIONAL MISSIONÁRIO',
    'INFORMATIVO MISSIONÁRIO': 'INFORMATIVO MISSIONÁRIO',
    'BOLETIM MISSIONÁRIO': 'BOLETIM MISSIONÁRIO',
    'RELATÓRIO DE CAMPO': 'RELATÓRIO DE CAMPO',
    'GALERIA EDITORIAL MISSIONÁRIA': 'GALERIA EDITORIAL MISSIONÁRIA',

    'Resumo do Campo': 'Resumo do Campo',
    'Ação Missionária em Foco': 'Ação Missionária em Foco',
    'Panorama Geral': 'Panorama Geral',
    'Visão Geral das Atividades': 'Visão Geral das Atividades',
    'Resumo das Atividades': 'Resumo das Atividades',
    'Relato das Atividades': 'Relato das Atividades',
    'Informativo do Mês': 'Informativo do Mês',
    'Ações do Mês': 'Ações do Mês',
    'Resumo das Ações': 'Resumo das Ações',
    'Ações em Destaque': 'Ações em Destaque',
    'Relatório de Atividades': 'Relatório de Atividades',

    'Mensagem Pastoral': 'Mensagem Pastoral',
    'Palavra Pastoral': 'Palavra Pastoral',
    'Mensagem do Missionário': 'Mensagem do Missionário',

    'Evangelismo': 'Evangelismo',
    'Evangelismo & Discipulado': 'Evangelismo & Discipulado',
    'Evangelismo de Campo': 'Evangelismo de Campo',
    'Evangelismo e Missões': 'Evangelismo e Missões',
    'Evangelismo e Plantação': 'Evangelismo e Plantação',
    'Atuação em Evangelismo': 'Atuação em Evangelismo',
    'Trabalho Evangelístico': 'Trabalho Evangelístico',

    'Discipulado': 'Discipulado',
    'Crescimento & Discipulado': 'Crescimento & Discipulado',
    'Discipulado e Treinamento': 'Discipulado e Treinamento',
    'Grupos e Discipulado': 'Grupos e Discipulado',

    'Ministério Infantil': 'Ministério Infantil',
    'Trabalho com Crianças': 'Trabalho com Crianças',
    'Ação Infantil': 'Ação Infantil',

    'Testemunho em Destaque': 'Testemunho em Destaque',
    'Testemunho': 'Testemunho',
    'Frutos e Testemunhos': 'Frutos e Testemunhos',
    'Relato de Vida': 'Relato de Vida',
    'Relato de Impacto': 'Relato de Impacto',

    'Pedidos de Oração': 'Pedidos de Oração',
    'Motivos de Oração': 'Motivos de Oração',
    'Intercessão & Gratidão': 'Intercessão & Gratidão',
    'Oração & Gratidão': 'Oração & Gratidão',
    'Pedido de Oração Urgente': 'Pedido de Oração Urgente',
    'Intercessão & Parceiros na Missão': 'Intercessão & Parceiros na Missão',

    'Motivos de Gratidão': 'Motivos de Gratidão',
    'Gratidão': 'Gratidão',
    'Agradecimentos': 'Agradecimentos',

    'Próximos Desafios': 'Próximos Desafios',
    'Próximos Passos': 'Próximos Passos',
    'Desafios no Campo': 'Desafios no Campo',
    'Necessidades do Campo': 'Necessidades do Campo',
    'Resultados e Metas': 'Resultados e Metas',

    'Frentes de Atuação': 'Frentes de Atuação',
    'Indicadores & Apoio': 'Indicadores & Apoio',

    'Estatísticas do Mês': 'Estatísticas do Mês',
    'Estatísticas de Impacto': 'Estatísticas de Impacto',
    'Impacto Direto': 'Impacto Direto',
    'Decisões': 'Decisões',
    'Decisões por Cristo': 'Decisões por Cristo',
    'Conversões': 'Conversões',
    'Evangelizados': 'Evangelizados',
    'Pessoas Alcançadas': 'Pessoas Alcançadas',
    'Alcançados': 'Alcançados',
    'Discipulados': 'Discipulados',
    'Crianças': 'Crianças',
    'Crianças Atendidas': 'Crianças Atendidas',
    'Bíblias': 'Bíblias',
    'Bíblias Entregues': 'Bíblias Entregues',
    'Cestas': 'Cestas',
    'Cesta Básica': 'Cesta Básica',
    'Grupos': 'Grupos',

    'APOIE VIA PIX': 'APOIE VIA PIX',
    'CONTRIBUIÇÃO MISSIONÁRIA (PIX)': 'CONTRIBUIÇÃO MISSIONÁRIA (PIX)',
    'CHAVE PIX': 'CHAVE PIX',
    'PIX MISSIONÁRIO': 'PIX MISSIONÁRIO',
    'APOIO VIA PIX': 'APOIO VIA PIX',
    'APOIO FINANCEIRO (PIX)': 'APOIO FINANCEIRO (PIX)',
    'APOIE ESTE TRABALHO VIA PIX': 'APOIE ESTE TRABALHO VIA PIX',
    'Seja um Parceiro Missionário': 'Seja um Parceiro Missionário',
    'Apoio e Doações': 'Apoio e Doações',
    'Apoie com Oração e Recurso': 'Apoie com Oração e Recurso',
    'Como Contribuir': 'Como Contribuir',
    'Contribua com a Missão': 'Contribua com a Missão',
    'Campo Missionário': 'Campo Missionário',

    'Capa Principal': 'Capa Principal',
    'Galeria de Fotos do Mês': 'Galeria de Fotos do Mês',
    'Registros do Campo': 'Registros do Campo',
    'EDIÇÃO MENSAL': 'EDIÇÃO MENSAL',
    'PÁGINA 1 — CAPA': 'PÁGINA 1 — CAPA',
    'PÁGINA 2 — CAPÍTULO I': 'PÁGINA 2 — CAPÍTULO I',
    'PÁGINA 3 — CAPÍTULO FINAL': 'PÁGINA 3 — CAPÍTULO FINAL',
    'Como Foi o Nosso Mês': 'Como Foi o Nosso Mês',
  },
  en: {
    'BOLETIM EDITORIAL MISSIONÁRIO': 'MISSIONARY EDITORIAL BULLETIN',
    'REVISTA INFORMATIVA MISSIONÁRIA': 'MISSIONARY NEWS MAGAZINE',
    'INTERNATIONAL MISSIONARY CHRONICLE': 'INTERNATIONAL MISSIONARY CHRONICLE',
    'RELATÓRIO EDITORIAL NARRATIVO': 'NARRATIVE EDITORIAL REPORT',
    'RELATÓRIO FOTOGRÁFICO DE CAMPO': 'FIELD PHOTOGRAPHIC REPORT',
    'BOLETIM INFORMATIVO VISUAL': 'VISUAL NEWSLETTER',
    'EDIÇÃO ESPECIAL DE CAMPO': 'SPECIAL FIELD EDITION',
    'BOLETIM EM COLUNAS': 'COLUMN BULLETIN',
    'BOLETIM DE IMPACTO VISUAL': 'VISUAL IMPACT BULLETIN',
    'INFORMATIVO EM GRADE DINÂMICA': 'DYNAMIC GRID NEWSLETTER',
    'INFORMATIVO DE CITAÇÕES E REFLEXÕES': 'QUOTES & REFLECTIONS NEWSLETTER',
    'RELATÓRIO INSTITUCIONAL MISSIONÁRIO': 'MISSIONARY INSTITUTIONAL REPORT',
    'INFORMATIVO MISSIONÁRIO': 'MISSIONARY NEWSLETTER',
    'BOLETIM MISSIONÁRIO': 'MISSIONARY BULLETIN',
    'RELATÓRIO DE CAMPO': 'FIELD REPORT',
    'GALERIA EDITORIAL MISSIONÁRIA': 'MISSIONARY EDITORIAL GALLERY',

    'Resumo do Campo': 'Field Overview',
    'Ação Missionária em Foco': 'Missionary Action in Focus',
    'Panorama Geral': 'General Overview',
    'Visão Geral das Atividades': 'Activities Overview',
    'Resumo das Atividades': 'Summary of Activities',
    'Relato das Atividades': 'Report of Activities',
    'Informativo do Mês': 'Monthly Newsletter',
    'Ações do Mês': 'Actions of the Month',
    'Resumo das Ações': 'Actions Summary',
    'Ações em Destaque': 'Featured Actions',
    'Relatório de Atividades': 'Activity Report',

    'Mensagem Pastoral': 'Pastoral Message',
    'Palavra Pastoral': 'Pastoral Word',
    'Mensagem do Missionário': 'Missionary Message',

    'Evangelismo': 'Evangelism',
    'Evangelismo & Discipulado': 'Evangelism & Discipleship',
    'Evangelismo de Campo': 'Field Evangelism',
    'Evangelismo e Missões': 'Evangelism & Missions',
    'Evangelismo e Plantação': 'Evangelism & Church Planting',
    'Atuação em Evangelismo': 'Evangelism Work',
    'Trabalho Evangelístico': 'Evangelistic Work',

    'Discipulado': 'Discipleship',
    'Crescimento & Discipulado': 'Growth & Discipleship',
    'Discipulado e Treinamento': 'Discipleship & Training',
    'Grupos e Discipulado': 'Groups & Discipleship',

    'Ministério Infantil': "Children's Ministry",
    'Trabalho com Crianças': "Work with Children",
    'Ação Infantil': "Children's Action",

    'Testemunho em Destaque': 'Featured Testimony',
    'Testemunho': 'Testimony',
    'Frutos e Testemunhos': 'Fruits & Testimonies',
    'Relato de Vida': 'Life Story',
    'Relato de Impacto': 'Impact Story',

    'Pedidos de Oração': 'Prayer Requests',
    'Motivos de Oração': 'Prayer Topics',
    'Intercessão & Gratidão': 'Intercession & Gratitude',
    'Oração & Gratidão': 'Prayer & Gratitude',
    'Pedido de Oração Urgente': 'Urgent Prayer Request',
    'Intercessão & Parceiros na Missão': 'Intercession & Partners in Mission',

    'Motivos de Gratidão': 'Reasons for Gratitude',
    'Gratidão': 'Gratitude',
    'Agradecimentos': 'Thanksgiving',

    'Próximos Desafios': 'Next Challenges',
    'Próximos Passos': 'Next Steps',
    'Desafios no Campo': 'Field Challenges',
    'Necessidades do Campo': 'Field Needs',
    'Resultados e Metas': 'Results & Goals',

    'Frentes de Atuação': 'Fronts of Action',
    'Indicadores & Apoio': 'Indicators & Support',

    'Estatísticas do Mês': 'Monthly Statistics',
    'Estatísticas de Impacto': 'Impact Statistics',
    'Impacto Direto': 'Direct Impact',
    'Decisões': 'Decisions',
    'Decisões por Cristo': 'Decisions for Christ',
    'Conversões': 'Conversions',
    'Evangelizados': 'Evangelized',
    'Pessoas Alcançadas': 'People Reached',
    'Alcançados': 'Reached',
    'Discipulados': 'Discipled',
    'Crianças': 'Children',
    'Crianças Atendidas': 'Children Reached',
    'Bíblias': 'Bibles',
    'Bíblias Entregues': 'Bibles Distributed',
    'Cestas': 'Food Baskets',
    'Cesta Básica': 'Food Baskets',
    'Grupos': 'Groups',

    'APOIE VIA PIX': 'SUPPORT VIA PIX',
    'CONTRIBUIÇÃO MISSIONÁRIA (PIX)': 'MISSIONARY DONATION (PIX)',
    'CHAVE PIX': 'PIX KEY',
    'PIX MISSIONÁRIO': 'MISSIONARY PIX',
    'APOIO VIA PIX': 'SUPPORT VIA PIX',
    'APOIO FINANCEIRO (PIX)': 'FINANCIAL SUPPORT (PIX)',
    'APOIE ESTE TRABALHO VIA PIX': 'SUPPORT THIS WORK VIA PIX',
    'Seja um Parceiro Missionário': 'Become a Missionary Partner',
    'Apoio e Doações': 'Support & Donations',
    'Apoie com Oração e Recurso': 'Support with Prayer & Resources',
    'Como Contribuir': 'How to Contribute',
    'Contribua com a Missão': 'Contribute to the Mission',
    'Campo Missionário': 'Mission Field',

    'Capa Principal': 'Main Cover',
    'Galeria de Fotos do Mês': 'Photo Gallery of the Month',
    'Registros do Campo': 'Field Records',
    'EDIÇÃO MENSAL': 'MONTHLY EDITION',
    'PÁGINA 1 — CAPA': 'PAGE 1 — COVER',
    'PÁGINA 2 — CAPÍTULO I': 'PAGE 2 — CHAPTER I',
    'PÁGINA 3 — CAPÍTULO FINAL': 'PAGE 3 — FINAL CHAPTER',
    'Como Foi o Nosso Mês': 'How Our Month Went',
  },
  es: {
    'BOLETIM EDITORIAL MISSIONÁRIO': 'BOLETÍN EDITORIAL MISIONERO',
    'REVISTA INFORMATIVA MISSIONÁRIA': 'REVISTA INFORMATIVA MISIONERA',
    'INTERNATIONAL MISSIONARY CHRONICLE': 'CRÓNICA MISIONERA INTERNACIONAL',
    'RELATÓRIO EDITORIAL NARRATIVO': 'INFORME EDITORIAL NARRATIVO',
    'RELATÓRIO FOTOGRÁFICO DE CAMPO': 'INFORME FOTOGRÁFICO DE CAMPO',
    'BOLETIM INFORMATIVO VISUAL': 'BOLETÍN INFORMATIVO VISUAL',
    'EDIÇÃO ESPECIAL DE CAMPO': 'EDICIÓN ESPECIAL DE CAMPO',
    'BOLETIM EM COLUNAS': 'BOLETÍN EN COLUMNAS',
    'BOLETIM DE IMPACTO VISUAL': 'BOLETÍN DE IMPACTO VISUAL',
    'INFORMATIVO EM GRADE DINÂMICA': 'INFORMATIVO EN CUADRÍCULA DINÁMICA',
    'INFORMATIVO DE CITAÇÕES E REFLEXÕES': 'INFORMATIVO DE CITAS Y REFLEXIONES',
    'RELATÓRIO INSTITUCIONAL MISSIONÁRIO': 'INFORME INSTITUCIONAL MISIONERO',
    'INFORMATIVO MISSIONÁRIO': 'INFORMATIVO MISIONERO',
    'BOLETIM MISSIONÁRIO': 'BOLETÍN MISIONERO',
    'RELATÓRIO DE CAMPO': 'INFORME DE CAMPO',
    'GALERIA EDITORIAL MISSIONÁRIA': 'GALERÍA EDITORIAL MISIONERA',

    'Resumo do Campo': 'Resumen del Campo',
    'Ação Missionária em Foco': 'Acción Misionera en Foco',
    'Panorama Geral': 'Panorama General',
    'Visão Geral das Atividades': 'Visión General de Actividades',
    'Resumo das Atividades': 'Resumen de Actividades',
    'Relato das Atividades': 'Informe de Actividades',
    'Informativo do Mês': 'Informativo del Mes',
    'Ações do Mês': 'Acciones del Mes',
    'Resumo das Ações': 'Resumen de Acciones',
    'Ações em Destaque': 'Acciones Destacadas',
    'Relatório de Atividades': 'Informe de Actividades',

    'Mensagem Pastoral': 'Mensaje Pastoral',
    'Palavra Pastoral': 'Palabra Pastoral',
    'Mensagem do Missionário': 'Mensaje del Misionero',

    'Evangelismo': 'Evangelismo',
    'Evangelismo & Discipulado': 'Evangelismo y Discipulado',
    'Evangelismo de Campo': 'Evangelismo de Campo',
    'Evangelismo e Missões': 'Evangelismo y Misiones',
    'Evangelismo e Plantação': 'Evangelismo y Plantación',
    'Atuação em Evangelismo': 'Trabajo en Evangelismo',
    'Trabalho Evangelístico': 'Trabajo Evangelístico',

    'Discipulado': 'Discipulado',
    'Crescimento & Discipulado': 'Crecimiento y Discipulado',
    'Discipulado e Treinamento': 'Discipulado y Entrenamiento',
    'Grupos e Discipulado': 'Grupos y Discipulado',

    'Ministério Infantil': 'Ministerio Infantil',
    'Trabalho com Crianças': 'Trabajo con Niños',
    'Ação Infantil': 'Acción Infantil',

    'Testemunho em Destaque': 'Testimonio Destacado',
    'Testemunho': 'Testimonio',
    'Frutos e Testemunhos': 'Frutos y Testimonios',
    'Relato de Vida': 'Relato de Vida',
    'Relato de Impacto': 'Relato de Impacto',

    'Pedidos de Oração': 'Peticiones de Oración',
    'Motivos de Oração': 'Motivos de Oración',
    'Intercessão & Gratidão': 'Intercesión y Gratitud',
    'Oração & Gratidão': 'Oración y Gratitud',
    'Pedido de Oração Urgente': 'Petición de Oración Urgente',
    'Intercessão & Parceiros na Missão': 'Intercesión y Socios en la Misión',

    'Motivos de Gratidão': 'Motivos de Gratitud',
    'Gratidão': 'Gratitud',
    'Agradecimentos': 'Agradecimientos',

    'Próximos Desafios': 'Próximos Desafíos',
    'Próximos Passos': 'Próximos Pasos',
    'Desafios no Campo': 'Desafíos en el Campo',
    'Necessidades do Campo': 'Necesidades del Campo',
    'Resultados e Metas': 'Resultados y Metas',

    'Frentes de Atuação': 'Frentes de Acción',
    'Indicadores & Apoio': 'Indicadores y Apoyo',

    'Estatísticas do Mês': 'Estadísticas del Mes',
    'Estatísticas de Impacto': 'Estadísticas de Impacto',
    'Impacto Direto': 'Impacto Directo',
    'Decisões': 'Decisiones',
    'Decisões por Cristo': 'Decisiones por Cristo',
    'Conversões': 'Conversiones',
    'Evangelizados': 'Evangelizados',
    'Pessoas Alcançadas': 'Personas Alcanzadas',
    'Alcançados': 'Alcanzados',
    'Discipulados': 'Discipulados',
    'Crianças': 'Niños',
    'Crianças Atendidas': 'Niños Atendidos',
    'Bíblias': 'Biblias',
    'Bíblias Entregues': 'Biblias Entregadas',
    'Cestas': 'Canastas',
    'Cesta Básica': 'Canastas de Alimentos',
    'Grupos': 'Grupos',

    'APOIE VIA PIX': 'APOYE VÍA PIX',
    'CONTRIBUIÇÃO MISSIONÁRIA (PIX)': 'CONTRIBUCIÓN MISIONERA (PIX)',
    'CHAVE PIX': 'CLAVE PIX',
    'PIX MISSIONÁRIO': 'PIX MISIONERO',
    'APOIO VIA PIX': 'APOYO VÍA PIX',
    'APOIO FINANCEIRO (PIX)': 'APOYO FINANCIERO (PIX)',
    'APOIE ESTE TRABALHO VIA PIX': 'APOYE ESTE TRABAJO VÍA PIX',
    'Seja um Parceiro Missionário': 'Sea un Socio Misionero',
    'Apoio e Doações': 'Apoyo y Donaciones',
    'Apoie com Oração e Recurso': 'Apoye con Oración y Recursos',
    'Como Contribuir': 'Cómo Contribuir',
    'Contribua com a Missão': 'Contribuya con la Misión',
    'Campo Missionário': 'Campo Misionero',

    'Capa Principal': 'Portada Principal',
    'Galeria de Fotos do Mês': 'Galería de Fotos del Mes',
    'Registros do Campo': 'Registros del Campo',
    'EDIÇÃO MENSAL': 'EDICIÓN MENSUAL',
    'PÁGINA 1 — CAPA': 'PÁGINA 1 — PORTADA',
    'PÁGINA 2 — CAPÍTULO I': 'PÁGINA 2 — CAPÍTULO I',
    'PÁGINA 3 — CAPÍTULO FINAL': 'PÁGINA 3 — CAPÍTULO FINAL',
    'Como Foi o Nosso Mês': 'Cómo Fue Nuestro Mes',
  },
  fr: {
    'BOLETIM EDITORIAL MISSIONÁRIO': 'BULLETIN ÉDITORIAL MISSIONNAIRE',
    'REVISTA INFORMATIVA MISSIONÁRIA': 'MAGAZINE D\'INFORMATION MISSIONNAIRE',
    'INTERNATIONAL MISSIONARY CHRONICLE': 'CHRONIQUE MISSIONNAIRE INTERNATIONALE',
    'RELATÓRIO EDITORIAL NARRATIVO': 'RAPPORT ÉDITORIAL NARRATIF',
    'RELATÓRIO FOTOGRÁFICO DE CAMPO': 'RAPPORT PHOTOGRAPHIQUE DE TERRAIN',
    'BOLETIM INFORMATIVO VISUAL': 'BULLETIN INFORMATIF VISUEL',
    'EDIÇÃO ESPECIAL DE CAMPO': 'ÉDITION SPÉCIALE DE TERRAIN',
    'BOLETIM EM COLUNAS': 'BULLETIN EN COLONNES',
    'BOLETIM DE IMPACTO VISUAL': 'BULLETIN D\'IMPACT VISUEL',
    'INFORMATIVO EM GRADE DINÂMICA': 'BULLETIN EN GRILLE DYNAMIQUE',
    'INFORMATIVO DE CITAÇÕES E REFLEXÕES': 'BULLETIN DE CITATIONS ET RÉFLEXIONS',
    'RELATÓRIO INSTITUCIONAL MISSIONÁRIO': 'RAPPORT INSTITUTIONNEL MISSIONNAIRE',
    'INFORMATIVO MISSIONÁRIO': 'BULLETIN MISSIONNAIRE',
    'BOLETIM MISSIONÁRIO': 'BULLETIN MISSIONNAIRE',
    'RELATÓRIO DE CAMPO': 'RAPPORT DE TERRAIN',
    'GALERIA EDITORIAL MISSIONÁRIA': 'GALERIE ÉDITORIALE MISSIONNAIRE',

    'Resumo do Campo': 'Aperçu du Terrain',
    'Ação Missionária em Foco': 'Action Missionnaire en Vedette',
    'Panorama Geral': 'Aperçu Général',
    'Visão Geral das Atividades': 'Aperçu des Activités',
    'Resumo das Atividades': 'Résumé des Activités',
    'Relato das Atividades': 'Rapport des Activités',
    'Informativo do Mês': 'Bulletin du Mois',
    'Ações do Mês': 'Actions du Mois',
    'Resumo das Ações': 'Résumé des Actions',
    'Ações em Destaque': 'Actions en Vedette',
    'Relatório de Atividades': 'Rapport d\'Activités',

    'Mensagem Pastoral': 'Message Pastoral',
    'Palavra Pastoral': 'Parole Pastorale',
    'Mensagem do Missionário': 'Message du Missionnaire',

    'Evangelismo': 'Évangélisation',
    'Evangelismo & Discipulado': 'Évangélisation & Discipulat',
    'Evangelismo de Campo': 'Évangélisation de Terrain',
    'Evangelismo e Missões': 'Évangélisation & Missions',
    'Evangelismo e Plantação': 'Évangélisation & Implantation',
    'Atuação em Evangelismo': 'Travail d\'Évangélisation',
    'Trabalho Evangelístico': 'Euvre Évangélique',

    'Discipulado': 'Discipulat',
    'Crescimento & Discipulado': 'Croissance & Discipulat',
    'Discipulado e Treinamento': 'Discipulat & Formation',
    'Grupos e Discipulado': 'Groupes & Discipulat',

    'Ministério Infantil': 'Ministère des Enfants',
    'Trabalho com Crianças': 'Travail avec les Enfants',
    'Ação Infantil': 'Action pour Enfants',

    'Testemunho em Destaque': 'Témoignage en Vedette',
    'Testemunho': 'Témoignage',
    'Frutos e Testemunhos': 'Fruits & Témoignages',
    'Relato de Vida': 'Récit de Vie',
    'Relato de Impacto': 'Récit d\'Impact',

    'Pedidos de Oração': 'Sujets de Prière',
    'Motivos de Oração': 'Sujets de Prière',
    'Intercessão & Gratidão': 'Intercession & Gratitude',
    'Oração & Gratidão': 'Prière & Gratitude',
    'Pedido de Oração Urgente': 'Prière Urgente',
    'Intercessão & Parceiros na Missão': 'Intercession & Partenaires',

    'Motivos de Gratidão': 'Motifs de Gratitude',
    'Gratidão': 'Gratitude',
    'Agradecimentos': 'Remerciements',

    'Próximos Desafios': 'Prochains Défis',
    'Próximos Passos': 'Prochaines Étapes',
    'Desafios no Campo': 'Défis du Terrain',
    'Necessidades do Campo': 'Besoins du Terrain',
    'Resultados e Metas': 'Résultats et Objectifs',

    'Frentes de Atuação': 'Fronts d\'Action',
    'Indicadores & Apoio': 'Indicateurs & Soutien',

    'Estatísticas do Mês': 'Statistiques du Mois',
    'Estatísticas de Impacto': 'Statistiques d\'Impact',
    'Impacto Direto': 'Impact Direct',
    'Decisões': 'Décisions',
    'Decisões por Cristo': 'Décisions pour Christ',
    'Conversões': 'Conversions',
    'Evangelizados': 'Évangélisés',
    'Pessoas Alcançadas': 'Personnes Touchées',
    'Alcançados': 'Atteints',
    'Discipulados': 'Disciples',
    'Crianças': 'Enfants',
    'Crianças Atendidas': 'Enfants Accueillis',
    'Bíblias': 'Bibles',
    'Bíblias Entregues': 'Bibles Distribuées',
    'Cestas': 'Paniers',
    'Cesta Básica': 'Paniers Alimentaires',
    'Grupos': 'Groupes',

    'APOIE VIA PIX': 'SOUTENEZ PAR PIX',
    'CONTRIBUIÇÃO MISSIONÁRIA (PIX)': 'CONTRIBUTION MISSIONNAIRE (PIX)',
    'CHAVE PIX': 'CLÉ PIX',
    'PIX MISSIONÁRIO': 'PIX MISSIONNAIRE',
    'APOIO VIA PIX': 'SOUTIEN PAR PIX',
    'APOIO FINANCEIRO (PIX)': 'SOUTIEN FINANCIER (PIX)',
    'APOIE ESTE TRABALHO VIA PIX': 'SOUTENEZ CE TRAVAIL PAR PIX',
    'Seja um Parceiro Missionário': 'Devenez Partenaire Missionnaire',
    'Apoio e Doações': 'Soutien & Dons',
    'Apoie com Oração e Recurso': 'Soutenez par la Prière & Ressources',
    'Como Contribuir': 'Comment Contribuer',
    'Contribua com a Missão': 'Contribuez à la Mission',
    'Campo Missionário': 'Champ Missionnaire',

    'Capa Principal': 'Couverture Principale',
    'Galeria de Fotos do Mês': 'Galerie Photos du Mois',
    'Registros do Campo': 'Registres du Terrain',
    'EDIÇÃO MENSAL': 'ÉDITION MENSUELLE',
    'PÁGINA 1 — CAPA': 'PAGE 1 — COUVERTURE',
    'PÁGINA 2 — CAPÍTULO I': 'PAGE 2 — CHAPITRE I',
    'PÁGINA 3 — CAPÍTULO FINAL': 'PAGE 3 — CHAPITRE FINAL',
    'Como Foi o Nosso Mês': 'Notre Mois en Résumé',
  },
  de: {
    'BOLETIM EDITORIAL MISSIONÁRIO': 'MISSIONARISCHES EDITORIAL-BULLETIN',
    'REVISTA INFORMATIVA MISSIONÁRIA': 'MISSIONARISCHES INFORMATIONS-MAGAZIN',
    'INTERNATIONAL MISSIONARY CHRONICLE': 'INTERNATIONALE MISSIONSCHRONIK',
    'RELATÓRIO EDITORIAL NARRATIVO': 'NARRATIVER EDITORIALBERICHT',
    'RELATÓRIO FOTOGRÁFICO DE CAMPO': 'FOTOBERICH VOM MISSIONSFELD',
    'BOLETIM INFORMATIVO VISUAL': 'VISUELLER INFORMATIONSBRIEF',
    'EDIÇÃO ESPECIAL DE CAMPO': 'SONDERAUSGABE MISSIONSFELD',
    'BOLETIM EM COLUNAS': 'SPALTEN-BULLETIN',
    'BOLETIM DE IMPACTO VISUAL': 'VISUELLER IMPAKT-BERICHT',
    'INFORMATIVO EM GRADE DINÂMICA': 'DYNAMISCHER RASTER-INFORMATIONSBRIEF',
    'INFORMATIVO DE CITAÇÕES E REFLEXÕES': 'ZITATE & REFLEXIONEN INFORMATIONSBRIEF',
    'RELATÓRIO INSTITUCIONAL MISSIONÁRIO': 'INSTITUTIONELLER MISSIONSBERICHT',
    'INFORMATIVO MISSIONÁRIO': 'MISSIONS-INFORMATIONSBRIEF',
    'BOLETIM MISSIONÁRIO': 'MISSIONSBULLETIN',
    'RELATÓRIO DE CAMPO': 'FELDBERICHT',
    'GALERIA EDITORIAL MISSIONÁRIA': 'MISSIONARISCHE FOTOGALERIE',

    'Resumo do Campo': 'Missionsfeld-Übersicht',
    'Ação Missionária em Foco': 'Missionsarbeit im Fokus',
    'Panorama Geral': 'Gesamtüberblick',
    'Visão Geral das Atividades': 'Aktivitäten-Überblick',
    'Resumo das Atividades': 'Zusammenfassung der Aktivitäten',
    'Relato das Atividades': 'Bericht der Aktivitäten',
    'Informativo do Mês': 'Informationsbrief des Monats',
    'Ações do Mês': 'Aktionen des Monats',
    'Resumo das Ações': 'Zusammenfassung der Aktionen',
    'Ações em Destaque': 'Hervorgehobene Aktionen',
    'Relatório de Atividades': 'Aktivitätsbericht',

    'Mensagem Pastoral': 'Pastoralbotschaft',
    'Palavra Pastoral': 'Pastoralwort',
    'Mensagem do Missionário': 'Botschaft des Missionars',

    'Evangelismo': 'Evangelisation',
    'Evangelismo & Discipulado': 'Evangelisation & Jüngerschaft',
    'Evangelismo de Campo': 'Feldevangelisation',
    'Evangelismo e Missões': 'Evangelisation & Mission',
    'Evangelismo e Plantação': 'Evangelisation & Gemeindegründung',
    'Atuação em Evangelismo': 'Evangelisationsarbeit',
    'Trabalho Evangelístico': 'Evangelistischer Dienst',

    'Discipulado': 'Jüngerschaft',
    'Crescimento & Discipulado': 'Wachstum & Jüngerschaft',
    'Discipulado e Treinamento': 'Jüngerschaft & Schulung',
    'Grupos e Discipulado': 'Gruppen & Jüngerschaft',

    'Ministério Infantil': 'Kinderdienst',
    'Trabalho com Crianças': 'Arbeit mit Kindern',
    'Ação Infantil': 'Kinder-Aktion',

    'Testemunho em Destaque': 'Hervorgehobenes Zeugnis',
    'Testemunho': 'Zeugnis',
    'Frutos e Testemunhos': 'Früchte & Zeugnisse',
    'Relato de Vida': 'Lebensbericht',
    'Relato de Impacto': 'Einflussbericht',

    'Pedidos de Oração': 'Gebetsanliegen',
    'Motivos de Oração': 'Gebetsthemen',
    'Intercessão & Gratidão': 'Fürbitte & Dankbarkeit',
    'Oração & Gratidão': 'Gebet & Dankbarkeit',
    'Pedido de Oração Urgente': 'Dringendes Gebetsanliegen',
    'Intercessão & Parceiros na Missão': 'Fürbitte & Missionspartner',

    'Motivos de Gratidão': 'Gründe zur Dankbarkeit',
    'Gratidão': 'Dankbarkeit',
    'Agradecimentos': 'Danksagung',

    'Próximos Desafios': 'Nächste Herausforderungen',
    'Próximos Passos': 'Nächste Schritte',
    'Desafios no Campo': 'Herausforderungen im Feld',
    'Necessidades do Campo': 'Bedürfnisse des Feldes',
    'Resultados e Metas': 'Ergebnisse und Ziele',

    'Frentes de Atuação': 'Aktionsfelder',
    'Indicadores & Apoio': 'Indikatoren & Unterstützung',

    'Estatísticas do Mês': 'Monatsstatistiken',
    'Estatísticas de Impacto': 'Einflussstatistiken',
    'Impacto Direto': 'Direkte Wirkung',
    'Decisões': 'Entscheidungen',
    'Decisões por Cristo': 'Entscheidungen für Christus',
    'Conversões': 'Bekehrungen',
    'Evangelizados': 'Evangelisiert',
    'Pessoas Alcançadas': 'Erreichte Menschen',
    'Alcançados': 'Erreicht',
    'Discipulados': 'Jünger',
    'Crianças': 'Kinder',
    'Crianças Atendidas': 'Betreute Kinder',
    'Bíblias': 'Bibeln',
    'Bíblias Entregues': 'Verteilte Bibeln',
    'Cestas': 'Körbe',
    'Cesta Básica': 'Lebensmittelpakete',
    'Grupos': 'Gruppen',

    'APOIE VIA PIX': 'UNTERSTÜTZUNG VIA PIX',
    'CONTRIBUIÇÃO MISSIONÁRIA (PIX)': 'MISSIONSBEITRAG (PIX)',
    'CHAVE PIX': 'PIX-SCHLÜSSEL',
    'PIX MISSIONÁRIO': 'MISSIONS-PIX',
    'APOIO VIA PIX': 'UNTERSTÜTZUNG VIA PIX',
    'APOIO FINANCEIRO (PIX)': 'FINANZIELLE UNTERSTÜTZUNG (PIX)',
    'APOIE ESTE TRABALHO VIA PIX': 'UNTERSTÜTZEN SIE DIESE ARBEIT VIA PIX',
    'Seja um Parceiro Missionário': 'Werden Sie Missionspartner',
    'Apoio e Doações': 'Unterstützung & Spenden',
    'Apoie com Oração e Recurso': 'Unterstützen Sie mit Gebet & Mitteln',
    'Como Contribuir': 'Wie Sie Beitragen Können',
    'Contribua com a Missão': 'Beitrag zur Mission',
    'Campo Missionário': 'Missionsfeld',

    'Capa Principal': 'Hauptcover',
    'Galeria de Fotos do Mês': 'Fotogalerie des Monats',
    'Registros do Campo': 'Feldfotos',
    'EDIÇÃO MENSAL': 'MONATSAUSGABE',
    'PÁGINA 1 — CAPA': 'SEITE 1 — COVER',
    'PÁGINA 2 — CAPÍTULO I': 'SEITE 2 — KAPITEL I',
    'PÁGINA 3 — CAPÍTULO FINAL': 'SEITE 3 — ABSCHLUSSKAPITEL',
    'Como Foi o Nosso Mês': 'Wie Unser Monat War',
  },
  it: {
    'BOLETIM EDITORIAL MISSIONÁRIO': 'BOLLETTINO EDITORIALE MISSIONARIO',
    'REVISTA INFORMATIVA MISSIONÁRIA': 'RIVISTA INFORMATIVA MISSIONARIA',
    'INTERNATIONAL MISSIONARY CHRONICLE': 'CRONACA MISSIONARIA INTERNAZIONALE',
    'RELATÓRIO EDITORIAL NARRATIVO': 'RAPPORTO EDITORIALE NARRATIVO',
    'RELATÓRIO FOTOGRÁFICO DE CAMPO': 'RAPPORTO FOTOGRAFICO DAL CAMPO',
    'BOLETIM INFORMATIVO VISUAL': 'BOLLETTINO INFORMATIVO VISUALE',
    'EDIÇÃO ESPECIAL DE CAMPO': 'EDIZIONE SPECIALE DAL CAMPO',
    'BOLETIM EM COLUNAS': 'BOLLETTINO IN COLONNE',
    'BOLETIM DE IMPACTO VISUAL': 'BOLLETTINO AD IMPATTO VISUALE',
    'INFORMATIVO EM GRADE DINÂMICA': 'BOLLETTINO A GRIGLIA DINAMICA',
    'INFORMATIVO DE CITAÇÕES E REFLEXÕES': 'BOLLETTINO DI CITAZIONI E RIFLESSIONI',
    'RELATÓRIO INSTITUCIONAL MISSIONÁRIO': 'RAPPORTO ISTITUZIONALE MISSIONARIO',
    'INFORMATIVO MISSIONÁRIO': 'BOLLETTINO MISSIONARIO',
    'BOLETIM MISSIONÁRIO': 'BOLLETTINO MISSIONARIO',
    'RELATÓRIO DE CAMPO': 'RAPPORTO DAL CAMPO',
    'GALERIA EDITORIAL MISSIONÁRIA': 'GALLERIA EDITORIALE MISSIONARIA',

    'Resumo do Campo': 'Panoramica del Campo',
    'Ação Missionária em Foco': 'Azione Missionaria in Evidenza',
    'Panorama Geral': 'Panoramica Generale',
    'Visão Geral das Atividades': 'Panoramica delle Attività',
    'Resumo das Atividades': 'Riepilogo delle Attività',
    'Relato das Atividades': 'Resoconto delle Attività',
    'Informativo do Mês': 'Bollettino del Mese',
    'Ações do Mês': 'Azioni del Mese',
    'Resumo das Ações': 'Riepilogo delle Azioni',
    'Ações em Destaque': 'Azioni in Evidenza',
    'Relatório de Atividades': 'Rapporto sulle Attività',

    'Mensagem Pastoral': 'Messaggio Pastorale',
    'Palavra Pastoral': 'Parola Pastorale',
    'Mensagem do Missionário': 'Messaggio del Missionario',

    'Evangelismo': 'Evangelizzazione',
    'Evangelismo & Discipulado': 'Evangelizzazione & Discepolato',
    'Evangelismo de Campo': 'Evangelizzazione sul Campo',
    'Evangelismo e Missões': 'Evangelizzazione e Missioni',
    'Evangelismo e Plantação': 'Evangelizzazione e Piantagione',
    'Atuação em Evangelismo': 'Lavoro di Evangelizzazione',
    'Trabalho Evangelístico': 'Opera Evangelistica',

    'Discipulado': 'Discepolato',
    'Crescimento & Discipulado': 'Crescita & Discepolato',
    'Discipulado e Treinamento': 'Discepolato & Formazione',
    'Grupos e Discipulado': 'Gruppi & Discepolato',

    'Ministério Infantil': 'Ministero dei Bambini',
    'Trabalho com Crianças': 'Lavoro con i Bambini',
    'Ação Infantil': 'Azione per Bambini',

    'Testemunho em Destaque': 'Testimonianza in Evidenza',
    'Testemunho': 'Testimonianza',
    'Frutos e Testemunhos': 'Frutti & Testimonianze',
    'Relato de Vida': 'Racconto di Vita',
    'Relato de Impacto': 'Racconto di Impatto',

    'Pedidos de Oração': 'Richieste di Preghiera',
    'Motivos de Oração': 'Motivi di Preghiera',
    'Intercessão & Gratidão': 'Intercessione & Gratitudine',
    'Oração & Gratidão': 'Preghiera & Gratitudine',
    'Pedido de Oração Urgente': 'Richiesta di Preghiera Urgente',
    'Intercessão & Parceiros na Missão': 'Intercessione & Partner nella Missione',

    'Motivos de Gratidão': 'Motivi di Gratitudine',
    'Gratidão': 'Gratitudine',
    'Agradecimentos': 'Ringraziamenti',

    'Próximos Desafios': 'Prossime Sfide',
    'Próximos Passos': 'Prossimi Passi',
    'Desafios no Campo': 'Sfide sul Campo',
    'Necessidades do Campo': 'Bisogni del Campo',
    'Resultados e Metas': 'Risultati e Obiettivi',

    'Frentes de Atuação': 'Fronti di Azione',
    'Indicadores & Apoio': 'Indicatori & Sostegno',

    'Estatísticas do Mês': 'Statistiche del Mese',
    'Estatísticas de Impacto': 'Statistiche di Impatto',
    'Impacto Direto': 'Impatto Diretto',
    'Decisões': 'Decisioni',
    'Decisões por Cristo': 'Decisioni per Cristo',
    'Conversões': 'Conversioni',
    'Evangelizados': 'Evangelizzati',
    'Pessoas Alcançadas': 'Persone Raggiunte',
    'Alcançados': 'Raggiunti',
    'Discipulados': 'Discepoli',
    'Crianças': 'Bambini',
    'Crianças Atendidas': 'Bambini Accolti',
    'Bíblias': 'Bibbie',
    'Bíblias Entregues': 'Bibbie Distribuite',
    'Cestas': 'Cesti',
    'Cesta Básica': 'Cesti Alimentari',
    'Grupos': 'Gruppi',

    'APOIE VIA PIX': 'SOSTIENI VIA PIX',
    'CONTRIBUIÇÃO MISSIONÁRIA (PIX)': 'CONTRIBUTO MISSIONARIO (PIX)',
    'CHAVE PIX': 'CHIAVE PIX',
    'PIX MISSIONÁRIO': 'PIX MISSIONARIO',
    'APOIO VIA PIX': 'SOSTEGNO VIA PIX',
    'APOIO FINANCEIRO (PIX)': 'SOSTEGNO FINANZIARIO (PIX)',
    'APOIE ESTE TRABALHO VIA PIX': 'SOSTIENI QUESTO LAVORO VIA PIX',
    'Seja um Parceiro Missionário': 'Diventa un Partner Missionario',
    'Apoio e Doações': 'Sostegno & Donazioni',
    'Apoie com Oração e Recurso': 'Sostieni con Preghiera & Risorse',
    'Como Contribuir': 'Come Contribuire',
    'Contribua com a Missão': 'Contribuisci alla Missione',
    'Campo Missionário': 'Campo Missionario',

    'Capa Principal': 'Copertina Principale',
    'Galeria de Fotos do Mês': 'Galleria Fotografica del Mese',
    'Registros do Campo': 'Foto dal Campo',
    'EDIÇÃO MENSAL': 'EDIZIONE MENSILE',
    'PÁGINA 1 — CAPA': 'PAGINA 1 — COPERTINA',
    'PÁGINA 2 — CAPÍTULO I': 'PAGINA 2 — CAPITOLO I',
    'PÁGINA 3 — CAPÍTULO FINAL': 'PAGINA 3 — CAPITOLO FINALE',
    'Como Foi o Nosso Mês': 'Com\'è Andato il Nostro Mese',
  },
};

export function getSectionTitle(
  key: string,
  report: ReportData,
  defaultPtFallback?: string
): string {
  if (!report) return defaultPtFallback || key;
  const lang = report.activeLanguage || 'pt';

  // 1. Check if AI returned dynamic sectionTitles for this language
  if (lang !== 'pt' && report.translations?.[lang]?.sectionTitles?.[key]) {
    return report.translations[lang].sectionTitles[key]!;
  }

  // 2. Check if report.sectionTitles has a custom title
  if (report.sectionTitles?.[key]) {
    return report.sectionTitles[key];
  }

  // 3. Fallback to pre-built dictionary for activeLanguage
  const dict = UI_LABELS_I18N[lang];
  if (dict && dict[key]) {
    return dict[key];
  }

  // 4. Try matching defaultPtFallback in dictionary
  const fallbackStr = defaultPtFallback || key;
  if (dict && dict[fallbackStr]) {
    return dict[fallbackStr];
  }

  return fallbackStr;
}

export function getReportForDisplay(report: ReportData): ReportData {
  if (!report) return report;
  const activeLang = report.activeLanguage;
  if (!activeLang || activeLang === 'pt' || !report.translations?.[activeLang]) {
    return report;
  }

  const translated = report.translations[activeLang];
  return {
    ...report,
    title: translated.title || report.title,
    subtitle: translated.subtitle || report.subtitle,
    month: translated.month || report.month,
    overview: translated.overview || report.overview,
    pastoralMessage: translated.pastoralMessage !== undefined ? translated.pastoralMessage : report.pastoralMessage,
    evangelismText: translated.evangelismText || report.evangelismText,
    discipleshipText: translated.discipleshipText || report.discipleshipText,
    childrenMinistryText: translated.childrenMinistryText || report.childrenMinistryText,
    testimoniesText: translated.testimoniesText || report.testimoniesText,
    prayerRequests: translated.prayerRequests || report.prayerRequests,
    gratitudeList: translated.gratitudeList || report.gratitudeList,
    nextChallenges: translated.nextChallenges || report.nextChallenges,
    sectionTitles: translated.sectionTitles || report.sectionTitles,
    photos: report.photos.map((photo, idx) => {
      const photoCaptions = (translated as any).photoCaptions || [];
      const caption = photoCaptions[idx] !== undefined && photoCaptions[idx] !== '' ? photoCaptions[idx] : photo.caption;
      return {
        ...photo,
        caption,
      };
    }),
  };
}

export async function requestReportTranslation(
  report: ReportData,
  targetLanguage: string,
  translateBibleVerses: boolean = true
): Promise<{ detectedSourceLanguage: string; translationData: Partial<ReportData> & { photoCaptions?: string[]; sectionTitles?: Record<string, string> } }> {
  const response = await fetch('/api/translate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ report, targetLanguage, translateBibleVerses }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || 'Falha na comunicação com serviço de tradução');
  }

  const data = await response.json();
  if (!data.success || !data.translation) {
    throw new Error('Resposta de tradução inválida da IA');
  }

  return {
    detectedSourceLanguage: data.translation.detectedSourceLanguage || 'Português',
    translationData: data.translation,
  };
}
