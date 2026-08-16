import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, Plugin } from 'vite';
import { GoogleGenAI } from '@google/genai';

function aiApiPlugin(): Plugin {
  return {
    name: 'ai-api-plugin',
    configureServer(server) {
      server.middlewares.use('/api/ai', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end(JSON.stringify({ error: 'Method not allowed' }));
          return;
        }

        let body = '';
        req.on('data', chunk => {
          body += chunk;
        });

        req.on('end', async () => {
          try {
            const { task, prompt } = JSON.parse(body || '{}');
            const apiKey = process.env.GEMINI_API_KEY;

            if (!apiKey) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(
                JSON.stringify({
                  error: 'GEMINI_API_KEY non configurée dans les variables d\'environnement.',
                })
              );
              return;
            }

            const ai = new GoogleGenAI({
              apiKey: apiKey,
              httpOptions: {
                headers: {
                  'User-Agent': 'aistudio-build',
                },
              },
            });

            let systemInstruction = `Tu es EcclesiaAI, l'assistant intelligent de gestion d'église n°1 en Afrique pour la plateforme Ecclesia360.
Réponds en français (ou la langue demandée) avec précision, sagesse biblique, structure claire et bienveillance pastorale. Utilise la mise en forme Markdown avec des émojis sobres.`;

            if (task === 'sermon') {
              systemInstruction += `\nObjectif: Rédige un plan de sermon biblique complet, inspirant et prêt à prêcher (Titre, Verset d'ancrage, Introduction, 3 points principaux développés avec illustrations, et Conclusion d'appel).`;
            } else if (task === 'bible_study') {
              systemInstruction += `\nObjectif: Prépare une fiche d'étude biblique pour cellule de prière ou petit groupe avec questions de réflexion et applications pratiques.`;
            } else if (task === 'announcement') {
              systemInstruction += `\nObjectif: Rédige une annonce de culte enthousiaste, concise et percutante pour le bulletin et la chaire.`;
            } else if (task === 'bulletin') {
              systemInstruction += `\nObjectif: Génère un programme détaillé de culte dominical (Ordre du culte minute par minute, responsables, chants et versets).`;
            } else if (task === 'letter') {
              systemInstruction += `\nObjectif: Rédige une lettre pastorale formelle (invitation d'orateur, remerciement, attestation de recommandation).`;
            } else if (task === 'report') {
              systemInstruction += `\nObjectif: Génère un rapport d'activité pastorale et financier synthétique et professionnel.`;
            } else if (task === 'song_recommend') {
              systemInstruction += `\nObjectif: Propose une sélection de 5 chants de louange et d'adoration (en français et/ou lingala/swahili/baoulé/ewe) adaptés au thème spirituel donné.`;
            } else if (task === 'poster') {
              systemInstruction += `\nObjectif: Rédige le texte accrocheur complet pour une affiche d'événement (Titre choc, Slogan, Date/Heure, Lieu, Orateur, Inscription).`;
            } else if (task === 'summary') {
              systemInstruction += `\nObjectif: Résume cette prédication en 5 points clés à retenir et un verset à méditer durant la semaine.`;
            }

            const response = await ai.models.generateContent({
              model: 'gemini-3.6-flash',
              contents: prompt || 'Donne-moi un mot d encouragement pastoral.',
              config: {
                systemInstruction: systemInstruction,
                temperature: 0.7,
              },
            });

            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ text: response.text || '' }));
          } catch (err: any) {
            console.error('Gemini Server API Error:', err);
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                error: err.message || 'Erreur lors de la génération avec l\'IA.',
              })
            );
          }
        });
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), aiApiPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
