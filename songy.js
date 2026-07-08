// ================================================================
// SONGY.JS — Hemeroid Revival Band
// ================================================================
// Jak přidat nový song:
//   1. Zkopíruj blok { ... } níže
//   2. Vlož ho na konec seznamu (před poslední ])
//   3. Ulož soubor
//   4. Song se automaticky zobrazí na webu
//
// Styly karet (střídají se automaticky):
//   "light"   — světlá karta, černý text
//   "red"     — červené pozadí, stencil efekt
//   "yellow"  — žlutá běžící páska nahoře
//   "dark"    — tmavá jako notes/rukopis
// ================================================================

const SONGY = [

  {
    cislo: "01",
    nazev: "Prokope se ledem",
    rok: "2025",
    ukazka: "Prokope se ledem vždycky o den dřív\nsedí na poradě, kouká do zdi...",
    text: `Sloka 1:
Prokope se ledem vždycky o den dřív
sedí na poradě, kouká do zdi
kolem něj mladý tváře plný plánů
on ví jak to dopadne — jako vždycky

Sloka 2:
Melou horký vzduch a kreslí grafy
on počítá úniky ke dveřím
nadšení jim z pusy teče na stoly
on si vzpomíná — taky tak blbnul přím

Refrén:
Prokope se ledem, vždycky o den dřív
než ostatní pochopí — on už odešel
prokope se ledem, vždycky o den dřív
a za tím ledem není nic

Sloka 3:
Někdo řekne synergie, někdo přidaná hodnota
on přidá do kávy, přežvýká to znova
rok co rok ta stejná hra
jen hráči se mění — výsledek ne

Outro:
O den dřív. O den dřív.
Vždycky o den dřív.`
  },

  {
    cislo: "02",
    nazev: "Hjundaj",
    rok: "2023",
    ukazka: "Kdo koupí si Hyundaje\nten na vždycky kunda je...",
    text: `Intro:
Značky, světla a pruhy
Různých šipek druhy
Kam nejezdit kam se schovat
A kde nesmím zaparkovat

Refrén:
Kdo koupí si Hyundaje
ten na vždycky kunda je
Kdo koupí si Hyundaje
ten na vždycky kunda je

Sloka 2:
Já mám prostě super káru
Lak a chrom, no žádnou škváru
Je to auto cely korejsky
Co neumí hebrejsky

Refrén:
Kdo koupí si Hyundaje ...

Sloka 3:
Jedu, zahnu, neblikám
Mezi pruhy unikám
Cinká na mě tramvaják
Ukáplo mu na maják

Refrén:
Kdo koupí si Hyundaje ...

Sloka 4:
Značky, světla a pruhy
Různých šipek druhy
Kam nejezdit kam se schovat
A kde nesmím zaparkovat

Refrén:
Kdo koupí si Hyundaje ...

. . . a pak taky Toyota pro každýho kokota`
  },

  {
    cislo: "03",
    nazev: "Název songu",
    rok: "2025",
    ukazka: "Sem dej první verš nebo refrén — pár řádků co vystihnou song.",
    text: `Sloka 1:
Text songu...

Refrén:
Text refrenu...`
  },

  {
    cislo: "04",
    nazev: "Název songu",
    rok: "2025",
    ukazka: "Sem dej první verš nebo refrén — pár řádků co vystihnou song.",
    text: `Sloka 1:
Text songu...

Refrén:
Text refrenu...`
  }

  // --- SEM PŘIDEJ DALŠÍ SONG (nezapomeň čárku za } předchozího) ---

];
