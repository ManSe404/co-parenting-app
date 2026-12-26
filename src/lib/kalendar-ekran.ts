// What the calendar screen works out before it draws: which days a view shows, its
// title, where "back" and "forward" lead, which requests wait for whom, and the
// labels and colours of a parent. Pure: no DOM, no storage, no clock of its own.

import { type PrimopredajaDana, VRSTE_DOGADJAJA, danUNedelji } from './dogadjaji';
import { plusDana, uDan } from './domen';
import { danDugo, datumKratko, kada, mesecGodina } from './format';
import { type Boravak, type Primopredaja, type Segment, type ZahtevKalendara, daniZahteva, efektivno, segmentiDana } from './kalendar';
import { prelazak, roditeljPoId } from './kalendar-opis';
import { hhmm } from './kalendar-prikaz';
import type { Podaci, Stavka } from './tipovi';

export type Prikaz = 'dan' | 'nedelja' | 'mesec' | 'raspored';

/** How many days the schedule view lists. */
export const RASPORED_DANA = 14;

/** Column headers of the month grid; weeks start on Monday. */
export const DANI = ['pon', 'uto', 'sre', 'čet', 'pet', 'sub', 'ned'];

/** A handover picked in the time grid: the day and the handover itself. */
export interface IzborPrelaska {
  datum: string;
  pp: PrimopredajaDana;
}

/** The view remembered on this device; anything unknown is the week. */
export function prikazIzZapisa(v: string | null): Prikaz {
  return v === 'dan' || v === 'mesec' || v === 'raspored' ? v : 'nedelja';
}

/** The days the time grid shows: one, three on a phone, or the week from Monday. */
export function daniPrikaza(prikaz: Prikaz, fokus: string, uski: boolean): string[] {
  if (prikaz === 'dan') return [fokus];
  if (uski) return [0, 1, 2].map((i) => plusDana(fokus, i));
  return Array.from({ length: 7 }, (_, i) => plusDana(plusDana(fokus, -danUNedelji(fokus)), i));
}

export function naslovPrikaza(prikaz: Prikaz, fokus: string, dani: string[]): string {
  if (prikaz === 'mesec') return mesecGodina(uDan(fokus).getFullYear(), uDan(fokus).getMonth());
  if (prikaz === 'raspored') return `${datumKratko(fokus)} → ${datumKratko(plusDana(fokus, RASPORED_DANA - 1))}`;
  if (prikaz === 'dan') {
    const t = danDugo(fokus);
    return t.charAt(0).toUpperCase() + t.slice(1);
  }
  return `${datumKratko(dani[0])} – ${datumKratko(dani[dani.length - 1])}`;
}

/** Where "back" (n = -1) and "forward" (n = 1) lead in each view. */
export function pomeriFokus(prikaz: Prikaz, fokus: string, n: number, uski: boolean): string {
  if (prikaz === 'mesec') {
    const d = new Date(uDan(fokus).getFullYear(), uDan(fokus).getMonth() + n, 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`;
  }
  if (prikaz === 'raspored') return plusDana(fokus, n * RASPORED_DANA);
  if (prikaz === 'dan') return plusDana(fokus, n);
  return plusDana(fokus, n * (uski ? 3 : 7));
}

/** Whether today is on the screen, so the "Danas" button can show as active. */
export function vidiDanas(prikaz: Prikaz, fokus: string, dani: string[], danas: string, sada: Date): boolean {
  if (prikaz === 'mesec') return uDan(fokus).getFullYear() === sada.getFullYear() && uDan(fokus).getMonth() === sada.getMonth();
  return dani.includes(danas) || (prikaz === 'raspored' && fokus <= danas && danas < plusDana(fokus, RASPORED_DANA));
}

/** The requests still waiting, split by who has to answer. */
export function zahteviNaCekanju(p: Podaci): { cekaju: ZahtevKalendara[]; naTebi: ZahtevKalendara[]; tvoji: ZahtevKalendara[] } {
  const cekaju = p.zahtevi.filter((z) => z.stanje === 'ceka');
  return {
    cekaju,
    naTebi: cekaju.filter((z) => z.predlozio !== p.ja.id),
    tvoji: cekaju.filter((z) => z.predlozio === p.ja.id),
  };
}

/** The last answered requests, newest first. */
export function istorijaZahteva(zahtevi: ZahtevKalendara[], najvise = 8): ZahtevKalendara[] {
  return zahtevi
    .filter((z) => z.stanje !== 'ceka')
    .sort((a, b) => (b.reseno ?? '').localeCompare(a.reseno ?? ''))
    .slice(0, najvise);
}

/** Every day a waiting request touches. */
export function daniNaCekanju(p: Podaci, cekaju: ZahtevKalendara[]): Set<string> {
  const s = new Set<string>();
  for (const z of cekaju) for (const d of daniZahteva(z, p.boravci, p.dogadjaji)) s.add(d);
  return s;
}

export function zahteviDana(p: Podaci, cekaju: ZahtevKalendara[], datum: string): ZahtevKalendara[] {
  return cekaju.filter((z) => daniZahteva(z, p.boravci, p.dogadjaji).has(datum));
}

/** Items with a date, by that date, in the order they came. */
export function stavkePoDanu(stavke: Stavka[]): Map<string, Stavka[]> {
  const m = new Map<string, Stavka[]>();
  for (const s of stavke) if (s.datum) m.set(s.datum, [...(m.get(s.datum) ?? []), s]);
  return m;
}

/** The segments of one day, each with the confirmed stay behind it. */
export function segmentiSaBoravkom(datum: string, boravci: Boravak[]): (Segment & { boravak: Boravak | null })[] {
  return segmentiDana(datum, boravci).map((s) => ({
    ...s,
    boravak: s.kod ? efektivno(boravci, `${datum}T${hhmm(s.od)}`) : null,
  }));
}

/** One cell of the month grid: its segments, who has most of the day, and the first handover. */
export function celijaMeseca(datum: string, boravci: Boravak[]): { seg: Segment[]; glavni: Segment | undefined; primopredaja: Segment | undefined } {
  const seg = segmentiDana(datum, boravci);
  const glavni = [...seg].sort((a, b) => b.do - b.od - (a.do - a.od))[0];
  const primopredaja = seg.length > 1 ? seg.slice(1).find((s) => s.kod !== null) : undefined;
  return { seg, glavni, primopredaja };
}

/** The next handover in the child's terms: "Danas u 15:00 ide kod tate · ti preuzimaš." */
export function sledecaTekst(p: Podaci, sledeca: Primopredaja | null, sada: Date): string {
  if (!sledeca) return '';
  const { kada: k, ka } = sledeca;
  if (!ka) return `Od ${kada(k, sada)} dalje nije upisano kod koga je.`;
  const t = prelazak(p, ka);
  const kad = kada(k, sada);
  return `${kad.charAt(0).toUpperCase()}${kad.slice(1)} ${t.naslov.toLocaleLowerCase('sr')} · ${t.ko}.`;
}

/** A parent's calendar colour as a CSS value; transparent when nobody is entered. */
export function bojaRoditelja(p: Podaci, kod: string | null): string {
  const r = roditeljPoId(p, kod);
  return r ? `var(--${r.boja})` : 'transparent';
}

export function bojaVrste(v: string): string {
  return VRSTE_DOGADJAJA.find((x) => x.kljuc === v)?.boja ?? 'var(--text-faint)';
}

/** "kod …": the parent in the genitive. */
export function genitivRoditelja(p: Podaci, kod: string | null): string {
  return roditeljPoId(p, kod)?.oznakaGenitiv ?? 'nikoga upisanog';
}

export function oznakaRoditelja(p: Podaci, kod: string | null): string {
  return roditeljPoId(p, kod)?.oznaka ?? '?';
}

/** The mark and the word for each state in the history of changes. */
export const STANJE_ISTORIJE = {
  prihvacen: { znak: '✓', tekst: 'prihvaćeno' },
  odbijen: { znak: '✕', tekst: 'odbijeno' },
  povucen: { znak: '↩', tekst: 'povučeno' },
  ceka: { znak: '…', tekst: 'čeka' },
};
