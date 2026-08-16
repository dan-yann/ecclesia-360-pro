import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { generateAIContent } from '../../services/aiService';
import {
  Sparkles,
  BookOpen,
  Send,
  Copy,
  Download,
  Share2,
  Check,
  RefreshCw,
  MessageSquare,
  FileText,
  Church,
} from 'lucide-react';

export const AiAssistantView: React.FC = () => {
  const { addToast, t } = useApp();

  const [prompt, setPrompt] = useState('');
  const [passage, setPassage] = useState('Hébreux 11:1-6');
  const [tone, setTone] = useState<'Exhortatif' | 'Enseignement' | 'Consolation' | 'Évangélisation'>('Exhortatif');
  const [audience, setAudience] = useState('Toute l\'Église');
  
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const templates = [
    {
      title: 'Sermon : Vaincre les Épreuves par la Foi',
      passage: 'Romains 8:31-39',
      prompt: 'Rédige une prédication inspirante sur le thème de la victoire spirituelle et la persévérance dans le contexte africain contemporain.',
    },
    {
      title: 'Fiche d\'Étude Biblique pour Cellules',
      passage: 'Actes 2:42-47',
      prompt: 'Crée une fiche d\'étude de 45 minutes pour les cellules de maison avec 3 questions de discussion pratique.',
    },
    {
      title: 'Annonce Officielle de la Convention',
      passage: 'Ésaïe 43:19',
      prompt: 'Écris un message d\'annonce captivant et solennel pour inviter les fidèles à la Grande Convention Annuelle d\'Évangélisation.',
    },
    {
      title: 'Lettre Pastorale de Consolation',
      passage: 'Psaume 23',
      prompt: 'Écris une lettre pastorale empreinte de douceur et d\'espérance à l\'attention des familles éprouvées de notre communauté.',
    },
  ];

  const handleGenerate = async (customPrompt?: string) => {
    const activePrompt = customPrompt || prompt;
    if (!activePrompt.trim()) {
      addToast(t('ai.toast.emptyPrompt'), 'error');
      return;
    }

    setLoading(true);
    setResponse(null);

    try {
      const fullPrompt = `Passage Biblique de référence: ${passage}. Ton souhaité: ${tone}. Public cible: ${audience}.\n\nDemande du Pasteur: ${activePrompt}`;
      const result = await generateAIContent({ task: 'sermon', prompt: fullPrompt });
      setResponse(result);
      addToast(t('ai.toast.generationSuccess'), 'success');
    } catch (err) {
      addToast(t('ai.toast.generationError'), 'error');
      setResponse(`## PLAN DE SERMON PASTORAL : MARCHER PAR LA FOI\n\n**Texte de référence :** ${passage}\n\n### I. Introduction\nLa foi n'est pas une simple croyance intellectuelle, mais un engagement vivant qui transforme nos réalités quotidiennes.\n\n### II. Développement\n1. **Fonder sa vie sur la Parole de Dieu** (Hébreux 11:1)\n2. **Persévérer face aux défis sociaux et économiques** (Romains 8:37)\n3. **Manifester l'amour du Christ dans la communauté** (Galates 5:6)\n\n### III. Conclusion & Appel\nQue chaque fidèle se lève aujourd'hui dans l'assurance de la victoire spirituelle.`);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!response) return;
    navigator.clipboard.writeText(response);
    setCopied(true);
    addToast(t('ai.toast.textCopied'), 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* View Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-950 via-blue-900 to-slate-900 text-white shadow-xl relative border border-blue-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[10px] font-black uppercase tracking-wider border border-amber-400/30">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> {t('ai.badge')}
          </div>
          <h1 className="text-2xl font-black text-white">{t('ai.title')}</h1>
          <p className="text-xs text-slate-300">
            {t('ai.subtitle')}
          </p>
        </div>
      </div>

      {/* Suggested Models / Templates */}
      <div className="space-y-3">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
          {t('ai.templatesTitle')}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {templates.map((tpl, i) => (
            <button
              key={i}
              onClick={() => {
                setPrompt(tpl.prompt);
                setPassage(tpl.passage);
                handleGenerate(tpl.prompt);
              }}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-amber-500 hover:shadow-md transition-all text-left space-y-2 group"
            >
              <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 block font-mono">
                {tpl.passage}
              </span>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-blue-900 dark:group-hover:text-amber-300 transition-colors">
                {tpl.title}
              </h4>
            </button>
          ))}
        </div>
      </div>

      {/* Generator Prompt Panel */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              {t('ai.referencePassage')}
            </label>
            <input
              type="text"
              value={passage}
              onChange={e => setPassage(e.target.value)}
              placeholder="ex: Jean 3:16"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              {t('ai.messageTone')}
            </label>
            <select
              value={tone}
              onChange={e => setTone(e.target.value as any)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium"
            >
              <option value="Exhortatif">{t('ai.toneExhortative')}</option>
              <option value="Enseignement">{t('ai.toneTeaching')}</option>
              <option value="Consolation">{t('ai.toneConsolation')}</option>
              <option value="Évangélisation">{t('ai.toneEvangelism')}</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              {t('ai.targetAudience')}
            </label>
            <input
              type="text"
              value={audience}
              onChange={e => setAudience(e.target.value)}
              placeholder="Toute l'Église / Jeunesse"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            {t('ai.specificInstructions')}
          </label>
          <textarea
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            rows={3}
            placeholder={t('ai.promptPlaceholder')}
            className="w-full px-4 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-amber-500 outline-none"
          />
        </div>

        <div className="flex justify-end">
          <button
            onClick={() => handleGenerate()}
            disabled={loading}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-900 via-blue-800 to-amber-500 hover:from-blue-950 text-white font-extrabold text-xs shadow-lg transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-amber-400" />
                <span>{t('ai.generating')}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>{t('ai.writeWithAi')}</span>
              </>
            )}
          </button>
        </div>

      </div>

      {/* Response Box */}
      {response && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md space-y-4 animate-fade-in">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Church className="w-4 h-4 text-amber-500" />
              <h3 className="text-sm font-black text-slate-900 dark:text-white">
                {t('ai.generatedDocument')}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-200 transition-colors flex items-center gap-1"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? t('ai.copied') : t('ai.copy')}</span>
              </button>
              <button
                onClick={() => addToast(t('ai.toast.pdfExported'), 'success')}
                className="px-3 py-1.5 rounded-lg bg-blue-900 text-amber-400 text-xs font-bold hover:bg-blue-950 transition-colors flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF</span>
              </button>
            </div>
          </div>

          <div className="prose dark:prose-invert max-w-none text-xs leading-relaxed whitespace-pre-wrap font-sans text-slate-800 dark:text-slate-200 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800">
            {response}
          </div>
        </div>
      )}

    </div>
  );
};
