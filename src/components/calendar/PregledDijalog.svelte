<script lang="ts">
  // The detail of one thing picked in the calendar, like a calendar app's popover: a handover
  // (where the child goes, who picks up) or an activity (when, where, who takes the child, and
  // the request that waits on it). It opens itself and reports the choice after it closes.
  import { type Dogadjaj, opisPonavljanja } from '../../lib/dogadjaji';
  import { danDugo, opseg } from '../../lib/format';
  import { type Boravak, type ZahtevKalendara, efektivno } from '../../lib/kalendar';
  import { type IzborPrelaska, bojaRoditelja, bojaVrste, genitivRoditelja, oznakaRoditelja } from '../../lib/kalendar-ekran';
  import { nazivVrste, prelazak } from '../../lib/kalendar-opis';
  import { hhmm } from '../../lib/kalendar-prikaz';
  import type { Podaci } from '../../lib/tipovi';
  import Ikona from '../shared/Ikona.svelte';
  import type { Izbor } from './NedeljaPrikaz.svelte';

  interface Props {
    podaci: Podaci;
    /** A handover; exactly one of `prelazak` and `pojava` is given. */
    prelazak?: IzborPrelaska;
    /** An occurrence of an activity. */
    pojava?: Izbor;
    onDrugoVreme?: (b: Boravak) => void;
    onPrihvati?: (z: ZahtevKalendara) => void;
    onOdbij?: (z: ZahtevKalendara) => void;
    onPovuci?: (z: ZahtevKalendara) => void;
    onIzmeni?: (d: Dogadjaj) => void;
    onObrisi?: (d: Dogadjaj) => void;
    onZatvori: () => void;
  }

  let { podaci: d, prelazak: pi, pojava: p, onDrugoVreme, onPrihvati, onOdbij, onPovuci, onIzmeni, onObrisi, onZatvori }: Props = $props();

  let dijalog = $state<HTMLDialogElement | null>(null);

  $effect(() => {
    if (dijalog && !dijalog.open) dijalog.showModal();
  });

  function zatvori() {
    dijalog?.close();
  }
</script>

{#if pi}
  {@const t = prelazak(d, pi.pp.ka)}
  {@const posle = efektivno(d.boravci, `${pi.datum}T${hhmm(pi.pp.min)}`)}
  <dialog bind:this={dijalog} class="dijalog" style="--sirina-dijaloga: 26rem" onclose={onZatvori}>
    <div class="pregled" style="--boja: {bojaRoditelja(d, pi.pp.ka)}">
      <span class="pregled-vrsta"><Ikona ime="prelazak" velicina={15} /> Prelazak</span>
      <h2>{t.naslov}</h2>
      <p class="pregled-kada">{danDugo(pi.datum)} · {hhmm(pi.pp.min)}</p>
      <dl>
        <div><dt>Do tada</dt><dd>kod {genitivRoditelja(d, pi.pp.od)}</dd></div>
        <div><dt>Preuzima</dt><dd>{t.moj ? 'ti' : oznakaRoditelja(d, pi.pp.ka)}</dd></div>
        {#if posle}<div><dt>Boravak</dt><dd>{posle.vrsta === 'izuzetak' ? 'jednokratna promena' : 'redovan raspored'} · {opseg(posle.od, posle.do)}</dd></div>{/if}
        {#if posle?.napomena}<div><dt>Napomena</dt><dd>{posle.napomena}</dd></div>{/if}
      </dl>
      <p class="faint">Drugo vreme je predlog; važi kad ga {d.drugi.oznaka.toLocaleLowerCase('sr')} prihvati.</p>
      <div class="akcije">
        {#if posle}
          {@const b = posle}
          <button class="btn mali" onclick={() => { zatvori(); onDrugoVreme?.(b); }}>Predloži drugo vreme</button>
        {/if}
        <button class="btn btn-ghost mali zatvori" onclick={zatvori}>Zatvori</button>
      </div>
    </div>
  </dialog>
{:else if p}
  {@const dog = p.dogadjaj}
  {@const potvrdjen = 'id' in dog && d.dogadjaji.some((x) => x.id === (dog as Dogadjaj).id)}
  {@const z = p.zahtev}
  <dialog bind:this={dijalog} class="dijalog" style="--sirina-dijaloga: 26rem" onclose={onZatvori}>
    <div class="pregled" style="--boja: {bojaVrste(dog.vrsta)}">
      <span class="pregled-vrsta"><i class="kvadrat"></i>{nazivVrste(dog.vrsta)}</span>
      <h2>{dog.naziv}</h2>
      <p class="pregled-kada">
        {danDugo(p.datum)}{dog.ceoDan ? ' · ceo dan' : ` · ${dog.od}–${dog.do}`}
      </p>
      {#if dog.ponavljanje.tip !== 'ne'}<p class="faint">Ponavlja se: {opisPonavljanja(dog.ponavljanje)}</p>{/if}
      <dl>
        {#if dog.mesto}<div><dt>Gde</dt><dd>{dog.mesto}</dd></div>{/if}
        <div><dt>Ko vodi</dt><dd>{dog.vodi ? oznakaRoditelja(d, dog.vodi) : 'nije dogovoreno'}</dd></div>
        {#if dog.napomena}<div><dt>Napomena</dt><dd>{dog.napomena}</dd></div>{/if}
      </dl>
      {#if z}
        <p class="pregled-ceka">
          {z.predlozio === d.ja.id ? 'Tvoj predlog' : `${oznakaRoditelja(d, z.predlozio)} predlaže`}:
          {z.vrsta === 'dodaj' ? 'nova aktivnost' : z.vrsta === 'izmeni' ? 'izmena' : 'brisanje'} · čeka potvrdu
          {#if z.poruka}<br /><i>„{z.poruka}“</i>{/if}
        </p>
      {/if}
      <div class="akcije">
        {#if z && z.predlozio !== d.ja.id}
          <button class="btn mali" onclick={() => { zatvori(); onPrihvati?.(z); }}>Prihvati</button>
          <button class="btn btn-ghost mali" onclick={() => { zatvori(); onOdbij?.(z); }}>Odbij</button>
        {:else if z}
          <button class="btn btn-ghost mali" onclick={() => { zatvori(); onPovuci?.(z); }}>Povuci predlog</button>
        {:else if potvrdjen}
          {@const pravi = dog as Dogadjaj}
          <button class="btn btn-ghost mali" onclick={() => { zatvori(); onIzmeni?.(pravi); }}>Predloži izmenu</button>
          <button class="btn btn-danger mali" onclick={() => { zatvori(); onObrisi?.(pravi); }}>Predloži brisanje</button>
        {/if}
        <button class="btn btn-ghost mali zatvori" onclick={zatvori}>Zatvori</button>
      </div>
    </div>
  </dialog>
{/if}

<style>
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

  .kvadrat {
    display: inline-block;
    width: 0.7rem;
    height: 0.7rem;
    border-radius: 3px;
  }

  .pregled {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    padding: 1.3rem;
    border-top: 4px solid var(--boja);
  }

  .pregled-vrsta {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.8rem;
    color: var(--text-dim);
  }

  .pregled-vrsta .kvadrat {
    background: var(--boja);
  }

  .pregled h2 {
    font-size: 1.35rem;
  }

  .pregled-kada::first-letter {
    text-transform: uppercase;
  }

  .pregled dl {
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    margin: 0.3rem 0;
  }

  .pregled dl div {
    display: grid;
    grid-template-columns: 6rem 1fr;
    gap: 0.5rem;
    font-size: 0.92rem;
  }

  .pregled dt {
    color: var(--text-dim);
  }

  .pregled dd {
    margin: 0;
  }

  .pregled-ceka {
    font-size: 0.88rem;
    color: var(--warn);
    padding: 0.55rem 0.75rem;
    border-radius: var(--radius-sm);
    border: 1px dashed var(--warn-line);
    background: var(--warn-soft);
  }

  .zatvori {
    margin-left: auto;
  }
</style>
