export type TemplateId =
  | 'editorial-modern'
  | 'revista-atualidades'
  | 'revista-internacional'
  | 'storytelling'
  | 'relatorio-fotografico'
  | 'mosaico-assimetrico'
  | 'destaque-pagina-inteira'
  | 'colunas-alternadas'
  | 'foto-principal-apoio'
  | 'grade-dinamica'
  | 'citacoes-destaque'
  | 'revista-institucional';

export type FontStyle = 'modern' | 'classic' | 'serif';

export type PhotoOrientation = 'landscape' | 'portrait' | 'square';

export type PhotoFitMode = 'smart' | 'contain' | 'cover' | 'original';

export interface PhotoItem {
  id: string;
  url: string;
  caption?: string;
  orientation?: PhotoOrientation;
  fitMode?: PhotoFitMode;
  objectPosition?: { x: number; y: number };
  zoom?: number;
  rotation?: number;
  tag?: string;
  order: number;
  filename?: string;
  size?: number;
  width?: number;
  height?: number;
  uploadedAt?: string;
}

export interface ReportStats {
  soulsSaved?: number;
  peopleEvangelized?: number;
  groupsStarted?: number;
  childrenReached?: number;
  biblesDistributed?: number;
  foodBasketsDistributed?: number;
}

export type BackgroundCategory =
  | 'solid'
  | 'gradient'
  | 'texture'
  | 'pattern'
  | 'social'
  | 'institutional'
  | 'custom';

export interface BackgroundConfig {
  category: BackgroundCategory;
  presetId?: string;
  color?: string;
  gradient?: string;
  texturePattern?: string; // name of pattern/texture
  customImageUrl?: string;
  fitMode?: 'cover' | 'contain' | 'fill' | 'repeat' | 'center';
  
  // Adjustments
  opacity?: number; // 0..100
  brightness?: number; // 0..200
  contrast?: number; // 0..200
  saturate?: number; // 0..200
  blur?: number; // 0..20
  scale?: number; // 50..200
  positionX?: number; // -100..100 %
  positionY?: number; // -100..100 %
  rotation?: number; // -180..180
  repeat?: boolean;
  
  // Smart Content Protection
  enableLegibilityGuard?: boolean;
  guardOpacity?: number; // 0..100
}

export interface ReportData {
  id: string;
  userId: string;
  title: string;
  subtitle: string;
  missionaryName: string;
  location: string;
  month: string;
  year: string;
  templateId: TemplateId;
  overview: string;
  pastoralMessage?: string;
  evangelismText: string;
  discipleshipText: string;
  childrenMinistryText: string;
  testimoniesText: string;
  prayerRequests: string;
  gratitudeList: string;
  nextChallenges: string;
  pixKey: string;
  pixName: string;
  contactEmail: string;
  contactPhone: string;
  socialInstagram: string;
  socialFacebook?: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  fontStyle: FontStyle;
  logoUrl?: string;
  coverPhotoUrl?: string;
  photos: PhotoItem[];
  stats: ReportStats;
  showStats?: boolean;
  backgroundConfig?: BackgroundConfig;
  activeLanguage?: string;
  detectedSourceLanguage?: string;
  sectionTitles?: Record<string, string>;
  translations?: Record<string, Partial<ReportData> & { photoCaptions?: string[]; sectionTitles?: Record<string, string> }>;
  createdAt: string;
  updatedAt: string;
  isDraft: boolean;
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  defaultMissionaryName: string;
  defaultLocation: string;
  defaultPixKey: string;
  defaultPixName: string;
  defaultContactEmail: string;
  defaultContactPhone: string;
  defaultSocialInstagram: string;
  defaultPrimaryColor: string;
  defaultSecondaryColor: string;
  defaultFontStyle: FontStyle;
  logoUrl?: string;
  updatedAt: string;
}

export interface SaveStatus {
  state: 'idle' | 'saving' | 'saved' | 'error';
  lastSavedAt?: Date;
  errorMessage?: string;
}
