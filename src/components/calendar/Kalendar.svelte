<script lang="ts">
  // The calendar screen: who has the child now, the requests that wait, the toolbar and the
  // four views. It owns the data, the selection and which dialog is open; what each part draws
  // is in the components beside it, and what it works out is in src/lib/kalendar-ekran.ts.
  import { onMount } from 'svelte';
  import { izvor as dajIzvor, type Izvor } from '../../lib/izvor';
  import { pratiPromene } from '../../lib/osvezavanje';
  import { uDan } from '../../lib/domen';
  import { type ZahtevKalendara, danas as danasDatum, mesecnaMreza, trenutnoKod } from '../../lib/kalendar';
  import { type Dogadjaj, VRSTE_DOGADJAJA } from '../../lib/dogadjaji';
  import {
    type IzborPrelaska,
    type Prikaz,
    RASPORED_DANA,
    bojaRoditelja,
    bojaVrste,
    daniNaCekanju as daniNaCekanjuOd,
    daniPrikaza,
    genitivRoditelja,
    istorijaZahteva,
    naslovPrikaza as naslovPrikazaOd,
    pomeriFokus,
    prikazIzZapisa,
    segmentiSaBoravkom,
    sledecaTekst,
    stavkePoDanu as stavkePoDanuOd,
    vidiDanas as vidiDanasOd,
    zahteviDana as zahteviDanaOd,
    zahteviNaCekanju,
  } from '../../lib/kalendar-ekran';
  import { opisZahteva } from '../../lib/kalendar-opis';
  import { type Blok, blokovi, hhmm } from '../../lib/kalendar-prikaz';
  import { putanje } from '../../lib/putanje';
  import type { Podaci, Stavka } from '../../lib/tipovi';
  import RazlogDijalog from '../shared/RazlogDijalog.svelte';
  import IstorijaPromena from './IstorijaPromena.svelte';
  import IzabraniDan from './IzabraniDan.svelte';
  import MesecPrikaz from './MesecPrikaz.svelte';
  import NedeljaPrikaz, { type Izbor } from './NedeljaPrikaz.svelte';
  import PomeriDijalog, { type Pomeranje } from './PomeriDijalog.svelte';
  import PredlogAktivnosti, { type RezimAktivnosti } from './PredlogAktivnosti.svelte';
  import PredlogKalendara, { type RezimPredloga } from './PredlogKalendara.svelte';
  import PregledDijalog from './PregledDijalog.svelte';
  import RasporedPrikaz from './RasporedPrikaz.svelte';
  import ZahtevKartica from './ZahtevKartica.svelte';

  const KLJUC_PRIKAZA = 'coparenting.kalendar.prikaz';

  const sada = new Date();
  const danas = danasDatum(sada);

  let iz = $state<Izvor | null>(null);
  let podaci = $state<Podaci | null>(null);
  let greska = $state<string | null>(null);
  let prikaz = $state<Prikaz>(sacuvaniPrikaz());
  let fokus = $state(danas);
  let izabran = $state(danas);
  let uski = $state(false);
  let predlog = $state<RezimPredloga | null>(null);
  let aktivnost = $state<RezimAktivnosti | null>(null);
  let pregled = $state<Izbor | null>(null);
  let odbijanje = $state<ZahtevKalendara | null>(null);
  let poruka = $state<string | null>(null);
  let prelazakIzbor = $state<IzborPrelaska | null>(null);
  let pomeranje = $state<Pomeranje | null>(null);
  // Bumped by "Danas" so the time grid scrolls to the current hour.
  let skrolKljuc = $state(0);

  function sacuvaniPrikaz(): Prikaz {
    try {
      return prikazIzZapisa(localStorage.getItem(KLJUC_PRIKAZA));
    } catch {
      return 'nedelja';
    }
  }

  function izaberiPrikaz(p: Prikaz) {
    prikaz = p;
    try {
      localStorage.setItem(KLJUC_PRIKAZA, p);
    } catch {
      /* per-device convenience only */
    }
  }

  async function ucitaj() {
    iz ??= await dajIzvor();
    podaci = await iz.ucitaj();
  }

  onMount(() => {
    // Phones show three days at a time in the week view, like calendar apps do.
    const mq = window.matchMedia('(max-width: 680px)');
    uski = mq.matches;
    const naPromenu = (e: MediaQueryListEvent) => (uski = e.matches);
    mq.addEventListener('change', naPromenu);
    ucitaj().catch((e) => (greska = e instanceof Error ? e.message : String(e)));
    // The other parent's proposals and answers show up without a refresh.
    const stani = pratiPromene(dajIzvor(), () => ucitaj());
    return () => {
      mq.removeEventListener('change', naPromenu);
      stani();
    };
  });

  let godina = $derived(uDan(fokus).getFullYear());
  let mesec = $derived(uDan(fokus).getMonth());
  let mreza = $derived(mesecnaMreza(godina, mesec));
  let daniNedelje = $derived(daniPrikaza(prikaz, fokus, uski));
  let naslovPrikaza = $derived(naslovPrikazaOd(prikaz, fokus, daniNedelje));

  let naCekanju = $derived(podaci ? zahteviNaCekanju(podaci) : { cekaju: [], naTebi: [], tvoji: [] });
  let naTebi = $derived(naCekanju.naTebi);
  let tvoji = $derived(naCekanju.tvoji);
  let istorija = $derived(podaci ? istorijaZahteva(podaci.zahtevi) : []);
  let daniNaCekanju = $derived(podaci ? daniNaCekanjuOd(podaci, naCekanju.cekaju) : new Set<string>());
  let stavkePoDanu = $derived(podaci ? stavkePoDanuOd(podaci.stavke) : new Map<string, Stavka[]>());
  let aktivnostiMeseca = $derived(podaci ? blokovi(podaci, mreza[0][0], mreza[mreza.length - 1][6]) : []);
  let aktivnostiDana = $derived(podaci ? blokovi(podaci, izabran, izabran) : []);
  let status = $derived(podaci ? trenutnoKod(podaci.boravci, sada) : null);
  let danasAktivnosti = $derived(podaci ? blokovi(podaci, danas, danas).filter((b) => b.stanje !== 'predlog') : []);

  function pomeri(n: number) {
    fokus = pomeriFokus(prikaz, fokus, n, uski);
    if (prikaz === 'dan') izabran = fokus;
  }

  /** Back to today in whatever view is open, and scroll the hours to now. */
  function idiNaDanas() {
    fokus = danas;
    izabran = danas;
    skrolKljuc++;
  }

  function izaberiDan(datum: string) {
    izabran = datum;
  }

  /** Like calendar apps: clicking a day in the week header opens that day. */
  function otvoriDan(datum: string) {
    izabran = datum;
    fokus = datum;
    izaberiPrikaz('dan');
  }

  let vidiDanas = $derived(vidiDanasOd(prikaz, fokus, daniNedelje, danas, sada));

  /** The confirmed period behind each segment of the selected day. */
  let daniSegmenti = $derived(podaci ? segmentiSaBoravkom(izabran, podaci.boravci) : []);

  let zahteviDana = $derived(podaci ? zahteviDanaOd(podaci, naCekanju.cekaju, izabran) : []);

  function javi(t: string) {
    poruka = t;
    setTimeout(() => (poruka = null), 3500);
  }

  async function uradi(fn: (iz: Izvor) => Promise<void>, uspeh: string) {
    if (!iz) return;
    try {
      await fn(iz);
      await ucitaj();
      javi(uspeh);
    } catch (e) {
      javi(e instanceof Error ? e.message : String(e));
    }
  }

  const prihvati = (z: ZahtevKalendara) => uradi((iz) => iz.prihvatiZahtev(z.id), 'Prihvaćeno. Kalendar je promenjen.');
  const povuci = (z: ZahtevKalendara) => uradi((iz) => iz.povuciZahtev(z.id), 'Predlog je povučen.');
  const odbij = (z: ZahtevKalendara) => (odbijanje = z);

  /** A dragged activity becomes a proposal; only confirmed ones can be dragged. */
  function pomeriBlok(b: Blok, naDatum: string, naOdMin: number | null) {
    if (!podaci || b.stanje !== 'potvrdjen' || !('id' in b.dogadjaj)) return;
    const dog = podaci.dogadjaji.find((x) => x.id === (b.dogadjaj as Dogadjaj).id);
    if (dog) pomeranje = { tip: 'aktivnost', dogadjaj: dog, saDatum: b.datum, naDatum, naOdMin };
  }

  function otvoriStavku(s: Stavka) {
    location.href = putanje.stavka(s.id);
  }
</script>

{#if greska}
  <p class="error">Podaci nisu učitani: {greska}</p>
{:else if !podaci || !status}
  <p class="loading">Učitavam…</p>
{:else}
  {@const d = podaci}
  <header class="glava rise">
    <p class="eyebrow">Kalendar</p>
    <h1>Kod koga je dete</h1>
  </header>

  <section class="sada card rise" style="--i: 1; --boja: {bojaRoditelja(d, status.kod)}">
    <span class="sada-krug" aria-hidden="true"></span>
    <span class="sada-tekst">
      <span class="sada-glavno">Sada je kod {genitivRoditelja(d, status.kod)}</span>
      <span class="dim">{status.sledeca ? sledecaTekst(d, status.sledeca, sada) : 'Dalje u kalendaru nije ništa upisano.'}</span>
      {#if danasAktivnosti.length}
        <span class="danas-akt">
          Danas:
          {#each danasAktivnosti as b, i (b.kljuc)}{i ? ', ' : ' '}<b style="color: {bojaVrste(b.dogadjaj.vrsta)}">{b.dogadjaj.naziv}</b>
            {b.ceoDan ? '' : `u ${hhmm(b.odMin)}`}{/each}
        </span>
      {/if}
    </span>
  </section>

  {#if naTebi.length || tvoji.length}
    <section class="zahtevi rise" style="--i: 2" id="zahtevi" aria-label="Predlozi">
      {#if naTebi.length}
        <h2 class="naslov-sekcije"><span class="mehur">{naTebi.length}</span> Čeka tvoju potvrdu</h2>
        {#each naTebi as z (z.id)}
          <ZahtevKartica podaci={d} zahtev={z} moj={false} {sada} onPrihvati={prihvati} onOdbij={odbij} onPovuci={povuci} />
        {/each}
      {/if}
      {#if tvoji.length}
        <h2 class="naslov-sekcije">Čeka {d.drugi.oznakaAkuzativ}</h2>
        {#each tvoji as z (z.id)}
          <ZahtevKartica podaci={d} zahtev={z} moj={true} {sada} onPrihvati={prihvati} onOdbij={odbij} onPovuci={povuci} />
        {/each}
      {/if}
    </section>
  {/if}

  <section class="alati rise" style="--i: 3" aria-label="Kalendar">
    <div class="alati-red">
      <button class="nav-dugme" aria-label="Nazad" onclick={() => pomeri(-1)}>‹</button>
      <button class="nav-dugme" aria-label="Napred" onclick={() => pomeri(1)}>›</button>
      <h2 class="mesec-naziv">{naslovPrikaza}</h2>
      <button class="chip chip-toggle danas-dugme" class:is-active={vidiDanas && izabran === danas} onclick={idiNaDanas}>Danas</button>
    </div>
    <div class="alati-red">
      <div class="prikazi" role="tablist" aria-label="Prikaz">
        {#each [['dan', 'Dan'], ['nedelja', uski ? '3 dana' : 'Nedelja'], ['mesec', 'Mesec'], ['raspored', 'Raspored']] as [k, naziv] (k)}
          <button role="tab" class="prikaz-dugme" aria-selected={prikaz === k} onclick={() => izaberiPrikaz(k as Prikaz)}>{naziv}</button>
        {/each}
      </div>
      <span class="dodaj">
        <button class="btn mali" onclick={() => (aktivnost = { vrsta: 'dodaj', datum: izabran })}>+ Aktivnost</button>
        <button class="btn btn-ghost mali" onclick={() => (predlog = { vrsta: 'dodaj', datum: izabran })}>+ Boravak</button>
      </span>
    </div>
    <div class="legenda">
      {#each [d.ja, d.drugi] as r (r.id)}
        <span><i class="dot" style="background: var(--{r.boja})"></i>kod {r.oznakaGenitiv}</span>
      {/each}
      {#each VRSTE_DOGADJAJA as v (v.kljuc)}
        <span><i class="kvadrat" style="background: {v.boja}"></i>{v.naziv}</span>
      {/each}
      <span><i class="prelaz-legenda">⇄</i>ide kod drugog roditelja</span>
      <span><i class="uzorak ceka-uzorak"></i>čeka potvrdu</span>
    </div>
  </section>

  {#if prikaz === 'nedelja' || prikaz === 'dan'}
    <div class="rise" style="--i: 4">
      <NedeljaPrikaz
        podaci={d}
        dani={daniNedelje}
        {danas}
        {sada}
        {izabran}
        {skrolKljuc}
        onDan={prikaz === 'nedelja' ? otvoriDan : izaberiDan}
        onPojava={(x) => (pregled = x)}
        onSlot={(datum, vreme) => {
          izabran = datum;
          aktivnost = { vrsta: 'dodaj', datum, od: vreme };
        }}
        onStavka={otvoriStavku}
        onPrelazak={(datum, pp) => (prelazakIzbor = { datum, pp })}
        onPomeriAktivnost={(b, datum, odMin) => pomeriBlok(b, datum, odMin)}
        onPomeriPrelazak={(datum, pp, novMin) => (pomeranje = { tip: 'prelazak', datum, pp, novMin })}
      />
      <p class="pomoc">
        Klik na prazno mesto predlaže aktivnost u to vreme, a klik na aktivnost otvara detalje. Aktivnost ili prelazak
        možeš da prevučeš na drugo vreme; to je predlog.{#if prikaz === 'nedelja'}&nbsp;Klik na dan
          u zaglavlju otvara taj dan.{/if}
      </p>
    </div>
  {:else if prikaz === 'raspored'}
    <div class="rise" style="--i: 4">
      <RasporedPrikaz podaci={d} od={fokus} brojDana={RASPORED_DANA} {sada} onPojava={(x) => (pregled = x)} onStavka={otvoriStavku} />
    </div>
  {:else}
    <MesecPrikaz
      podaci={d}
      {mreza}
      {mesec}
      {danas}
      {izabran}
      aktivnosti={aktivnostiMeseca}
      {daniNaCekanju}
      {stavkePoDanu}
      onDan={izaberiDan}
      onPomeri={(b, datum) => pomeriBlok(b, datum, null)}
    />
  {/if}

  <IzabraniDan
    podaci={d}
    {izabran}
    {prikaz}
    {sada}
    segmenti={daniSegmenti}
    aktivnosti={aktivnostiDana}
    zahtevi={zahteviDana}
    stavke={stavkePoDanu.get(izabran)}
    onPrikazDana={() => otvoriDan(izabran)}
    onNovaAktivnost={() => (aktivnost = { vrsta: 'dodaj', datum: izabran })}
    onNoviBoravak={() => (predlog = { vrsta: 'dodaj', datum: izabran })}
    onIzmeniBoravak={(b) => (predlog = { vrsta: 'izmeni', boravak: b })}
    onObrisiBoravak={(b) => (predlog = { vrsta: 'obrisi', boravak: b })}
    onDetalji={(x) => (pregled = x)}
    onPrihvati={prihvati}
    onOdbij={odbij}
    onPovuci={povuci}
  />

  {#if istorija.length}
    <IstorijaPromena podaci={d} {istorija} {sada} />
  {/if}

  {#if prelazakIzbor}
    <PregledDijalog
      podaci={d}
      prelazak={prelazakIzbor}
      onDrugoVreme={(b) => (predlog = { vrsta: 'izmeni', boravak: b })}
      onZatvori={() => (prelazakIzbor = null)}
    />
  {/if}

  {#if pregled}
    <PregledDijalog
      podaci={d}
      pojava={pregled}
      onPrihvati={prihvati}
      onOdbij={odbij}
      onPovuci={povuci}
      onIzmeni={(dog) => (aktivnost = { vrsta: 'izmeni', dogadjaj: dog })}
      onObrisi={(dog) => (aktivnost = { vrsta: 'obrisi', dogadjaj: dog })}
      onZatvori={() => (pregled = null)}
    />
  {/if}

  {#if pomeranje && iz}
    <PomeriDijalog
      pomeranje={pomeranje}
      podaci={d}
      izvor={iz}
      onGotovo={async (t) => {
        await ucitaj();
        javi(t);
      }}
      onZatvori={() => (pomeranje = null)}
    />
  {/if}

  {#if aktivnost}
    <PredlogAktivnosti
      rezim={aktivnost}
      podaci={d}
      onPosalji={async (ulaz) => {
        await iz!.predloziDogadjaj(ulaz);
        await ucitaj();
        javi(`Predlog je poslat. Čeka da ${d.drugi.oznaka.toLocaleLowerCase('sr')} prihvati.`);
      }}
      onZatvori={() => (aktivnost = null)}
    />
  {/if}

  {#if predlog}
    <PredlogKalendara
      rezim={predlog}
      ja={d.ja}
      drugi={d.drugi}
      onPosalji={async (ulaz) => {
        await iz!.predloziKalendar(ulaz);
        await ucitaj();
        javi(`Predlog je poslat. Čeka da ${d.drugi.oznaka.toLocaleLowerCase('sr')} prihvati.`);
      }}
      onZatvori={() => (predlog = null)}
    />
  {/if}

  {#if odbijanje}
    {@const z = odbijanje}
    <RazlogDijalog
      naslov="Odbij predlog"
      opis={opisZahteva(d, z).redovi.join(' · ')}
      polje={`Zašto ne? ${d.drugi.oznaka} će videti odgovor.`}
      dugme="Odbij"
      onPotvrdi={(razlog) => uradi((iz) => iz.odbijZahtev(z.id, razlog), 'Predlog je odbijen.')}
      onZatvori={() => (odbijanje = null)}
    />
  {/if}
{/if}

{#if poruka}<div class="poruka" role="status">{poruka}</div>{/if}

<style>
  .glava {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    margin-bottom: 1.2rem;
  }

  .glava h1 {
    font-size: clamp(1.8rem, 5.5vw, 2.6rem);
  }

  /* ---------- Now ---------- */

  .sada {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1rem;
    border-color: color-mix(in srgb, var(--boja) 40%, transparent);
    background: linear-gradient(120deg, color-mix(in srgb, var(--boja) 10%, transparent), transparent 70%), var(--surface);
  }

  .sada-krug {
    width: 1rem;
    height: 1rem;
    border-radius: 50%;
    flex-shrink: 0;
    background: var(--boja);
    box-shadow: 0 0 0 5px color-mix(in srgb, var(--boja) 18%, transparent);
  }

  .sada-tekst {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
  }

  .sada-glavno {
    font-size: 1.2rem;
    font-weight: 600;
  }

  /* ---------- Requests ---------- */

  .zahtevi {
    display: flex;
    flex-direction: column;
    gap: 0.7rem;
    margin-bottom: 1rem;
  }

  .naslov-sekcije {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 1.05rem;
    margin-top: 0.3rem;
  }

  .mehur {
    display: grid;
    place-items: center;
    min-width: 1.5rem;
    height: 1.5rem;
    border-radius: 999px;
    background: var(--warn);
    color: var(--on-accent);
    font-size: 0.8rem;
  }

  .mali {
    padding: 0.4rem 0.8rem;
    font-size: 0.74rem;
  }

  /* ---------- Toolbar and views ---------- */

  .mesec-naziv {
    font-size: 1.2rem;
    min-width: 9.5rem;
    text-align: center;
  }

  .nav-dugme {
    width: 2rem;
    height: 2rem;
    border-radius: 50%;
    border: 1px solid var(--border-strong);
    font-size: 1.1rem;
    line-height: 1;
    color: var(--text-dim);
  }

  .nav-dugme:hover {
    color: var(--text);
    border-color: var(--text-dim);
  }

  .legenda {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem 1.1rem;
    font-size: 0.8rem;
    color: var(--text-dim);
    margin-bottom: 0.8rem;
  }

  .legenda span {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
  }

  .uzorak {
    width: 0.9rem;
    height: 0.6rem;
    border-radius: 2px;
  }

  .ceka-uzorak {
    border: 1.5px dashed var(--warn);
  }

  .pomoc {
    font-size: 0.82rem;
    color: var(--text-faint);
  }

  .poruka {
    position: fixed;
    left: 50%;
    bottom: calc(1.5rem + var(--donja-traka));
    transform: translateX(-50%);
    z-index: 1100;
    max-width: min(92vw, 28rem);
    padding: 0.7rem 1rem;
    border-radius: var(--radius-sm);
    background: var(--text);
    color: var(--bg);
    font-size: 0.9rem;
    box-shadow: 0 16px 40px -16px rgba(0, 0, 0, 0.6);
  }

  .alati {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
    margin-bottom: 0.8rem;
  }

  .alati-red {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
  }

  .alati .mesec-naziv {
    min-width: 0;
    text-align: left;
    font-size: 1.15rem;
    margin-right: auto;
  }

  .prikazi {
    display: flex;
    gap: 0.2rem;
    padding: 0.25rem;
    border-radius: 999px;
    background: var(--surface-hover);
    border: 1px solid var(--border);
  }

  .prikaz-dugme {
    padding: 0.35rem 0.85rem;
    border-radius: 999px;
    font-size: 0.86rem;
    color: var(--text-dim);
  }

  .prikaz-dugme[aria-selected='true'] {
    background: var(--bg-raised);
    color: var(--text);
    box-shadow: 0 2px 10px -4px rgba(0, 0, 0, 0.4);
  }

  .dodaj {
    display: flex;
    gap: 0.4rem;
    margin-left: auto;
  }

  .kvadrat {
    display: inline-block;
    width: 0.7rem;
    height: 0.7rem;
    border-radius: 3px;
  }

  .danas-akt {
    font-size: 0.9rem;
    color: var(--text-dim);
  }

  .danas-akt b {
    font-weight: 600;
  }

  .prelaz-legenda {
    font-style: normal;
    font-weight: 700;
    color: var(--text);
  }
</style>
