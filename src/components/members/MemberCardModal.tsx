import React from 'react';
import { useApp } from '../../context/AppContext';
import { Member, Church } from '../../types';
import { X, QrCode, Printer, Download, Phone, Mail, MapPin } from 'lucide-react';

interface Props {
  member: Member;
  church: Church;
  onClose: () => void;
}

export const MemberCardModal: React.FC<Props> = ({ member, church, onClose }) => {
  const { t, addToast } = useApp();
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6">
        
        {/* Modal Topbar */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <QrCode className="w-5 h-5 text-amber-500" />
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              {t('memberCard.title')}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable Digital Card (Visual Badge) */}
        <div
          id="digital-card"
          className="relative rounded-3xl bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white p-6 shadow-2xl border-2 border-amber-400/50 space-y-6 overflow-hidden"
        >
          {/* Subtle Background Pattern */}
          <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

          {/* Card Top Header */}
          <div className="flex items-center justify-between border-b border-amber-400/20 pb-4">
            <div className="flex items-center gap-3">
              <img
                src={church.logo}
                alt={church.name}
                className="w-10 h-10 rounded-full object-cover border border-amber-400"
              />
              <div>
                <h4 className="text-xs font-black text-white leading-tight">{church.name}</h4>
                <p className="text-[10px] text-amber-300 font-medium">{church.city}, {church.country}</p>
              </div>
            </div>
            <span className="text-[9px] font-black tracking-widest px-2 py-0.5 rounded bg-amber-400 text-slate-950 uppercase">
              {t('memberCard.officialMember')}
            </span>
          </div>

          {/* Member Details & Photo Grid */}
          <div className="grid grid-cols-3 gap-4 items-center">
            {/* Member Photo */}
            <div className="col-span-1 flex flex-col items-center">
              <img
                src={member.photo}
                alt={`${member.firstName} ${member.lastName}`}
                className="w-24 h-24 rounded-2xl object-cover border-2 border-amber-400 shadow-md"
              />
              <span className="mt-2 text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                {member.baptismStatus}
              </span>
            </div>

            {/* Member Info */}
            <div className="col-span-2 space-y-1.5">
              <p className="text-[10px] text-amber-300 uppercase tracking-wider font-bold">{t('memberCard.identity')}</p>
              <h3 className="text-lg font-black text-white leading-tight">
                {member.firstName} <span className="text-amber-400">{member.lastName}</span>
              </h3>
              <p className="text-xs text-slate-300 font-medium">{member.profession}</p>

              <div className="pt-2 text-[11px] text-slate-300 space-y-1">
                <p className="flex items-center gap-1.5">
                  <Phone className="w-3 h-3 text-amber-400" /> {member.phone}
                </p>
                <p className="flex items-center gap-1.5">
                  <Mail className="w-3 h-3 text-amber-400" /> {member.email}
                </p>
                <p className="flex items-center gap-1.5 truncate">
                  <MapPin className="w-3 h-3 text-amber-400 shrink-0" /> {member.group}
                </p>
              </div>
            </div>
          </div>

          {/* Card Footer with QR Code */}
          <div className="flex items-center justify-between border-t border-amber-400/20 pt-4">
            <div className="space-y-0.5">
              <p className="text-[9px] text-slate-400 font-mono">{t('memberCard.cardNumber')} {member.cardNumber}</p>
              <p className="text-[9px] text-slate-400 font-mono">{t('memberCard.joinedOn')} {member.joinDate}</p>
            </div>

            {/* Simulated QR Code Graphic */}
            <div className="bg-white p-2 rounded-xl shadow-md flex items-center gap-2">
              <div className="w-10 h-10 bg-slate-900 rounded flex items-center justify-center p-1">
                <QrCode className="w-8 h-8 text-amber-400" />
              </div>
              <div className="text-[8px] text-slate-900 font-bold font-mono">
                ECCLESIA360<br />SCAN OK
              </div>
            </div>
          </div>

        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            onClick={handlePrint}
            className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-xs hover:bg-slate-200 dark:hover:bg-slate-700 transition-all flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4 text-blue-900 dark:text-amber-400" />
            <span>{t('memberCard.print')}</span>
          </button>
          <button
            onClick={() => addToast(t('memberCard.pdfDownloaded'), 'success')}
            className="px-5 py-2.5 rounded-xl bg-blue-900 text-amber-400 font-extrabold text-xs hover:bg-blue-950 transition-all flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            <span>{t('memberCard.downloadPdf')}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
