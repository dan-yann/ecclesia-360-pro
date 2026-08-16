import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Tv,
  Radio,
  MessageSquare,
  Send,
  Download,
  Share2,
  ThumbsUp,
  Heart,
  Volume2,
  Users,
  Play,
  Sparkles,
} from 'lucide-react';

export const StreamingView: React.FC = () => {
  const { activeChurch, addToast, t } = useApp();

  const [streamMode, setStreamMode] = useState<'video' | 'radio'>('video');
  const [chatMessage, setChatMessage] = useState('');
  const [chatList, setChatList] = useState([
    { id: '1', author: 'Sœur Marie-José (Abidjan)', text: 'Amen ! Gloire au Seigneur pour ce puissant message !', time: '10:14' },
    { id: '2', author: 'Frère Patrick (Paris, France)', text: 'Nous suivons la réunion en famille depuis la France. Soyez bénis !', time: '10:16' },
    { id: '3', author: 'Diacre Stéphane (Douala)', text: 'Que l\'Esprit de Dieu touche les cœurs ce matin.', time: '10:18' },
  ]);

  const [likesCount, setLikesCount] = useState(142);
  const [viewersCount] = useState(650);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    setChatList([
      ...chatList,
      {
        id: Date.now().toString(),
        author: 'Vous (Fidèle)',
        text: chatMessage,
        time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setChatMessage('');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-600 to-amber-500 text-white flex items-center justify-center font-bold shadow-md">
            <Tv className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black text-slate-900 dark:text-white">
                {t('streaming.title')}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-rose-500 text-white font-extrabold text-[10px] animate-pulse">
                {t('streaming.liveHdBadge')}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              {t('streaming.subtitle')}
            </p>
          </div>
        </div>

        {/* Video / Radio Switcher */}
        <div className="inline-flex items-center gap-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
          <button
            onClick={() => setStreamMode('video')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
              streamMode === 'video' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Tv className="w-4 h-4" /> {t('streaming.videoHd')}
          </button>
          <button
            onClick={() => setStreamMode('radio')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
              streamMode === 'radio' ? 'bg-amber-500 text-slate-950 shadow-sm' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Radio className="w-4 h-4" /> {t('streaming.webRadio')}
          </button>
        </div>
      </div>

      {/* Main Stream Player & Chat Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Stream Player Canvas (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          
          <div className="relative rounded-3xl bg-slate-950 border border-slate-800 overflow-hidden shadow-2xl group">
            
            {streamMode === 'video' ? (
              <div className="relative aspect-video flex flex-col items-center justify-center bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 text-white p-6">
                
                {/* Simulated Church Altar Video Background */}
                <img
                  src="https://images.unsplash.com/photo-1548625149-fc4a29cf7092?w=1200"
                  alt="Live Cult Stream"
                  className="absolute inset-0 w-full h-full object-cover opacity-35"
                />

                <div className="relative z-10 text-center space-y-3">
                  <span className="px-3 py-1 rounded-full bg-rose-600 text-white text-xs font-black uppercase tracking-widest shadow-lg inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                    {t('streaming.liveFrom')} {activeChurch.city.toUpperCase()}
                  </span>

                  <h2 className="text-xl sm:text-2xl font-black text-white drop-shadow-md">
                    {t('streaming.sermonTitle')}
                  </h2>

                  <p className="text-xs text-amber-300 font-semibold drop-shadow">
                    {t('streaming.preacher')} {activeChurch.pastorName}
                  </p>
                </div>

                {/* Player Overlay Controls */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs z-20 bg-slate-950/70 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/10">
                  <div className="flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full bg-rose-500 animate-pulse" />
                    <span className="font-bold flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-amber-400" /> {viewersCount} {t('streaming.viewersOnline')}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setLikesCount(l => l + 1)}
                      className="px-3 py-1 rounded-xl bg-amber-500/20 text-amber-300 font-bold hover:bg-amber-500/40 transition-colors flex items-center gap-1"
                    >
                      <Heart className="w-3.5 h-3.5 fill-amber-300" /> {likesCount} {t('streaming.like')}
                    </button>
                    <button
                      onClick={() => addToast(t('streaming.toast.linkCopied'), 'success')}
                      className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>
            ) : (
              /* RADIO AUDIO MODE */
              <div className="aspect-video flex flex-col items-center justify-center bg-gradient-to-br from-amber-950 via-slate-950 to-blue-950 text-white p-8 text-center space-y-4">
                <Radio className="w-16 h-16 text-amber-400 animate-pulse" />
                <h3 className="text-xl font-black text-white">{t('streaming.webRadioTitle')}</h3>
                <p className="text-xs text-slate-300 max-w-sm">
                  {t('streaming.webRadioDesc')}
                </p>
                <div className="flex items-center gap-2">
                  <Volume2 className="w-5 h-5 text-amber-400" />
                  <div className="w-48 h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div className="w-3/4 h-full bg-amber-400" />
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Past Sermons Mediatheque */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              {t('streaming.archivesTitle')}
            </h3>
            <div className="space-y-3">
              {[
                { title: 'La Puissance du Pardon dans la Famille', date: 'Dimanche 20 Juillet', duration: '48 min', pastor: 'Rév. Dr. Jean Kouassi' },
                { title: 'Bâtir sur le Roc : La Gestion Financière Biblique', date: 'Dimanche 13 Juillet', duration: '52 min', pastor: 'Pasteur Marc Mbida' },
              ].map((sermon, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-900 text-amber-400 flex items-center justify-center font-bold">
                      <Play className="w-4 h-4 fill-amber-400" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">{sermon.title}</h4>
                      <p className="text-[10px] text-slate-400">{sermon.pastor} • {sermon.date} ({sermon.duration})</p>
                    </div>
                  </div>
                  <button
                    onClick={() => addToast(t('streaming.toast.downloadStarted').replace('{title}', sermon.title), 'info')}
                    className="p-2 rounded-xl bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:text-amber-500 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Live Interactive Chat (1 col) */}
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between h-[600px] overflow-hidden">
          
          <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <h3 className="text-xs font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-amber-500" /> {t('streaming.liveChatTitle')}
            </h3>
            <span className="text-[10px] text-emerald-500 font-bold">{t('streaming.moderated')}</span>
          </div>

          {/* Chat Messages Stream */}
          <div className="p-4 space-y-3 overflow-y-auto flex-1 text-xs">
            {chatList.map(msg => (
              <div key={msg.id} className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 space-y-1">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="font-bold text-blue-900 dark:text-amber-400">{msg.author}</span>
                  <span className="text-slate-400">{msg.time}</span>
                </div>
                <p className="text-slate-700 dark:text-slate-200 leading-snug">{msg.text}</p>
              </div>
            ))}
          </div>

          {/* Input Form */}
          <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 bg-slate-50 dark:bg-slate-800/40">
            <input
              type="text"
              value={chatMessage}
              onChange={e => setChatMessage(e.target.value)}
              placeholder={t('streaming.chatPlaceholder')}
              className="flex-1 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-amber-500 outline-none"
            />
            <button
              type="submit"
              className="p-2 rounded-xl bg-blue-900 text-amber-400 hover:bg-blue-950 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>

      </div>

    </div>
  );
};
