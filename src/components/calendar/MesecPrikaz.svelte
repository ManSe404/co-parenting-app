<script lang="ts">
  // The month view: one cell per day, coloured by who has the child, with the first handover,
  // the day's activities (chips on wide screens, dots on phones) and the strip from midnight
  // to midnight. A chip of a confirmed activity can be dragged to another day.
  import { uDan } from '../../lib/domen';
  import { danDugo } from '../../lib/format';
  import { DANI, bojaRoditelja, bojaVrste, celijaMeseca, genitivRoditelja } from '../../lib/kalendar-ekran';
  import { prelazak } from '../../lib/kalendar-opis';
  import { type Blok, hhmm } from '../../lib/kalendar-prikaz';
  import { prevlacenje } from '../../lib/prevlacenje';
  import type { Podaci, Stavka } from '../../lib/tipovi';

  interface Props {
    podaci: Podaci;
    /** The weeks of the month, each seven dates from Monday. */
    mreza: string[][];
    /** The month shown, 0 to 11; days outside it are dimmed. */
    mesec: number;
    danas: string;
    izabran: string;
    /** What the grid draws for the whole range of `mreza`. */
    aktivnosti: Blok[];
    daniNaCekanju: Set<string>;
    stavkePoDanu: Map<string, Stavka[]>;
    onDan: (datum: string) => void;
    /** A chip dropped on another day. */
    onPomeri: (blok: Blok, datum: string) => void;
  }

  let { podaci: d, mreza, mesec, danas, izabran, aktivnosti, daniNaCekanju, stavkePoDanu, onDan, onPomeri }: Props = $props();

  function vucenjeCipa(b: Blok) {
    return {
      id: b.kljuc,
      atribut: 'dan',
      iskljuceno: b.stanje !== 'potvrdjen',
      onPreko: () => {},
      onPusti: (_id: string, datum: string) => {
        if (datum !== b.datum) onPomeri(b, datum);
      },
    };
  }
</script>

<section class="mesec card rise" style="--i: 4" aria-label="Mesec">
  <div class="mreza" role="grid">
    {#each DANI as dan (dan)}<span class="dan-naziv" role="columnheader">{dan}</span>{/each}
    {#each mreza as nedelja, w (w)}
      {#each nedelja as datum (datum)}
        {@const { seg, glavni, primopredaja } = celijaMeseca(datum, d.boravci)}
        {@const akt = aktivnosti.filter((b) => b.datum === datum)}
        <button
          class="dan"
          data-dan={datum}
          class:van={uDan(datum).getMonth() !== mesec}
          class:danas={datum === danas}
          class:izabran={datum === izabran}
          class:ceka={daniNaCekanju.has(datum)}
          style="--boja: {bojaRoditelja(d, glavni?.kod ?? null)}"
          role="gridcell"
          aria-label="{danDugo(datum)}, kod {genitivRoditelja(d, glavni?.kod ?? null)}{akt.length ? `, ${akt.length} aktivnosti` : ''}"
          onclick={() => onDan(datum)}
        >
          <span class="dan-vrh">
            <span class="dan-broj">{uDan(datum).getDate()}</span>
            {#if primopredaja}
              <span class="prelaz-pill" class:moj={primopredaja.kod === d.ja.id} style="--boja: {bojaRoditelja(d, primopredaja.kod)}"
                title={prelazak(d, primopredaja.kod).naslov}>⇄ {hhmm(primopredaja.od)}</span
              >
            {/if}
          </span>
          <span class="dan-akt">
            {#each akt.slice(0, 2) as b (b.kljuc)}
              <span
                class="akt-cip"
                class:predlog={b.stanje === 'predlog'}
                style="--boja: {bojaVrste(b.dogadjaj.vrsta)}"
                use:prevlacenje={vucenjeCipa(b)}
              >
                {b.ceoDan ? '' : `${hhmm(b.odMin)} `}{b.dogadjaj.naziv}
              </span>
            {/each}
            {#if akt.length > 2}<span class="akt-vise">+{akt.length - 2}</span>{/if}
          </span>
          <span class="akt-tacke" aria-hidden="true">
            {#each akt.slice(0, 4) as b (b.kljuc)}<i style="background: {bojaVrste(b.dogadjaj.vrsta)}"></i>{/each}
          </span>
          {#if stavkePoDanu.has(datum)}<span class="dan-stavka" title="Ima stavku sa datumom"></span>{/if}
          <span class="dan-traka" aria-hidden="true">
            {#each seg as s, i (i)}
              <span class="dan-deo" class:izuzetak={s.izuzetak} style="width: {((s.do - s.od) / 1440) * 100}%; --boja: {bojaRoditelja(d, s.kod)}"
              ></span>
            {/each}
          </span>
        </button>
      {/each}
    {/each}
  </div>
</section>

<style>
  .mesec {
    margin-bottom: 1rem;
  }

  .mreza {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: clamp(2px, 0.8vw, 6px);
  }

  .dan-naziv {
    text-align: center;
    font-family: var(--font-mono);
    font-size: 0.66rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--text-faint);
    padding-bottom: 0.3rem;
  }

  .dan {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.1rem;
    aspect-ratio: 1 / 1;
    min-height: 2.9rem;
    padding: clamp(0.25rem, 1vw, 0.5rem);
    border-radius: 9px;
    border: 1px solid var(--border);
    background: color-mix(in srgb, var(--boja) 13%, var(--bg-raised));
    overflow: hidden;
    text-align: left;
    transition: border-color 0.2s var(--ease), transform 0.2s var(--ease);
  }

  @media (min-width: 860px) {
    .dan {
      aspect-ratio: 1.35 / 1;
    }
  }

  .dan:hover {
    border-color: var(--border-strong);
  }

  .dan.van {
    opacity: 0.4;
  }

  .dan.danas .dan-broj {
    background: var(--text);
    color: var(--bg);
  }

  .dan.izabran {
    border-color: var(--bio);
    box-shadow: 0 0 0 1px var(--bio);
  }

  .dan.ceka {
    border: 1.5px dashed var(--warn);
  }

  .dan-broj {
    display: grid;
    place-items: center;
    min-width: 1.5rem;
    height: 1.5rem;
    border-radius: 999px;
    font-size: clamp(0.78rem, 2.2vw, 0.95rem);
    font-weight: 600;
  }

  .dan-stavka {
    position: absolute;
    top: 0.4rem;
    right: 0.4rem;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--warn);
  }

  /* The day as a strip from midnight to midnight, coloured by who has the child. */
  .dan-traka {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: clamp(5px, 1.3vw, 8px);
    display: flex;
  }

  .dan-deo {
    height: 100%;
    background: var(--boja);
  }

  .dan-deo.izuzetak {
    background: repeating-linear-gradient(135deg, var(--boja) 0 3px, color-mix(in srgb, var(--boja) 35%, transparent) 3px 6px);
  }

  /* Month cells: activities as small chips on wide screens, dots on phones. */
  .dan-vrh {
    display: flex;
    align-items: center;
    gap: 0.3rem;
    width: 100%;
  }

  .dan-akt {
    display: flex;
    flex-direction: column;
    gap: 2px;
    width: 100%;
    min-width: 0;
  }

  .akt-cip {
    display: block;
    font-size: 0.66rem;
    line-height: 1.35;
    padding: 0 0.3rem;
    border-radius: 4px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    background: color-mix(in srgb, var(--boja) 24%, transparent);
    border-left: 2px solid var(--boja);
  }

  .akt-cip {
    cursor: grab;
    user-select: none;
    -webkit-user-select: none;
  }

  :global(.akt-cip.se-vuce) {
    opacity: 0.35;
  }

  .akt-cip.predlog {
    background: transparent;
    outline: 1px dashed var(--warn);
  }

  .akt-vise {
    font-size: 0.62rem;
    color: var(--text-faint);
  }

  .akt-tacke {
    display: none;
    gap: 3px;
  }

  .akt-tacke i {
    width: 5px;
    height: 5px;
    border-radius: 50%;
  }

  @media (max-width: 680px) {
    .dan-akt {
      display: none;
    }

    .akt-tacke {
      display: flex;
    }
  }

  .prelaz-pill {
    margin-left: auto;
    padding: 0 0.35rem;
    border-radius: 999px;
    font-family: var(--font-mono);
    font-size: clamp(0.55rem, 1.6vw, 0.66rem);
    font-weight: 600;
    white-space: nowrap;
    color: var(--on-accent);
    background: var(--boja);
  }

  .prelaz-pill.moj {
    box-shadow: 0 0 0 1.5px var(--bg), 0 0 0 2.5px var(--boja);
  }
</style>
