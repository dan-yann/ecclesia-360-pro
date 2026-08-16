import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Member } from '../../types';
import { MemberCardModal } from './MemberCardModal';
import { AddMemberModal } from './AddMemberModal';
import {
  Users,
  Search,
  UserPlus,
  QrCode,
  FileSpreadsheet,
  Upload,
  Phone,
  Mail,
} from 'lucide-react';

export const MembersView: React.FC = () => {
  const { members, activeChurch, addToast, t } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Actif' | 'Visiteur' | 'Baptisé'>('All');
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);

  const filteredMembers = members.filter(m => {
    const matchesSearch =
      m.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.phone.includes(searchQuery) ||
      m.profession.toLowerCase().includes(searchQuery.toLowerCase());

    if (statusFilter === 'All') return matchesSearch;
    if (statusFilter === 'Baptisé') return matchesSearch && m.baptismStatus === 'Baptisé';
    return matchesSearch && m.status === statusFilter;
  });

  const handleExportExcel = () => {
    addToast(t('members.toast.exportDone'), 'success');
  };

  return (
    <div className="space-y-6 animate-fade-in">

      {/* View Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-900 text-amber-400 flex items-center justify-center font-bold shadow-md">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black text-slate-900 dark:text-white">
                {t('members.title')}
              </h1>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-900 text-amber-400">
                {members.length} {t('members.registered')}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              {activeChurch.name} • {t('members.dbSubtitle')}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setIsImportModalOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-xs hover:bg-slate-200 dark:hover:bg-slate-700 transition-all flex items-center gap-1.5"
          >
            <Upload className="w-4 h-4 text-emerald-500" />
            <span>{t('members.importExcel')}</span>
          </button>
          <button
            onClick={handleExportExcel}
            className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-xs hover:bg-slate-200 dark:hover:bg-slate-700 transition-all flex items-center gap-1.5"
          >
            <FileSpreadsheet className="w-4 h-4 text-blue-600" />
            <span>{t('members.exportExcel')}</span>
          </button>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-900 to-blue-800 hover:from-blue-950 hover:to-blue-900 text-amber-400 font-extrabold text-xs shadow-md transition-all flex items-center gap-2"
          >
            <UserPlus className="w-4 h-4" />
            <span>{t('members.addMember')}</span>
          </button>
        </div>
      </div>

      {/* Search & Filters Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">

        {/* Search Input */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder={t('members.searchPlaceholder')}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-amber-500 outline-none"
          />
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {(['All', 'Actif', 'Visiteur', 'Baptisé'] as const).map(f => (
            <button
              key={f}
              onClick={() => setStatusFilter(f)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition-all whitespace-nowrap ${
                statusFilter === f
                  ? 'bg-blue-900 text-amber-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {f === 'All' ? t('members.allMembers') : f}
            </button>
          ))}
        </div>

      </div>

      {/* Members Table */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-4">{t('members.colMemberPhoto')}</th>
                <th className="p-4">{t('members.colProfessionContact')}</th>
                <th className="p-4">{t('members.colBaptismCivil')}</th>
                <th className="p-4">{t('members.colCellGroup')}</th>
                <th className="p-4 text-center">{t('members.colCardQr')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredMembers.map(m => (
                <tr key={m.id} className="hover:bg-blue-50/50 dark:hover:bg-slate-800/50 transition-colors">

                  {/* Member & Photo */}
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={m.photo}
                        alt={`${m.firstName} ${m.lastName}`}
                        className="w-10 h-10 rounded-full object-cover border-2 border-amber-400/60"
                      />
                      <div>
                        <p className="font-extrabold text-slate-900 dark:text-white text-sm">
                          {m.firstName} {m.lastName}
                        </p>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          m.gender === 'M' ? 'bg-blue-100 text-blue-700' : 'bg-pink-100 text-pink-700'
                        }`}>
                          {m.gender === 'M' ? t('members.male') : t('members.female')}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Profession & Contact */}
                  <td className="p-4 space-y-0.5">
                    <p className="font-bold text-slate-800 dark:text-slate-200">{m.profession}</p>
                    <p className="text-slate-500 flex items-center gap-1 text-[11px]">
                      <Phone className="w-3 h-3 text-amber-500" /> {m.phone}
                    </p>
                    <p className="text-slate-400 flex items-center gap-1 text-[11px]">
                      <Mail className="w-3 h-3 text-slate-400" /> {m.email}
                    </p>
                  </td>

                  {/* Baptême & État Civil */}
                  <td className="p-4 space-y-1">
                    <span className={`inline-block px-2 py-0.5 text-[10px] font-bold rounded-full ${
                      m.baptismStatus === 'Baptisé'
                        ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30'
                        : 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400'
                    }`}>
                      {m.baptismStatus}
                    </span>
                    <p className="text-[11px] text-slate-500">{m.maritalStatus}</p>
                  </td>

                  {/* Cell Group */}
                  <td className="p-4">
                    <p className="font-semibold text-slate-800 dark:text-slate-200">{m.group}</p>
                    <p className="text-[10px] text-slate-400">{t('members.joinedOn')} {m.joinDate}</p>
                  </td>

                  {/* QR Card Action */}
                  <td className="p-4 text-center">
                    <button
                      onClick={() => setSelectedMember(m)}
                      className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-blue-900 to-blue-800 hover:from-blue-950 hover:to-blue-900 text-amber-400 font-bold text-xs shadow transition-all inline-flex items-center gap-1.5"
                    >
                      <QrCode className="w-3.5 h-3.5" />
                      <span>{t('members.qrCard')}</span>
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Member Digital Card Modal */}
      {selectedMember && (
        <MemberCardModal
          member={selectedMember}
          church={activeChurch}
          onClose={() => setSelectedMember(null)}
        />
      )}

      {/* Add Member Modal */}
      {isAddModalOpen && (
        <AddMemberModal onClose={() => setIsAddModalOpen(false)} />
      )}

      {/* Import Excel Modal Simulator */}
      {isImportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 space-y-4 border border-slate-200 dark:border-slate-800">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Upload className="w-5 h-5 text-emerald-500" /> {t('members.importModalTitle')}
            </h3>
            <p className="text-xs text-slate-500">
              {t('members.importModalDesc')}
            </p>
            <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-8 text-center bg-slate-50 dark:bg-slate-800/50 hover:border-amber-500 transition-colors cursor-pointer">
              <FileSpreadsheet className="w-10 h-10 text-amber-500 mx-auto mb-2" />
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {t('members.dropFileHere')}
              </p>
              <p className="text-[10px] text-slate-400 mt-1">{t('members.columnsHint')}</p>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setIsImportModalOpen(false)}
                className="px-4 py-2 rounded-xl border text-xs font-bold"
              >
                {t('members.close')}
              </button>
              <button
                onClick={() => {
                  addToast(t('members.toast.importDone'), 'success');
                  setIsImportModalOpen(false);
                }}
                className="px-5 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs"
              >
                {t('members.startImport')}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
