<script lang="ts">
  // One calendar request that waits for an answer: who proposes what, and the buttons of the
  // parent who is looking at it (accept or decline; withdraw for the proposer).
  import { pre } from '../../lib/format';
  import type { ZahtevKalendara } from '../../lib/kalendar';
  import { oznakaRoditelja } from '../../lib/kalendar-ekran';
  import { opisZahteva, roditeljPoId } from '../../lib/kalendar-opis';
  import type { Podaci } from '../../lib/tipovi';

  interface Props {
    podaci: Podaci;
    zahtev: ZahtevKalendara;
    /** The viewer proposed it. */
    moj: boolean;
    sada: Date;
    onPrihvati: (z: ZahtevKalendara) => void;
    onOdbij: (z: ZahtevKalendara) => void;
    onPovuci: (z: ZahtevKalendara) => void;
  }

  let { podaci: d, zahtev: z, moj, sada, onPrihvati, onOdbij, onPovuci }: Props = $props();

  let o = $derived(opisZahteva(d, z));
</script>

<article class="zahtev card" class:moj>
  <header class="zahtev-glava">
    <span class="avatar" style="--boja: var(--{roditeljPoId(d, z.predlozio)?.boja})">{oznakaRoditelja(d, z.predlozio).charAt(0)}</span>
    <span class="zahtev-ko">
      <b>{moj ? 'Tvoj predlog' : `${oznakaRoditelja(d, z.predlozio)} predlaže`}</b>
      <span class="faint">{o.naslov} · {pre(z.kreirano, sada)}</span>
    </span>
  </header>
  <ul class="zahtev-redovi">
    {#each o.redovi as r, i (i)}<li>{r}</li>{/each}
  </ul>
  {#if z.poruka}<p class="zahtev-poruka">„{z.poruka}“</p>{/if}
  <div class="akcije">
    {#if moj}
      <span class="faint">čeka da {d.drugi.oznaka.toLocaleLowerCase('sr')} prihvati</span>
      <button class="btn btn-ghost mali" onclick={() => onPovuci(z)}>Povuci</button>
    {:else}
      <button class="btn mali" onclick={() => onPrihvati(z)}>
        Prihvati
      </button>
      <button class="btn btn-ghost mali" onclick={() => onOdbij(z)}>Odbij</button>
    {/if}
  </div>
</article>

<style>
  .zahtev {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    border-color: var(--warn-line);
    background: linear-gradient(140deg, var(--warn-soft), transparent 75%), var(--surface);
  }

  .zahtev.moj {
    border-style: dashed;
    background: var(--surface);
  }

  .zahtev-glava {
    display: flex;
    align-items: center;
    gap: 0.7rem;
  }

  .avatar {
    display: grid;
    place-items: center;
    width: 2rem;
    height: 2rem;
    border-radius: 50%;
    flex-shrink: 0;
    font-weight: 600;
    font-size: 0.85rem;
    color: var(--boja);
    background: color-mix(in srgb, var(--boja) 12%, transparent);
    border: 1px solid color-mix(in srgb, var(--boja) 35%, transparent);
  }

  .zahtev-ko {
    display: flex;
    flex-direction: column;
    font-size: 0.92rem;
  }

  .zahtev-ko .faint {
    font-size: 0.8rem;
  }

  .zahtev-redovi {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
    font-size: 0.92rem;
  }

  .zahtev-poruka {
    font-style: italic;
    color: var(--text-dim);
    font-size: 0.92rem;
  }

  .akcije {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.85rem;
  }

  .mali {
    padding: 0.4rem 0.8rem;
    font-size: 0.74rem;
  }
</style>
