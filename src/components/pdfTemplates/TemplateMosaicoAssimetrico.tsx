import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { ReportData, PhotoItem } from '../../types';
import { SmartPhotoFrame } from '../SmartPhotoFrame';
import { shouldShowStats } from '../../lib/defaults';
import { getSectionTitle } from '../../lib/translationHelper';

interface Props {
  data: ReportData;
  isEditingLayout?: boolean;
  onUpdatePhoto?: (updatedPhoto: PhotoItem) => void;
}

export const TemplateMosaicoAssimetrico: React.FC<Props> = ({
  data,
  isEditingLayout = false,
  onUpdatePhoto,
}) => {
  const {
    title,
    subtitle,
    missionaryName,
    location,
    month,
    year,
    overview,
    evangelismText,
    discipleshipText,
    childrenMinistryText,
    testimoniesText,
    prayerRequests,
    pixKey,
    pixName,
    contactEmail,
    contactPhone,
    socialInstagram,
    primaryColor,
    secondaryColor,
    photos = [],
    stats = {},
  } = data;

  const p1 = photos[0] || { id: 'p1', url: data.coverPhotoUrl || 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1200&auto=format&fit=crop' };
  const p2 = photos[1];
  const p3 = photos[2];
  const p4 = photos[3];
  const p5 = photos[4];

  return (
    <div className="w-[800px] h-[1131px] bg-slate-900 text-slate-100 font-sans p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden text-[12px] leading-relaxed select-none">
      {/* Background Accent Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-30 pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex justify-between items-end border-b border-slate-700 pb-3 mb-4">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-amber-400 uppercase block">
            {getSectionTitle('MOSAICO EDITORIAL VISUAL', data)}
          </span>
          <h2 className="text-xl font-bold font-serif text-white">{title}</h2>
          <p className="text-xs text-slate-400">{missionaryName} • {location}</p>
        </div>
        <div className="text-right">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500 text-slate-950 font-mono">
            {month} {year}
          </span>
        </div>
      </div>

      {/* Asymmetric Photo Grid Section */}
      <div className="relative z-10 grid grid-cols-12 gap-3 mb-4 h-[320px]">
        {/* Main Large Photo */}
        <div className="col-span-7 h-full rounded-2xl overflow-hidden border border-slate-700 relative shadow-xl bg-slate-800">
          <SmartPhotoFrame
            photo={p1}
            isEditingLayout={isEditingLayout}
            onUpdatePhoto={onUpdatePhoto}
            photoLabel={getSectionTitle('Foto Principal', data)}
            className="w-full h-full"
          />
          {p1?.caption && !isEditingLayout && (
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-3 text-white">
              <p className="text-[11px] font-medium">{p1.caption}</p>
            </div>
          )}
        </div>

        {/* Right Stack (2 Photos) */}
        <div className="col-span-5 grid grid-rows-2 gap-3 h-full">
          <div className="rounded-xl overflow-hidden border border-slate-700 relative bg-slate-800">
            {p2 ? (
              <SmartPhotoFrame
                photo={p2}
                isEditingLayout={isEditingLayout}
                onUpdatePhoto={onUpdatePhoto}
                photoLabel={getSectionTitle('Imagem Secundária', data)}
                className="w-full h-full"
              />
            ) : (
              <div className="flex items-center justify-center text-slate-500 text-xs italic h-full">Sem Imagem</div>
            )}
          </div>
          <div className="rounded-xl overflow-hidden border border-slate-700 relative bg-slate-800">
            {p3 ? (
              <SmartPhotoFrame
                photo={p3}
                isEditingLayout={isEditingLayout}
                onUpdatePhoto={onUpdatePhoto}
                photoLabel="Foto 3"
                className="w-full h-full"
              />
            ) : (
              <div className="flex items-center justify-center text-slate-500 text-xs italic h-full">Sem Imagem</div>
            )}
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      {shouldShowStats(data) && (
        <div className="relative z-10 grid grid-cols-4 gap-3 mb-4">
          {[
            { label: getSectionTitle('Conversões', data), val: stats.soulsSaved || 0, color: 'border-amber-500/40 text-amber-400' },
            { label: getSectionTitle('Evangelizados', data), val: stats.peopleEvangelized || 0, color: 'border-blue-500/40 text-blue-400' },
            { label: getSectionTitle('Discipulados', data), val: stats.groupsStarted || 0, color: 'border-emerald-500/40 text-emerald-400' },
            { label: getSectionTitle('Crianças', data), val: stats.childrenReached || 0, color: 'border-rose-500/40 text-rose-400' },
          ].map((s, idx) => (
            <div key={idx} className={`bg-slate-800/80 border p-2.5 rounded-xl text-center shadow-md ${s.color}`}>
              <span className="text-lg font-bold font-mono block">{s.val}</span>
              <span className="text-[9px] uppercase tracking-wider text-slate-400 block">{s.label}</span>
            </div>
          ))}
        </div>
      )}

      {/* Content Columns */}
      <div className="relative z-10 grid grid-cols-12 gap-5 flex-1 overflow-hidden mb-4">
        <div className="col-span-7 space-y-3">
          <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/80">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2 border-b border-slate-700 pb-1">
              {getSectionTitle('Panorama do Campo Missionário', data)}
            </h3>
            <p className="text-slate-300 text-justify leading-relaxed text-[11.5px]">{overview}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {evangelismText && (
              <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-700/50">
                <h4 className="font-bold text-amber-300 text-[11px] mb-1">{getSectionTitle('Evangelismo', data)}</h4>
                <p className="text-slate-400 text-[10.5px]">{evangelismText}</p>
              </div>
            )}
            {discipleshipText && (
              <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-700/50">
                <h4 className="font-bold text-amber-300 text-[11px] mb-1">{getSectionTitle('Discipulado', data)}</h4>
                <p className="text-slate-400 text-[10.5px]">{discipleshipText}</p>
              </div>
            )}
          </div>
        </div>

        <div className="col-span-5 space-y-3">
          {testimoniesText && (
            <div className="bg-amber-500/10 border border-amber-500/30 p-3.5 rounded-2xl text-amber-200 italic">
              <span className="text-[10px] font-bold uppercase font-mono block text-amber-400 not-italic mb-1">
                {getSectionTitle('Relato de Vida', data)}
              </span>
              “{testimoniesText}”
            </div>
          )}

          {/* Additional Photos Mosaic */}
          <div className="grid grid-cols-2 gap-2 h-24">
            <div className="rounded-xl overflow-hidden border border-slate-700 relative bg-slate-800">
              {p4 && (
                <SmartPhotoFrame
                  photo={p4}
                  isEditingLayout={isEditingLayout}
                  onUpdatePhoto={onUpdatePhoto}
                  photoLabel="Foto 4"
                  className="w-full h-full"
                />
              )}
            </div>
            <div className="rounded-xl overflow-hidden border border-slate-700 relative bg-slate-800">
              {p5 && (
                <SmartPhotoFrame
                  photo={p5}
                  isEditingLayout={isEditingLayout}
                  onUpdatePhoto={onUpdatePhoto}
                  photoLabel="Foto 5"
                  className="w-full h-full"
                />
              )}
            </div>
          </div>

          {prayerRequests && (
            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700 text-[10.5px]">
              <h4 className="font-bold text-slate-200 uppercase mb-1">{getSectionTitle('Motivos de Oração', data)}</h4>
              <p className="text-slate-400 whitespace-pre-line">{prayerRequests}</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 border-t border-slate-800 pt-3 flex items-center justify-between text-slate-400 text-[10px] bg-slate-950 -mx-8 -mb-8 p-4">
        {pixKey && (
          <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-lg border border-slate-800">
            <QRCodeSVG value={pixKey} size={36} bgColor="#0f172a" fgColor="#f59e0b" />
            <div>
              <span className="text-amber-400 font-bold block text-[9px] uppercase">{getSectionTitle('PIX DE OFERTA', data)}</span>
              <span className="text-white font-mono text-[10px]">{pixKey}</span>
            </div>
          </div>
        )}
        <div className="text-right">
          <p className="text-white font-bold">{missionaryName}</p>
          <p>{contactEmail} • {contactPhone}</p>
          <p className="text-amber-400 font-mono">{socialInstagram}</p>
        </div>
      </div>
    </div>
  );
};
