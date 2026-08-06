import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Initialize Gemini AI client server-side
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  // API Health Check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  // Translation API Endpoint
  app.post('/api/translate', async (req, res) => {
    try {
      const { report, targetLanguage, translateBibleVerses = true } = req.body;
      if (!report || !targetLanguage) {
        return res.status(400).json({ error: 'Faltam parâmetros report e targetLanguage' });
      }

      const langMap: Record<string, { name: string; bibleVersion: string }> = {
        en: { name: 'English (Inglês)', bibleVersion: 'King James Version (KJV) / NIV' },
        es: { name: 'Spanish (Espanhol)', bibleVersion: 'Biblia Reina-Valera (RVR1960)' },
        fr: { name: 'French (Francês)', bibleVersion: 'Bible Louis Segond (LSG)' },
        de: { name: 'German (Alemão)', bibleVersion: 'Lutherbibel (LUT)' },
        it: { name: 'Italian (Italiano)', bibleVersion: 'Nuova Riveduta (NR1990)' },
        pt: { name: 'Portuguese (Português)', bibleVersion: 'NVI / Almeida Revista e Atualizada' },
      };

      const targetInfo = langMap[targetLanguage] || { name: targetLanguage, bibleVersion: 'Standard International Bible Version' };

      const prompt = `
Você é um tradutor teológico e literário profissional especializado em informativos e relatórios missionários.
Traduza 100% do conteúdo textual e todos os títulos das caixas de texto/seções abaixo para o idioma: ${targetInfo.name}.

DIRETRIZES RÍGIDAS DE TRADUÇÃO:
1. LEITURA NATURAL E FLUÍDA: Mantenha uma linguagem inspiradora, natural, edificante e adequada para o contexto missionário cristão.
2. EXCEÇÕES E PRESERVAÇÃO RÍGIDA DE NOMES PRÓPRIOS: NÃO traduza nem altere sob nenhuma hipótese:
   - Nomes próprios de pessoas (missionários, líderes, doadores, contatos);
   - Nomes de igrejas e ministérios;
   - Cidades, estados e países;
   - Nomes de organizações;
   - URLs, e-mails, telefones, chaves PIX e referências a QR Codes.
   Estes elementos DEVEM permanecer exatamente como foram digitados na origem.
3. TRADUÇÃO DOS TÍTULOS DAS CAIXAS DE TEXTO E SEÇÕES: Traduza obrigatoriamente para o idioma de destino todos os títulos de caixas e cabeçalhos de seção listados no mapa 'sectionTitles' (ex: "Resumo do Campo", "Mensagem Pastoral", "Evangelismo", "Discipulado", "Ministério Infantil", "Testemunho em Destaque", "Pedidos de Oração", "Motivos de Gratidão", "Próximos Desafios", "Estatísticas do Mês", "Decisões", "Evangelizados", "Crianças", "APOIE VIA PIX").
4. CITAÇÕES E VERSÍCULOS BÍBLICOS: ${translateBibleVerses
  ? `Quando houver versículos bíblicos ou passagens das Escrituras, substitua o texto do versículo por uma tradução reconhecida e oficial no idioma de destino (${targetInfo.bibleVersion}), MANTENDO a referência bíblica exata (ex: João 3:16 -> John 3:16 / Juan 3:16).`
  : `MANTENHA os versículos bíblicos e citações exatamente no texto original em português sem alterar o texto do versículo.`}
5. PRESERVAÇÃO DA ESTRUTURA: Mantenha a mesma quantidade e ordem dos campos.

CONTEÚDO PARA TRADUZIR (JSON):
${JSON.stringify({
  title: report.title || '',
  subtitle: report.subtitle || '',
  month: report.month || '',
  overview: report.overview || '',
  pastoralMessage: report.pastoralMessage || '',
  evangelismText: report.evangelismText || '',
  discipleshipText: report.discipleshipText || '',
  childrenMinistryText: report.childrenMinistryText || '',
  testimoniesText: report.testimoniesText || '',
  prayerRequests: report.prayerRequests || '',
  gratitudeList: report.gratitudeList || '',
  nextChallenges: report.nextChallenges || '',
  photoCaptions: (report.photos || []).map((p: any) => p.caption || ''),
  sectionTitles: {
    'Resumo do Campo': 'Resumo do Campo',
    'Mensagem Pastoral': 'Mensagem Pastoral',
    'Evangelismo': 'Evangelismo',
    'Discipulado': 'Discipulado',
    'Ministério Infantil': 'Ministério Infantil',
    'Testemunho em Destaque': 'Testemunho em Destaque',
    'Pedidos de Oração': 'Pedidos de Oração',
    'Motivos de Gratidão': 'Motivos de Gratidão',
    'Próximos Desafios': 'Próximos Desafios',
    'Estatísticas do Mês': 'Estatísticas do Mês',
    'Decisões': 'Decisões',
    'Evangelizados': 'Evangelizados',
    'Discipulados': 'Discipulados',
    'Crianças': 'Crianças',
    'APOIE VIA PIX': 'APOIE VIA PIX'
  }
}, null, 2)}
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              detectedSourceLanguage: { type: Type.STRING, description: 'Idioma detectado no texto original, ex: Português' },
              title: { type: Type.STRING },
              subtitle: { type: Type.STRING },
              month: { type: Type.STRING },
              overview: { type: Type.STRING },
              pastoralMessage: { type: Type.STRING },
              evangelismText: { type: Type.STRING },
              discipleshipText: { type: Type.STRING },
              childrenMinistryText: { type: Type.STRING },
              testimoniesText: { type: Type.STRING },
              prayerRequests: { type: Type.STRING },
              gratitudeList: { type: Type.STRING },
              nextChallenges: { type: Type.STRING },
              photoCaptions: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              sectionTitles: {
                type: Type.OBJECT,
                description: 'Objeto contendo a tradução de todos os títulos das caixas de texto e seções do documento'
              }
            },
            required: ['detectedSourceLanguage', 'title', 'subtitle', 'overview', 'evangelismText']
          }
        }
      });

      const translatedData = JSON.parse(response.text || '{}');
      res.json({ success: true, translation: translatedData });
    } catch (err: any) {
      console.error('Translation error:', err);
      res.status(500).json({ error: 'Erro ao processar tradução com IA: ' + (err?.message || 'Erro interno') });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
