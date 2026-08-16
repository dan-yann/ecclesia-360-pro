import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Award, Printer, Download, CheckCircle, Sparkles, FileText } from 'lucide-react';

export const DiplomasView: React.FC = () => {
  const { activeChurch, members, addToast, t } = useApp();

  const [docType, setDocType] = useState<'baptism' | 'ministry' | 'wedding' | 'ecodim'>('baptism');
  const [recipientName, setRecipientName] = useState('Grace Koffi');
  const [date, setDate] = useState('2026-07-30');
  const [officiantName, setOfficiantName] = useState(activeChurch.pastorName);
  const [verseText, setVerseText] = useState('Celui qui croira et qui sera baptisé sera sauvé (Marc 16:16)');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-600 text-slate-950 flex items-center justify-center font-bold shadow-md">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 dark:text-white">
              {t('diplomas.title')}
            </h1>
            <p className="text-xs text-slate-500">
              {t('diplomas.subtitle')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-xs hover:bg-slate-200 transition-all flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4 text-blue-900 dark:text-amber-400" />
            <span>{t('diplomas.print')}</span>
          </button>
          <button
            onClick={() => addToast(t('diplomas.toast.pdfGenerated'), 'success')}
            className="px-5 py-2.5 rounded-xl bg-blue-900 text-amber-400 font-extrabold text-xs shadow-md hover:bg-blue-950 transition-all flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            <span>{t('diplomas.exportPdf')}</span>
          </button>
        </div>
      </div>

      {/* Editor & Preview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Document Settings Form (1 col) */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
            {t('diplomas.certificateOptions')}
          </h3>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              {t('diplomas.documentType')}
            </label>
            <select
              value={docType}
              onChange={e => setDocType(e.target.value as any)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-900 dark:text-white"
            >
              <option value="baptism">{t('diplomas.baptismCert')}</option>
              <option value="ministry">{t('diplomas.ministryCert')}</option>
              <option value="wedding">{t('diplomas.weddingCert')}</option>
              <option value="ecodim">{t('diplomas.ecodimCert')}</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              {t('diplomas.selectMember')}
            </label>
            <select
              value={recipientName}
              onChange={e => setRecipientName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-900 dark:text-white"
            >
              {members.map(m => (
                <option key={m.id} value={`${m.firstName} ${m.lastName}`}>
                  {m.firstName} {m.lastName} ({m.profession})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              {t('diplomas.officiantName')}
            </label>
            <input
              type="text"
              value={officiantName}
              onChange={e => setOfficiantName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              {t('diplomas.officialDate')}
            </label>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              {t('diplomas.engravedVerse')}
            </label>
            <textarea
              value={verseText}
              onChange={e => setVerseText(e.target.value)}
              rows={3}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
            />
          </div>
        </div>

        {/* Printable Certificate Visual Canvas (2 cols) */}
        <div className="lg:col-span-2">
          <div
            id="certificate-paper"
            className="rounded-3xl bg-amber-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-8 sm:p-12 border-4 border-double border-amber-500/60 shadow-2xl relative space-y-8 text-center"
          >
            {/* Watermark Logo */}
            <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
              <Award className="w-96 h-96 text-amber-500" />
            </div>

            <div className="space-y-2 relative z-10">
              <img src={activeChurch.logo} alt="Logo" className="w-16 h-16 rounded-full mx-auto border-2 border-amber-500" />
              <h4 className="text-xs font-black uppercase tracking-widest text-blue-900 dark:text-amber-400">
                {activeChurch.name}
              </h4>
              <p className="text-[10px] text-slate-500">{activeChurch.city}, {activeChurch.country}</p>
            </div>

            <div className="space-y-2 relative z-10">
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-wide font-serif text-slate-900 dark:text-amber-300">
                {docType === 'baptism' ? t('diplomas.baptismCertTitle') : docType === 'ministry' ? t('diplomas.ministryCertTitle') : t('diplomas.weddingCertTitle')}
              </h2>
              <p className="text-xs italic text-slate-600 dark:text-slate-400">
                {t('diplomas.officialStatement')}
              </p>
            </div>

            <div className="py-4 relative z-10">
              <h3 className="text-2xl sm:text-3xl font-black text-amber-600 dark:text-amber-400 border-b-2 border-amber-500/30 inline-block px-8 pb-2">
                {recipientName}
              </h3>
            </div>

            <p className="text-xs max-w-lg mx-auto leading-relaxed text-slate-700 dark:text-slate-300 italic font-serif relative z-10">
              "{verseText}"
            </p>

            <div className="pt-8 border-t border-amber-500/30 grid grid-cols-2 gap-8 text-xs relative z-10">
              <div>
                <p className="font-bold text-slate-900 dark:text-white">{officiantName}</p>
                <p className="text-[10px] text-slate-500">{t('diplomas.officiantRole')}</p>
                <div className="mt-4 border-b border-slate-400 w-32 mx-auto" />
                <span className="text-[9px] text-slate-400 italic">{t('diplomas.signature')}</span>
              </div>
              <div>
                <p className="font-bold text-slate-900 dark:text-white">{date}</p>
                <p className="text-[10px] text-slate-500">{t('diplomas.issueDate')}</p>
                <div className="mt-4 border-b border-slate-400 w-32 mx-auto" />
                <span className="text-[9px] text-slate-400 italic">{t('diplomas.officialSeal')}</span>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
