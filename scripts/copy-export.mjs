/**
 * `npm run copy:export` — write every word on the site into copy-review/.
 *
 * One deck per language, split into parts, because a copy pass is a language job: the
 * Croatian deck is the one that carries the audience, and it can be handed to a reviewer
 * whole rather than walking them through 779 strings one at a time.
 *
 * What is NOT in here, on purpose: the survey answer slugs and the other machine keys
 * (see MACHINE_KEYS), and the prose inside about/contact/privacy markup — those three
 * pages go to a separate read-only file, because inline links and <strong> cut their
 * sentences into fragments, and a fragment is not copy.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { render } from "./copy-lib.mjs";
import { ROOT, sectionsFor, unplaceable } from "./copy-sources.mjs";

const OUT_DIR = join(ROOT, "copy-review");
/** Roughly the most text a chat model will return intact in a single reply. */
const MAX_PART_BYTES = 22_000;

const HEADERS = {
  hr: `# Kyuro — cijeli tekst stranice (hrvatski)

Ovo je SAV tekst koji posjetitelj vidi na kyuro.tech, podijeljen u nekoliko dijelova.
Generirano iz izvornog koda — uredite ovdje i vratite natrag u kod jednom naredbom.

## Pravila za uređivanje — molim pročitati prije prve izmjene

1. **Ne dirajte retke \`=== ključ ===\`.** Oni su adresa teksta u kodu. Promijenjen
   ili obrisan ključ znači da se taj tekst ne može vratiti natrag.
2. **Ne dodajte i ne brišite unose.** Ako neki tekst treba nestati sa stranice, recite
   to — to je izmjena koda, ne teksta.
3. **Vratite CIJELI dio**, iste strukture. Mijenja se samo tekst ispod ključeva.

## Pravila glasa i ponude — ovo su odluke, ne stil

- Obraćanje je **na Vi**, s velikim V, dosljedno kroz cijelu stranicu.
- **Jedina cijena koja se smije pojaviti je €399** (Blueprint). Sprint je uvijek
  "fiksna cijena", nikad iznos, nikad raspon, nikad "od".
- Nazivi su **Fit Call · Blueprint · Sprint** — svugdje isti, bez sinonima.
- **Bez izmišljenih brojki**: nema postotaka, prosjeka, broja klijenata ni recenzija
  kojih nema. Brojke u primjerima rada su stvarne i ostaju kakve jesu.
- Kyuro **ne prodaje izradu web stranica ni održavanje po mjesecu**. Ako neka
  rečenica to implicira, to je greška.
- Ton: mirno, konkretno, bez marketinškog naboja i bez uskličnika.

## Jedna tipografska molba

Izbjegavajte rečenicu koja završi jednom dugom riječi koja onda ostane sama u zadnjem
redu. Ovih devet mjesta to još rade i najlakše se rješavaju drukčijom formulacijom:

- \`i18n.hr.beforeAfter.headingEm\` — "Sve je već napravljeno."
- \`i18n.hr.demo.headingEm\` — "jednim razgovorom."
- "Tko radi posao" · "Plaća i doprinosi" · "često uvjet suradnje" · "oni drže ključeve"
  (redovi u tablici usporedbe na /cijene)
- \`content.capabilities.hr.automatizacija.name\` — "Automatizacija ponavljajućih zadataka"
- kartica djelatnosti "Posao znate. Ali ponude se pišu navečer."
- kartica platforme "Kad treba brzo i pregledno."
`,
  en: `# Kyuro — the entire site copy (English)

Every word a visitor sees on the /en/ side of kyuro.tech, split into parts. Generated
from source; edit here and push it back into the code with one command.

English is the secondary language — Croatian carries the audience. Keep this consistent
with the Croatian deck rather than letting it drift into its own voice.

## Editing rules

1. **Never touch the \`=== key ===\` lines.** They are the address of the string in the
   source. A changed key cannot be written back.
2. **Do not add or remove entries.** Removing text from the site is a code change.
3. **Return the whole part**, same structure. Only the text under each key changes.

## Voice and offer rules — these are decisions, not style

- **€399 is the only price that may appear.** The sprint is always "fixed price".
- Names are **Fit Call · Blueprint · Sprint**, everywhere, no synonyms.
- **No invented numbers**: no percentages, averages, client counts or testimonials we
  do not have. The figures inside the case studies are real and stay as they are.
- Kyuro does not sell websites or monthly care plans. A sentence implying either is a bug.
- Tone: calm, concrete, no marketing lift, no exclamation marks.
`,
};

/** The three pages whose prose lives in markup — shown for context, not round-trippable. */
function readOnlyPages(lang) {
  const base = lang === "hr" ? join(ROOT, "src", "pages") : join(ROOT, "src", "pages", "en");
  const lines = [
    `# ${lang === "hr" ? "Tekst koji živi u kodu stranice — samo za čitanje" : "Prose that lives inside page markup — read-only"}`,
    "",
    lang === "hr"
      ? "Ove stranice drže rečenice u samoj datoteci stranice, omotane oko poveznica i"
      : "These pages keep their sentences in the page file, wrapped around links and bold",
    lang === "hr"
      ? "podebljanog teksta, pa se ne mogu vratiti automatski. Prijedloge napišite u odgovoru"
      : "runs, so they cannot be written back automatically. Suggest rewrites in your reply",
    lang === "hr" ? "i primijenit ćemo ih ručno." : "and they get applied by hand.",
    "",
  ];
  for (const page of ["about.astro", "contact.astro", "privacy.astro"]) {
    let text;
    try {
      text = readFileSync(join(base, page), "utf8");
    } catch {
      continue;
    }
    const prose = text
      .replace(/^---[\s\S]*?---/, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\{[^}]*\}/g, " ")
      .replace(/[ \t]+/g, " ")
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.length > 30 && /\p{L}/u.test(line));
    if (prose.length === 0) continue;
    lines.push(`## ${lang === "hr" ? "" : "en/"}${page}`, "", ...prose, "");
  }
  return lines.join("\n");
}

/** Group sections into parts small enough that a chat model returns one intact. */
function chunk(sections) {
  const parts = [[]];
  let budget = 0;
  for (const section of sections) {
    if (section.entries.size === 0) continue;
    const size = [...section.entries].reduce((n, [k, v]) => n + k.length + v.length + 12, 0);
    if (budget > 0 && budget + size > MAX_PART_BYTES) {
      parts.push([]);
      budget = 0;
    }
    parts.at(-1).push(section);
    budget += size;
  }
  return parts;
}

async function main() {
  mkdirSync(OUT_DIR, { recursive: true });

  for (const lang of ["hr", "en"]) {
    const parts = chunk(await sectionsFor(lang));
    parts.forEach((part, i) => {
      const n = i + 1;
      const count = part.reduce((sum, s) => sum + s.entries.size, 0);
      const covers = part.map((s) => s.title).join(" · ");
      const header =
        `${HEADERS[lang]}\n---\n\n**${lang === "hr" ? "Dio" : "Part"} ${n} / ${parts.length}` +
        ` — ${count} ${lang === "hr" ? "unosa" : "entries"}.**\n\n${covers}\n`;
      const out = join(OUT_DIR, `${lang}-${String(n).padStart(2, "0")}.txt`);
      writeFileSync(out, render(header, part));
      console.log(`${out} — ${count} entries`);
    });

    const pagesFile = join(OUT_DIR, `${lang}-pages-readonly.txt`);
    writeFileSync(pagesFile, readOnlyPages(lang) + "\n");
    console.log(`${pagesFile} — read-only prose`);

    // Never let a drop be silent. An export that quietly omits 31 strings — the primary
    // call to action among them — reads exactly like an export that covered everything,
    // and the reviewer signs off on a pass that never saw them.
    const missing = await unplaceable(lang);
    if (missing.length > 0) {
      console.log(`\n⚠️  ${missing.length} string(s) NOT offered for review in ${lang}:`);
      for (const key of missing) console.log(`      ${key}`);
      console.log("    They cannot be located unambiguously in their source file — edit those by hand.\n");
    }
  }
}

await main();
