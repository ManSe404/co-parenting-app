<script lang="ts">
  // The selected day in full: who has the child in each part of it, its activities, the
  // requests that touch it and the items dated on it. Every change it offers is a proposal.
  import { danDugo, opseg } from '../../lib/format';
  import type { Boravak, Segment, ZahtevKalendara } from '../../lib/kalendar';
  import { type Prikaz, bojaRoditelja, bojaVrste, genitivRoditelja, oznakaRoditelja } from '../../lib/kalendar-ekran';
  import { nazivVrste } from '../../lib/kalendar-opis';
  import { type Blok, hhmm } from '../../lib/kalendar-prikaz';
  import { putanje } from '../../lib/putanje';
  import type { Podaci, Stavka } from '../../lib/tipovi';
  import Ikona from '../shared/Ikona.svelte';
  import type { Izbor } from './NedeljaPrikaz.svelte';
  import ZahtevKartica from './ZahtevKartica.svelte';

  interface Props {
    podaci: Podaci;
    izabran: string;
    prikaz: Prikaz;
    sada: Date;
    /** The day's segments, each with the confirmed stay behind it. */
    segmenti: (Segment & { boravak: Boravak | null })[];
    aktivnosti: Blok[];
    /** Waiting requests that touch this day. */
    zahtevi: ZahtevKalendara[];
    /** Items dated on this day; undefined when there are none. */
    stavke: Stavka[] | undefined;
    onPrikazDana: () => void;
    onNovaAktivnost: () => void;
    onNoviBoravak: () => void;
    onIzmeniBoravak: (b: Boravak) => void;
    onObrisiBoravak: (b: Boravak) => void;
    onDetalji: (izbor: Izbor) => void;
    onPrihvati: (z: ZahtevKalendara) => void;
    onOdbij: (z: ZahtevKalendara) => void;
    onPovuci: (z: ZahtevKalendara) => void;
  }

  let {
    podaci: d,
    izabran,
    prikaz,
    sada,
    segmenti,
    aktivnosti,
    zahtevi,
    stavke,
    onPrikazDana,
    onNovaAktivnost,
    onNoviBoravak,
    onIzmeniBoravak,
    onObrisiBoravak,
    onDetalji,
    onPrihvati,
    onOdbij,
    onPovuci,
  }: Props = $props();
</script>

<section class="izabrani card rise" style="--i: 5" aria-labelledby="h-dan">
  <header class="kartica-glava">
    <h2 id="h-dan">{danDugo(izabran)}</h2>
    <span class="dodaj">
      {#if prikaz !== 'dan'}<button class="btn btn-ghost mali" onclick={onPrikazDana}>Prikaz dana</button>{/if}
      <button class="btn btn-ghost mali" onclick={onNovaAktivnost}>+ Aktivnost</button>
      <button class="btn btn-ghost mali" onclick={onNoviBoravak}>+ Boravak</button>
    </span>
  </header>

  <h3 class="label podnaslov">Kod koga je</h3>
  <ul class="segmenti">
    {#each segmenti as s, i (i)}
      <li class="segment" style="--boja: {bojaRoditelja(d, s.kod)}">
        <span class="seg-vreme mono">{hhmm(s.od)}–{s.do === 1440 ? '24:00' : hhmm(s.do)}</span>
        <span class="seg-telo">
          <span class="seg-ko"><i class="dot"></i>{s.kod ? `kod ${genitivRoditelja(d, s.kod)}` : 'nije upisano'}</span>
          {#if s.boravak}
            <span class="faint">
              {s.izuzetak ? 'jednokratna promena' : 'redovan raspored'} · {opseg(s.boravak.od, s.boravak.do)}{#if s.boravak.napomena}&nbsp;· {s.boravak.napomena}{/if}
            </span>
          {/if}
        </span>
        {#if s.boravak}
          {@const b = s.boravak}
          <span class="seg-akcije">
            <button class="tekst-dugme" onclick={() => onIzmeniBoravak(b)}>Izmeni</button>
            <button class="tekst-dugme" onclick={() => onObrisiBoravak(b)}>Obriši</button>
          </span>
        {/if}
      </li>
    {/each}
  </ul>

  <h3 class="label podnaslov">Aktivnosti</h3>
  {#if aktivnosti.length}
    <ul class="segmenti">
      {#each aktivnosti as b (b.kljuc)}
        <li class="segment aktivnost-red" class:predlog={b.stanje === 'predlog'} style="--boja: {bojaVrste(b.dogadjaj.vrsta)}">
          <span class="seg-vreme mono">{b.ceoDan ? 'ceo dan' : `${hhmm(b.odMin)}–${hhmm(b.doMin)}`}</span>
          <span class="seg-telo">
            <span class="seg-ko">{b.dogadjaj.naziv}</span>
            <span class="faint">
              {[nazivVrste(b.dogadjaj.vrsta), b.dogadjaj.mesto, b.dogadjaj.vodi ? `vodi ${oznakaRoditelja(d, b.dogadjaj.vodi).toLocaleLowerCase('sr')}` : '']
                .filter(Boolean)
                .join(' · ')}
            </span>
            {#if b.stanje !== 'potvrdjen'}
              <span class="ceka-tekst">{{ predlog: 'čeka potvrdu', izmena: 'predlog izmene', brisanje: 'predlog brisanja' }[b.stanje]}</span>
            {/if}
          </span>
          <span class="seg-akcije">
            <button class="tekst-dugme" onclick={() => onDetalji({ dogadjaj: b.dogadjaj, datum: b.datum, zahtev: b.zahtev })}>Detalji</button>
          </span>
        </li>
      {/each}
    </ul>
  {:else}
    <p class="pomoc">Nema aktivnosti ovog dana.</p>
  {/if}

  <p class="pomoc">Sve promene u kalendaru su predlozi. Važe tek kad ih {d.drugi.oznaka.toLocaleLowerCase('sr')} prihvati.</p>

  {#if zahtevi.length}
    <h3 class="label podnaslov">Predlozi za ovaj dan</h3>
    {#each zahtevi as z (z.id)}
      <ZahtevKartica podaci={d} zahtev={z} moj={z.predlozio === d.ja.id} {sada} {onPrihvati} {onOdbij} {onPovuci} />
    {/each}
  {/if}

  {#if stavke}
    <h3 class="label podnaslov">Stavke za ovaj dan</h3>
    <ul class="stavke-dana">
      {#each stavke as s (s.id)}
        <li>
          <a href={putanje.stavka(s.id)}><Ikona ime={s.oblast} velicina={14} /> {s.naslov}</a>
        </li>
      {/each}
    </ul>
  {/if}
</section>

<style>
  .mali {
    padding: 0.4rem 0.8rem;
    font-size: 0.74rem;
  }

  .izabrani {
    margin-bottom: 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
  }

  .kartica-glava {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.6rem;
  }

  .kartica-glava h2 {
    font-size: 1.15rem;
  }

  .kartica-glava h2::first-letter {
    text-transform: uppercase;
  }

  .segmenti {
    display: flex;
    flex-direction: column;
  }

  .segment {
    display: grid;
    grid-template-columns: 6.6rem 1fr auto;
    align-items: center;
    gap: 0.7rem;
    padding: 0.65rem 0 0.65rem 0.7rem;
    border-left: 3px solid var(--boja);
  }

  .segment + .segment {
    border-top: 1px solid var(--border);
  }

  @media (max-width: 520px) {
    .segment {
      grid-template-columns: 1fr auto;
    }

    .seg-vreme {
      grid-column: 1 / -1;
    }
  }

  .seg-vreme {
    font-size: 0.82rem;
    color: var(--text-dim);
  }

  .seg-telo {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
    font-size: 0.86rem;
  }

  .seg-ko {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    font-weight: 600;
    font-size: 1rem;
  }

  .seg-ko .dot {
    background: var(--boja);
  }

  .seg-akcije {
    display: flex;
    gap: 0.7rem;
  }

  .tekst-dugme {
    font-size: 0.82rem;
    color: var(--text-dim);
    text-decoration: underline;
    text-underline-offset: 0.25em;
    text-decoration-color: var(--border-strong);
  }

  .tekst-dugme:hover {
    color: var(--bio);
  }

  .pomoc {
    font-size: 0.82rem;
    color: var(--text-faint);
  }

  .podnaslov {
    margin-top: 0.4rem;
  }

  .stavke-dana a {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.3rem 0;
  }

  .stavke-dana a:hover {
    color: var(--bio);
  }

  .dodaj {
    display: flex;
    gap: 0.4rem;
    margin-left: auto;
  }

  .aktivnost-red.predlog {
    border-left-style: dashed;
  }

  .ceka-tekst {
    font-size: 0.78rem;
    color: var(--warn);
  }
</style>
