import { describe, expect, it } from 'vitest';
import type { Boravak, ZahtevKalendara } from './kalendar';
import {
  RASPORED_DANA,
  STANJE_ISTORIJE,
  bojaRoditelja,
  bojaVrste,
  celijaMeseca,
  daniNaCekanju,
  daniPrikaza,
  genitivRoditelja,
  istorijaZahteva,
  naslovPrikaza,
  oznakaRoditelja,
  pomeriFokus,
  prikazIzZapisa,
  segmentiSaBoravkom,
  sledecaTekst,
  stavkePoDanu,
  vidiDanas,
  zahteviDana,
  zahteviNaCekanju,
} from './kalendar-ekran';
import { VRSTE_DOGADJAJA } from './dogadjaji';
import type { Podaci, Roditelj, Stavka } from './tipovi';

const T = '2026-11-04T10:00:00.000Z';
const TATA: Roditelj = { id: 'tata', oznaka: 'Tata', oznakaAkuzativ: 'tatu', oznakaGenitiv: 'tate', boja: 'bio', poslednjaPoseta: null };
const MAMA: Roditelj = { id: 'mama', oznaka: 'Mama', oznakaAkuzativ: 'mamu', oznakaGenitiv: 'mame', boja: 'ai', poslednjaPoseta: null };

function b(id: string, kod: string, od: string, doT: string, vrsta: Boravak['vrsta'] = 'redovno'): Boravak {
  return { id, vrsta, kod, od, do: doT, napomena: '', kreirano: T };
}

// Mama Mon 08:00 → Wed 15:00, Tata Wed 15:00 → Thu 08:00, Mama Thu 08:00 → Mon 08:00.
const RASPORED: Boravak[] = [
  b('r1', 'mama', '2026-11-02T08:00', '2026-11-04T15:00'),
  b('r2', 'tata', '2026-11-04T15:00', '2026-11-05T08:00'),
  b('r3', 'mama', '2026-11-05T08:00', '2026-11-09T08:00'),
];

function z(id: string, predlozio: string, stanje: ZahtevKalendara['stanje'], dan: string, reseno: string | null = null): ZahtevKalendara {
  return {
    id,
    predmet: 'boravak',
    vrsta: 'dodaj',
    boravakId: null,
    boravci: [{ vrsta: 'izuzetak', kod: predlozio, od: `${dan}T10:00`, do: `${dan}T18:00`, napomena: '' }],
    dogadjajId: null,
    dogadjaj: null,
    jednom: null,
    poruka: '',
    predlozio,
    stanje,
    razlog: null,
    kreirano: T,
    reseno,
    resio: null,
  } as ZahtevKalendara;
}

function podaci(p: Partial<Podaci> = {}): Podaci {
  return {
    ja: TATA,
    drugi: MAMA,
    dete: { ime: 'Dete' },
    oblasti: [],
    stavke: [],
    unosi: [],
    boravci: RASPORED,
    dogadjaji: [],
    zahtevi: [],
    karton: [],
    izmeneKartona: [],
    rasporedCasova: null,
    videoOd: null,
    ...p,
  } as Podaci;
}

describe('prikaz', () => {
  it('pamti samo poznate prikaze, inače nedelja', () => {
    expect(prikazIzZapisa('dan')).toBe('dan');
    expect(prikazIzZapisa('mesec')).toBe('mesec');
    expect(prikazIzZapisa('raspored')).toBe('raspored');
    expect(prikazIzZapisa('nedelja')).toBe('nedelja');
    expect(prikazIzZapisa(null)).toBe('nedelja');
    expect(prikazIzZapisa('godina')).toBe('nedelja');
  });

  it('dan je jedan dan, telefon tri od fokusa, inače nedelja od ponedeljka', () => {
    // 2026-11-04 is a Wednesday.
    expect(daniPrikaza('dan', '2026-11-04', false)).toEqual(['2026-11-04']);
    expect(daniPrikaza('dan', '2026-11-04', true)).toEqual(['2026-11-04']);
    expect(daniPrikaza('nedelja', '2026-11-04', true)).toEqual(['2026-11-04', '2026-11-05', '2026-11-06']);
    expect(daniPrikaza('nedelja', '2026-11-04', false)).toEqual([
      '2026-11-02',
      '2026-11-03',
      '2026-11-04',
      '2026-11-05',
      '2026-11-06',
      '2026-11-07',
      '2026-11-08',
    ]);
  });

  it('naslov prati prikaz', () => {
    expect(naslovPrikaza('mesec', '2026-11-04', [])).toMatch(/^novembar 2026/);
    const dan = naslovPrikaza('dan', '2026-11-04', ['2026-11-04']);
    expect(dan.charAt(0)).toBe('S');
    expect(dan.toLocaleLowerCase('sr')).toContain('sreda');
    const nedelja = daniPrikaza('nedelja', '2026-11-04', false);
    expect(naslovPrikaza('nedelja', '2026-11-04', nedelja)).toMatch(/2\. nov.* – .*8\. nov/);
    expect(naslovPrikaza('raspored', '2026-11-04', nedelja)).toMatch(/4\. nov.* → .*17\. nov/);
  });

  it('strelice pomeraju za mesec, raspored, dan, nedelju ili tri dana', () => {
    expect(pomeriFokus('mesec', '2026-12-16', 1, false)).toBe('2027-01-01');
    expect(pomeriFokus('mesec', '2026-01-31', -1, false)).toBe('2025-12-01');
    expect(pomeriFokus('raspored', '2026-11-04', 1, false)).toBe('2026-11-18');
    expect(pomeriFokus('raspored', '2026-11-04', -1, true)).toBe('2026-10-21');
    expect(pomeriFokus('dan', '2026-11-30', 1, false)).toBe('2026-12-01');
    expect(pomeriFokus('nedelja', '2026-11-04', 1, false)).toBe('2026-11-11');
    expect(pomeriFokus('nedelja', '2026-11-04', -1, true)).toBe('2026-11-01');
    expect(RASPORED_DANA).toBe(14);
  });

  it('zna da li je danas na ekranu', () => {
    const sada = new Date(2026, 10, 4, 10, 0);
    expect(vidiDanas('mesec', '2026-11-20', [], '2026-11-04', sada)).toBe(true);
    expect(vidiDanas('mesec', '2026-12-01', [], '2026-11-04', sada)).toBe(false);
    expect(vidiDanas('nedelja', '2026-11-04', daniPrikaza('nedelja', '2026-11-04', false), '2026-11-04', sada)).toBe(true);
    expect(vidiDanas('nedelja', '2026-11-11', daniPrikaza('nedelja', '2026-11-11', false), '2026-11-04', sada)).toBe(false);
    expect(vidiDanas('dan', '2026-11-05', ['2026-11-05'], '2026-11-04', sada)).toBe(false);
    // The schedule lists 14 days from the focus, whatever week the focus is in.
    expect(vidiDanas('raspored', '2026-10-25', daniPrikaza('raspored', '2026-10-25', false), '2026-11-04', sada)).toBe(true);
    expect(vidiDanas('raspored', '2026-10-12', daniPrikaza('raspored', '2026-10-12', false), '2026-11-04', sada)).toBe(false);
  });
});

describe('zahtevi na ekranu', () => {
  const zahtevi = [
    z('a', 'mama', 'ceka', '2026-11-06'),
    z('b', 'tata', 'ceka', '2026-11-07'),
    z('c', 'mama', 'prihvacen', '2026-11-01', '2026-11-02T10:00:00.000Z'),
    z('d', 'tata', 'odbijen', '2026-11-01', '2026-11-03T10:00:00.000Z'),
    z('e', 'tata', 'povucen', '2026-11-01'),
  ];
  const p = podaci({ zahtevi });

  it('deli one koji čekaju po tome ko odgovara', () => {
    const r = zahteviNaCekanju(p);
    expect(r.cekaju.map((x) => x.id)).toEqual(['a', 'b']);
    expect(r.naTebi.map((x) => x.id)).toEqual(['a']);
    expect(r.tvoji.map((x) => x.id)).toEqual(['b']);
  });

  it('istorija je rešeno, najnovije prvo, do zadatog broja', () => {
    expect(istorijaZahteva(zahtevi).map((x) => x.id)).toEqual(['d', 'c', 'e']);
    expect(istorijaZahteva(zahtevi, 1).map((x) => x.id)).toEqual(['d']);
    // The input keeps its order.
    expect(zahtevi.map((x) => x.id)).toEqual(['a', 'b', 'c', 'd', 'e']);
  });

  it('zna koje dane dira zahtev koji čeka', () => {
    const { cekaju } = zahteviNaCekanju(p);
    expect([...daniNaCekanju(p, cekaju)].sort()).toEqual(['2026-11-06', '2026-11-07']);
    expect(zahteviDana(p, cekaju, '2026-11-06').map((x) => x.id)).toEqual(['a']);
    expect(zahteviDana(p, cekaju, '2026-11-08')).toEqual([]);
  });
});

describe('dan i mesec', () => {
  it('stavke sa datumom idu po danu, redom', () => {
    const s = (id: string, datum: string | null) => ({ id, datum }) as Stavka;
    const m = stavkePoDanu([s('1', '2026-11-04'), s('2', null), s('3', '2026-11-04'), s('4', '2026-11-05')]);
    expect(m.get('2026-11-04')?.map((x) => x.id)).toEqual(['1', '3']);
    expect(m.get('2026-11-05')?.map((x) => x.id)).toEqual(['4']);
    expect(m.has('2026-11-06')).toBe(false);
  });

  it('svaki deo dana zna svoj boravak', () => {
    const seg = segmentiSaBoravkom('2026-11-04', RASPORED);
    expect(seg.map((x) => [x.kod, x.od, x.do, x.boravak?.id])).toEqual([
      ['mama', 0, 900, 'r1'],
      ['tata', 900, 1440, 'r2'],
    ]);
    const prazan = segmentiSaBoravkom('2026-11-20', RASPORED);
    expect(prazan).toHaveLength(1);
    expect(prazan[0].kod).toBeNull();
    expect(prazan[0].boravak).toBeNull();
  });

  it('ćelija meseca: ko ima veći deo dana i prvi prelazak', () => {
    const sreda = celijaMeseca('2026-11-04', RASPORED);
    expect(sreda.seg).toHaveLength(2);
    expect(sreda.glavni?.kod).toBe('mama');
    expect(sreda.primopredaja?.kod).toBe('tata');
    expect(sreda.primopredaja?.od).toBe(900);
    const utorak = celijaMeseca('2026-11-03', RASPORED);
    expect(utorak.glavni?.kod).toBe('mama');
    expect(utorak.primopredaja).toBeUndefined();
    // The stay ends at 08:00 and nothing follows: no handover to nobody.
    const kraj = celijaMeseca('2026-11-09', RASPORED);
    expect(kraj.glavni?.kod).toBeNull();
    expect(kraj.primopredaja).toBeUndefined();
  });

  it('sledeći prelazak, rečima deteta', () => {
    const sada = new Date(2026, 10, 4, 10, 0);
    const p = podaci();
    expect(sledecaTekst(p, null, sada)).toBe('');
    expect(sledecaTekst(p, { kada: '2026-11-04T15:00', od: 'mama', ka: 'tata' }, sada)).toBe('Danas u 15:00 ide kod tate · ti preuzimaš.');
    expect(sledecaTekst(p, { kada: '2026-11-05T08:00', od: 'tata', ka: 'mama' }, sada)).toBe('Sutra u 08:00 ide kod mame · preuzima mama.');
    expect(sledecaTekst(p, { kada: '2026-11-09T08:00', od: 'mama', ka: null }, sada)).toMatch(/^Od .* u 08:00 dalje nije upisano kod koga je\.$/);
  });
});

describe('oznake i boje', () => {
  const p = podaci();

  it('roditelj', () => {
    expect(bojaRoditelja(p, 'tata')).toBe('var(--bio)');
    expect(bojaRoditelja(p, 'mama')).toBe('var(--ai)');
    expect(bojaRoditelja(p, null)).toBe('transparent');
    expect(genitivRoditelja(p, 'mama')).toBe('mame');
    expect(genitivRoditelja(p, null)).toBe('nikoga upisanog');
    expect(oznakaRoditelja(p, 'tata')).toBe('Tata');
    expect(oznakaRoditelja(p, 'neko')).toBe('?');
  });

  it('vrsta aktivnosti', () => {
    expect(bojaVrste(VRSTE_DOGADJAJA[0].kljuc)).toBe(VRSTE_DOGADJAJA[0].boja);
    expect(bojaVrste('nepoznato')).toBe('var(--text-faint)');
  });

  it('svako stanje zahteva ima znak i reč', () => {
    expect(Object.keys(STANJE_ISTORIJE).sort()).toEqual(['ceka', 'odbijen', 'povucen', 'prihvacen']);
  });
});
