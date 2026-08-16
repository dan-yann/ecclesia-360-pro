import type { VercelRequest, VercelResponse } from '@vercel/node';
import { GoogleGenAI } from '@google/genai';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const { task, prompt } = req.body || {};
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      res.status(500).json({ error: "GEMINI_API_KEY non configurée dans les variables d'environnement du serveur." });
      return;
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    let systemInstruction = `Tu es EcclesiaAI, l'assistant intelligent de gestion d'église n°1 en Afrique pour la plateforme Ecclesia360.
Réponds en français (ou la langue demandée) avec précision, sagesse biblique, structure claire et bienveillance pastorale. Utilise la mise en forme Markdown avec des émojis sobres.`;

    const taskInstructions: Record<string, string> = {
      sermon: `\nObjectif: Rédige un plan de sermon biblique complet, inspirant et prêt à prêcher (Titre, Verset d'ancrage, Introduction, 3 points principaux développés avec illustrations, et Conclusion d'appel).`,
      bible_study: `\nObjectif: Prépare une fiche d'étude biblique pour cellule de prière ou petit groupe avec questions de réflexion et applications pratiques.`,
      announcement: `\nObjectif: Rédige une annonce de culte enthousiaste, concise et percutante pour le bulletin et la chaire.`,
      bulletin: `\nObjectif: Génère un programme détaillé de culte dominical (Ordre du culte minute par minute, responsables, chants et versets).`,
      letter: `\nObjectif: Rédige une lettre pastorale formelle (invitation d'orateur, remerciement, attestation de recommandation).`,
      report: `\nObjectif: Génère un rapport d'activité pastorale et financier synthétique et professionnel.`,
      song_recommend: `\nObjectif: Propose une sélection de 5 chants de louange et d'adoration (en français et/ou lingala/swahili/baoulé/ewe) adaptés au thème spirituel donné.`,
      poster: `\nObjectif: Rédige le texte accrocheur complet pour une affiche d'événement (Titre choc, Slogan, Date/Heure, Lieu, Orateur, Inscription).`,
      summary: `\nObjectif: Résume cette prédication en 5 points clés à retenir et un verset à méditer durant la semaine.`,
    };

    if (task && taskInstructions[task]) {
      systemInstruction += taskInstructions[task];
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt || 'Donne-moi un mot d encouragement pastoral.',
      config: { systemInstruction, temperature: 0.7 },
    });

    res.status(200).json({ text: response.text || '' });
  } catch (err: any) {
    console.error('Gemini Server API Error:', err);
    res.status(500).json({ error: err.message || "Erreur lors de la génération avec l'IA." });
  }
}
