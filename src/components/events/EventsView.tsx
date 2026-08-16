import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ChurchEvent } from '../../types';
import {
  Calendar,
  MapPin,
  Clock,
  Ticket,
  QrCode,
  Users,
  Plus,
  CheckCircle,
  Share2,
  Scan,
} from 'lucide-react';

export const EventsView: React.FC = () => {
  const { events, addEvent, addToast, t } = useApp();

  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [scannedTicketRef, setScannedTicketRef] = useState('');
  const [scanResult, setScanResult] = useState<'success' | 'invalid' | null>(null);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ChurchEvent['category']>('Croisade');
  const [location, setLocation] = useState('');
  const [startDate, setStartDate] = useState('');
  const [priceFCFA, setPriceFCFA] = useState(0);

  const handleSimulateScan = () => {
    if (!scannedTicketRef) return;
    if (scannedTicketRef.toLowerCase().includes('ecc')) {
      setScanResult('success');
      addToast(t('events.toast.ticketValid'), 'success');
    } else {
      setScanResult('invalid');
      addToast(t('events.toast.ticketInvalid'), 'error');
    }
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !location) return;

    addEvent({
      churchId: '',
      title,
      description: 'Grand rassemblement spirituel pour toute l\'assemblée et les invités.',
      category,
      startDate: startDate || new Date().toISOString().split('T')[0],
      endDate: startDate || new Date().toISOString().split('T')[0],
      location,
      speaker: 'Rév. Dr. Jean-Baptiste Kouassi',
      image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600',
      price: priceFCFA,
      currency: 'FCFA',
      registeredCount: 1,
      maxCapacity: 1000,
      status: 'À venir',
    });

    setIsCreateModalOpen(false);
    setTitle('');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold shadow-md">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 dark:text-white">
              {t('events.title')}
            </h1>
            <p className="text-xs text-slate-500">
              {t('events.subtitle')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsScannerOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-slate-900 text-amber-400 font-extrabold text-xs border border-amber-400/40 hover:bg-slate-950 transition-all flex items-center gap-2"
          >
            <Scan className="w-4 h-4 text-amber-400" />
            <span>{t('events.scanTicket')}</span>
          </button>
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-blue-900 text-white font-extrabold text-xs hover:bg-blue-950 transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>{t('events.createEvent')}</span>
          </button>
        </div>
      </div>

      {/* Events List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {events.map(evt => (
          <div key={evt.id} className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col justify-between">
            <div>
              <div className="relative h-44 overflow-hidden">
                <img src={evt.image} alt={evt.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black uppercase">
                  {evt.category}
                </span>
                <span className="absolute bottom-3 left-3 text-white font-bold text-xs flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" /> {evt.location}
                </span>
              </div>

              <div className="p-5 space-y-3">
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-tight">
                  {evt.title}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2">{evt.description}</p>
                <p className="text-xs font-semibold text-blue-900 dark:text-amber-400">
                  {t('events.mainSpeaker')} {evt.speaker}
                </p>

                <div className="pt-2 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800">
                  <span className="flex items-center gap-1 font-mono">
                    <Clock className="w-3.5 h-3.5 text-amber-500" /> {evt.startDate}
                  </span>
                  <span className="font-extrabold text-emerald-600">
                    {evt.price > 0 ? `${evt.price.toLocaleString('fr-FR')} FCFA` : t('events.freeEntry')}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">
                {t('events.registered')} <strong className="text-slate-900 dark:text-white">{evt.registeredCount} / {evt.maxCapacity}</strong>
              </span>
              <button
                onClick={() => addToast(t('events.toast.passReserved').replace('{title}', evt.title), 'success')}
                className="px-4 py-1.5 rounded-xl bg-blue-900 text-amber-400 font-bold hover:bg-blue-950 transition-all flex items-center gap-1"
              >
                <Ticket className="w-3.5 h-3.5" /> {t('events.bookTicket')}
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Ticket Scanner Modal Simulator */}
      {isScannerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 space-y-4 border border-slate-200 dark:border-slate-800">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                <Scan className="w-5 h-5 text-amber-500" /> {t('events.doorScannerTitle')}
              </h3>
              <button onClick={() => setIsScannerOpen(false)} className="text-xs font-bold text-slate-400">{t('events.close')}</button>
            </div>

            <p className="text-xs text-slate-500">
              {t('events.scanInstructions')}
            </p>

            <div className="space-y-3">
              <input
                type="text"
                value={scannedTicketRef}
                onChange={e => setScannedTicketRef(e.target.value)}
                placeholder={t('events.scanPlaceholder')}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-bold text-slate-900 dark:text-white"
              />
              <button
                onClick={handleSimulateScan}
                className="w-full py-3 rounded-xl bg-amber-500 text-slate-950 font-black text-xs hover:bg-amber-600 transition-all"
              >
                {t('events.validateTicket')}
              </button>
            </div>

            {scanResult === 'success' && (
              <div className="p-4 rounded-2xl bg-emerald-100 text-emerald-800 font-bold text-xs text-center border border-emerald-300">
                {t('events.ticketValidMsg')}
              </div>
            )}
            {scanResult === 'invalid' && (
              <div className="p-4 rounded-2xl bg-rose-100 text-rose-800 font-bold text-xs text-center border border-rose-300">
                {t('events.ticketInvalidMsg')}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Create Event Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 space-y-4 border border-slate-200 dark:border-slate-800">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">{t('events.createGathering')}</h3>
            <form onSubmit={handleCreateEvent} className="space-y-3">
              <div>
                <label className="block text-xs font-bold mb-1">{t('events.eventTitle')}</label>
                <input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="Grand Concert d'Adoration"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">{t('events.location')}</label>
                <input
                  type="text"
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                  placeholder="Grand Temple Cocody Abidjan"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold mb-1">{t('events.date')}</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={e => setStartDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">{t('events.passPrice')}</label>
                  <input
                    type="number"
                    value={priceFCFA}
                    onChange={e => setPriceFCFA(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 rounded-xl border text-xs font-bold"
                >
                  {t('events.cancel')}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-900 text-amber-400 font-bold text-xs"
                >
                  {t('events.publishEvent')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
