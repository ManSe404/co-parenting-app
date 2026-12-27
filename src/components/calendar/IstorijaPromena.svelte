<script lang="ts">
  // The last answered calendar requests: what was proposed, by whom, and how it ended.
  import { pre } from '../../lib/format';
  import type { ZahtevKalendara } from '../../lib/kalendar';
  import { STANJE_ISTORIJE, oznakaRoditelja } from '../../lib/kalendar-ekran';
  import { opisZahteva } from '../../lib/kalendar-opis';
  import type { Podaci } from '../../lib/tipovi';

  interface Props {
    podaci: Podaci;
    /** Answered requests, newest first. */
    istorija: ZahtevKalendara[];
    sada: Date;
  }

  let { podaci: d, istorija, sada }: Props = $props();
</script>

<section class="istorija card rise" style="--i: 6" aria-labelledby="h-ist">
  <header class="kartica-glava"><h2 id="h-ist">Istorija promena</h2></header>
  <ul>
    {#each istorija as z (z.id)}
      {@const o = opisZahteva(d, z)}
      {@const st = STANJE_ISTORIJE[z.stanje]}
      <li class="ist-red ist-{z.stanje}">
        <span class="ist-znak">{st.znak}</span>
        <span class="ist-telo">
          <span>{o.naslov}: {o.redovi[0]}</span>
          <span class="faint">
            {oznakaRoditelja(d, z.predlozio)} predlaže · {z.resio && z.stanje !== 'povucen' ? `${oznakaRoditelja(d, z.resio)}: ` : ''}{st.tekst}
            · {pre(z.reseno ?? z.kreirano, sada)}{#if z.razlog}&nbsp;· „{z.razlog}“{/if}
          </span>
        </span>
      </li>
    {/each}
  </ul>
</section>

<style>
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

  .istorija ul {
    display: flex;
    flex-direction: column;
    margin-top: 0.5rem;
  }

  .ist-red {
    display: flex;
    gap: 0.75rem;
    padding: 0.6rem 0;
    font-size: 0.9rem;
  }

  .ist-red + .ist-red {
    border-top: 1px solid var(--border);
  }

  .ist-znak {
    width: 1.5rem;
    height: 1.5rem;
    display: grid;
    place-items: center;
    flex-shrink: 0;
    border-radius: 50%;
    font-size: 0.8rem;
    border: 1px solid var(--border-strong);
    color: var(--text-dim);
  }

  .ist-prihvacen .ist-znak {
    color: var(--bio);
    border-color: var(--bio-line);
  }

  .ist-odbijen .ist-znak {
    color: var(--hitno);
    border-color: var(--hitno-line);
  }

  .ist-telo {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
  }

  .ist-telo .faint {
    font-size: 0.8rem;
  }
</style>
