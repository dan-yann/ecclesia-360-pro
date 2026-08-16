import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  BookOpen,
  Search,
  Bookmark,
  Share2,
  Highlighter,
  ChevronRight,
  Copy,
  Sparkles,
  Volume2,
} from 'lucide-react';

export const BibleView: React.FC = () => {
  const { addToast, t } = useApp();

  const [version, setVersion] = useState<'LSG' | 'NIV' | 'KJV'>('LSG');
  const [selectedBook, setSelectedBook] = useState('Psaumes');
  const [chapter, setChapter] = useState(23);
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedVerses, setHighlightedVerses] = useState<number[]>([]);
  const [bookmarkedVerses, setBookmarkedVerses] = useState<number[]>([]);

  const books = [
    'Genèse', 'Exode', 'Levitique', 'Nombres', 'Deutéronome',
    'Psaumes', 'Proverbes', 'Ésaïe', 'Jérémie',
    'Matthieu', 'Marc', 'Luc', 'Jean', 'Actes', 'Romains', '1 Corinthiens', 'Révélation'
  ];

  const versesData = [
    { num: 1, text: 'L\'Éternel est mon berger: je ne manquerai de rien.' },
    { num: 2, text: 'Il me fait reposer dans de verts pâturages, Il me dirige près des eaux paisibles.' },
    { num: 3, text: 'Il restaure mon âme, Il me conduit dans les sentiers de la justice, À cause de son nom.' },
    { num: 4, text: 'Quand je marche dans la vallée de l\'ombre de la mort, Je ne crains aucun mal, car tu es avec moi: Ta houlette et ton bâton me rassurent.' },
    { num: 5, text: 'Tu me dresses une table, en face de mes adversaires; Tu oins d\'huile ma tête, et ma coupe déborde.' },
    { num: 6, text: 'Oui, le bonheur et la grâce m\'accompagneront Tous les jours de ma vie, Et j\'habiterai dans la maison de l\'Éternel Jusqu\'à la fin de mes jours.' },
  ];

  const toggleHighlight = (num: number) => {
    if (highlightedVerses.includes(num)) {
      setHighlightedVerses(highlightedVerses.filter(v => v !== num));
    } else {
      setHighlightedVerses([...highlightedVerses, num]);
    }
  };

  const toggleBookmark = (num: number) => {
    if (bookmarkedVerses.includes(num)) {
      setBookmarkedVerses(bookmarkedVerses.filter(v => v !== num));
      addToast(t('bible.toast.bookmarkRemoved').replace('{ref}', `${selectedBook} ${chapter}:${num}`), 'info');
    } else {
      setBookmarkedVerses([...bookmarkedVerses, num]);
      addToast(t('bible.toast.bookmarkSaved').replace('{ref}', `${selectedBook} ${chapter}:${num}`), 'success');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-600 text-slate-950 flex items-center justify-center font-bold shadow-md">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 dark:text-white">
              {t('bible.title')}
            </h1>
            <p className="text-xs text-slate-500">
              {t('bible.subtitle')}
            </p>
          </div>
        </div>

        {/* Version Switcher */}
        <div className="flex items-center gap-2">
          {(['LSG', 'NIV', 'KJV'] as const).map(v => (
            <button
              key={v}
              onClick={() => setVersion(v)}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                version === v
                  ? 'bg-blue-900 text-amber-400 shadow-md'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              {v === 'LSG' ? 'Louis Segond 1910' : v === 'NIV' ? 'NIV (English)' : 'KJV (King James)'}
            </button>
          ))}
        </div>
      </div>

      {/* Reader Controls Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Book Selector */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={selectedBook}
            onChange={e => setSelectedBook(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-900 dark:text-white"
          >
            {books.map(b => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>

          <select
            value={chapter}
            onChange={e => setChapter(Number(e.target.value))}
            className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-900 dark:text-white"
          >
            {[...Array(150)].map((_, i) => (
              <option key={i + 1} value={i + 1}>{t('bible.chapter')} {i + 1}</option>
            ))}
          </select>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder={t('bible.searchPlaceholder')}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-amber-500 outline-none"
          />
        </div>

      </div>

      {/* Holy Scripture Reading Canvas */}
      <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg space-y-6">
        
        <div className="text-center border-b border-slate-100 dark:border-slate-800 pb-6 space-y-1">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-500">
            {version} • {t('bible.officialVersion')}
          </span>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white">
            {selectedBook} {chapter}
          </h2>
        </div>

        {/* Verses List */}
        <div className="space-y-4 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
          {versesData.map(v => {
            const isHighlighted = highlightedVerses.includes(v.num);
            const isBookmarked = bookmarkedVerses.includes(v.num);

            return (
              <div
                key={v.num}
                className={`p-3 rounded-2xl transition-all flex items-start gap-3 group ${
                  isHighlighted ? 'bg-amber-100 dark:bg-amber-950/60 border border-amber-400/50' : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                }`}
              >
                <span className="text-amber-500 font-bold font-mono text-xs select-none shrink-0 mt-0.5">
                  {v.num}
                </span>

                <p className="flex-1 font-serif text-base text-slate-900 dark:text-slate-100">
                  {v.text}
                </p>

                {/* Quick Verse Actions */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => toggleHighlight(v.num)}
                    className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500"
                    title={t('bible.highlight')}
                  >
                    <Highlighter className="w-3.5 h-3.5 text-amber-500" />
                  </button>
                  <button
                    onClick={() => toggleBookmark(v.num)}
                    className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500"
                    title={t('bible.bookmark')}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-blue-600 text-blue-600' : ''}`} />
                  </button>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(`${selectedBook} ${chapter}:${v.num} - "${v.text}"`);
                      addToast(t('bible.toast.verseCopied'), 'success');
                    }}
                    className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500"
                    title={t('bible.copyVerse')}
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>

    </div>
  );
};
