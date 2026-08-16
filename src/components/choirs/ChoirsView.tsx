import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Music, Mic, FileText, Calendar, Plus, Play, Download, CheckCircle, Users, Volume2 } from 'lucide-react';

export const ChoirsView: React.FC = () => {
  const { choirs, addChoirSinger, addToast, t } = useApp();

  const [selectedChoirId, setSelectedChoirId] = useState<string>(choirs[0]?.id || 'choir_1');
  const [activeTab, setActiveTab] = useState<'singers' | 'partitions' | 'audio' | 'schedule'>('singers');
  const [isAddSingerModalOpen, setIsAddSingerModalOpen] = useState(false);

  // New singer state
  const [singerName, setSingerName] = useState('');
  const [vocalPart, setVocalPart] = useState<'Soprano' | 'Alto' | 'Ténor' | 'Basse'>('Soprano');
  const [singerPhone, setSingerPhone] = useState('');

  const activeChoir = choirs.find(c => c.id === selectedChoirId) || choirs[0];

  const handleAddSingerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!singerName || !singerPhone) return;

    addChoirSinger(selectedChoirId, singerName, vocalPart, singerPhone);
    setSingerName('');
    setSingerPhone('');
    setIsAddSingerModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-900 to-blue-900 text-amber-400 flex items-center justify-center font-bold shadow-md">
            <Music className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 dark:text-white">
              {t('choirs.title')}
            </h1>
            <p className="text-xs text-slate-500">
              {t('choirs.subtitle')}
            </p>
          </div>
        </div>

        {/* Choir Switcher */}
        <div className="flex items-center gap-2">
          {choirs.map(c => (
            <button
              key={c.id}
              onClick={() => setSelectedChoirId(c.id)}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                selectedChoirId === c.id
                  ? 'bg-blue-900 text-amber-400 shadow-md'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {activeChoir && (
        <div className="space-y-6">
          
          {/* Active Choir Banner */}
          <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-950 via-purple-950 to-slate-900 text-white shadow-xl border border-purple-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded bg-amber-400 text-slate-950">
                {t('choirs.mainVocalGroup')}
              </span>
              <h2 className="text-2xl font-black text-white">{activeChoir.name}</h2>
              <p className="text-xs text-purple-200">
                {t('choirs.choirLeader')} <span className="font-bold text-amber-300">{activeChoir.leaderName}</span> • {activeChoir.rehearsalDay}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="px-4 py-2 rounded-2xl bg-white/10 backdrop-blur-md text-center border border-white/20">
                <p className="text-xl font-black text-amber-400">{activeChoir.singersCount}</p>
                <p className="text-[10px] text-slate-300 font-medium">{t('choirs.singers')}</p>
              </div>
              <div className="px-4 py-2 rounded-2xl bg-white/10 backdrop-blur-md text-center border border-white/20">
                <p className="text-xl font-black text-purple-300">{activeChoir.partitions.length}</p>
                <p className="text-[10px] text-slate-300 font-medium">{t('choirs.pdfPartitions')}</p>
              </div>
            </div>
          </div>

          {/* Sub Navigation Tabs */}
          <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
            {[
              { id: 'singers', label: t('choirs.tabSingers'), icon: Users },
              { id: 'partitions', label: t('choirs.tabPartitions'), icon: FileText },
              { id: 'audio', label: t('choirs.tabAudio'), icon: Volume2 },
              { id: 'schedule', label: t('choirs.tabSchedule'), icon: Calendar },
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                    activeTab === tab.id
                      ? 'bg-blue-900 text-amber-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: SINGERS */}
          {activeTab === 'singers' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {t('choirs.singersRegistry')} ({activeChoir.singers.length} {t('choirs.displayed')})
                </h3>
                <button
                  onClick={() => setIsAddSingerModalOpen(true)}
                  className="px-4 py-2 rounded-xl bg-blue-900 text-amber-400 font-bold text-xs hover:bg-blue-950 transition-all flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> {t('choirs.addSinger')}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {activeChoir.singers.map(s => (
                  <div key={s.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                    <div className="flex items-center gap-3">
                      <img src={s.photo} alt={s.name} className="w-10 h-10 rounded-full object-cover border-2 border-amber-400" />
                      <div>
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white">{s.name}</h4>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          s.vocalPart === 'Soprano' ? 'bg-pink-100 text-pink-700' :
                          s.vocalPart === 'Alto' ? 'bg-purple-100 text-purple-700' :
                          s.vocalPart === 'Ténor' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {s.vocalPart}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <span>{t('choirs.attendanceRate')}</span>
                      <span className="font-bold text-emerald-500">{s.attendanceRate}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: PARTITIONS PDF */}
          {activeTab === 'partitions' && (
            <div className="space-y-4">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                {t('choirs.harmonizedPartitions')}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {activeChoir.partitions.map(p => (
                  <div key={p.id} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                      {p.category}
                    </span>
                    <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">{p.title}</h4>
                    <p className="text-[11px] text-slate-500">{t('choirs.key')} <span className="font-bold text-amber-500">{p.key}</span> • {p.composer}</p>
                    <button
                      onClick={() => addToast(t('choirs.toast.partitionDownloaded').replace('{title}', p.title), 'success')}
                      className="w-full py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs hover:bg-slate-200 transition-all flex items-center justify-center gap-1.5"
                    >
                      <Download className="w-4 h-4 text-blue-900 dark:text-amber-400" /> {t('choirs.downloadPartition')}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: AUDIO PLAYER */}
          {activeTab === 'audio' && (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                {t('choirs.audioPlayer')}
              </h3>
              <div className="p-4 rounded-2xl bg-slate-900 text-white flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <button className="w-10 h-10 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center font-bold">
                    <Play className="w-5 h-5 fill-slate-950 ml-0.5" />
                  </button>
                  <div>
                    <h4 className="text-xs font-bold text-white">{t('choirs.rehearsalRecordingTitle')}</h4>
                    <p className="text-[10px] text-slate-400">{t('choirs.recordedOn')}</p>
                  </div>
                </div>
                <span className="text-xs font-mono text-amber-300">03:45 / 05:12</span>
              </div>
            </div>
          )}

          {/* TAB 4: SCHEDULE */}
          {activeTab === 'schedule' && (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                {t('choirs.rehearsalPlanning')}
              </h3>
              <p className="text-xs text-slate-500">
                {t('choirs.nextRehearsal')} <span className="font-bold text-amber-500">{new Date(activeChoir.nextRehearsal).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}</span>
              </p>
              <button
                onClick={() => addToast(t('choirs.toast.attendanceTaken'), 'success')}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs"
              >
                {t('choirs.takeAttendance')}
              </button>
            </div>
          )}

        </div>
      )}

      {/* Add Singer Modal */}
      {isAddSingerModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 space-y-4 border border-slate-200 dark:border-slate-800">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">{t('choirs.registerSinger')}</h3>
            <form onSubmit={handleAddSingerSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">{t('choirs.fullName')}</label>
                <input
                  type="text"
                  value={singerName}
                  onChange={e => setSingerName(e.target.value)}
                  placeholder="Jean-Luc Gnahoré"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">{t('choirs.voicePart')}</label>
                <select
                  value={vocalPart}
                  onChange={e => setVocalPart(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                >
                  <option value="Soprano">Soprano</option>
                  <option value="Alto">Alto</option>
                  <option value="Ténor">Ténor</option>
                  <option value="Basse">Basse</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">{t('choirs.phone')}</label>
                <input
                  type="tel"
                  value={singerPhone}
                  onChange={e => setSingerPhone(e.target.value)}
                  placeholder="+225 07 00 11 22"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                  required
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddSingerModalOpen(false)}
                  className="px-4 py-2 rounded-xl border text-xs font-bold"
                >
                  {t('choirs.cancel')}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-900 text-amber-400 font-bold text-xs"
                >
                  {t('choirs.registerToChoir')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
