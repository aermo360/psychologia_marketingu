// Automatyczne linkowanie wewnętrzne w treści wpisów (render-time, bez zmian w Strapi).
//
// Artykuły z SenseAI przychodzą bez linków do innych wpisów (stan 2026-12-19: 0 linków
// między 46 artykułami). Ten moduł przy buildzie linkuje pierwsze wystąpienie frazy
// do pasującego wpisu lub huba. Nowe artykuły dostają linki automatycznie — wystarczy
// dopisać ich frazy do LINK_TARGETS.
//
// Składnia fraz: słowa oddzielone spacją; `*` na końcu słowa = dowolna polska końcówka
// (np. "heurystyk*" łapie heurystyka/heurystyki/heurystykami). Słowo bez `*` musi się
// kończyć na granicy słowa. Kolejność ma znaczenie: bardziej szczegółowe frazy wyżej.

type Target = { href: string; slug?: string; phrases: string[] };

const LINK_TARGETS: Target[] = [
    // Huby studiów
    { href: "/marketing-behawioralny/", phrases: ["studi* z marketingu behawioralnego"] },
    { href: "/studia-online/", phrases: ["studi* podyplomow* online", "studi* online"] },
    // Wpisy — najpierw frazy wielowyrazowe, które zawierają inne frazy
    { href: "/blog/psychologia-w-biznesie/", slug: "psychologia-w-biznesie", phrases: ["psychologi* w biznesie", "psychologi* biznesu"] },
    { href: "/blog/heurystyki-nielsena/", slug: "heurystyki-nielsena", phrases: ["heurystyk* nielsena"] },
    { href: "/blog/perswazja-a-manipulacja/", slug: "perswazja-a-manipulacja", phrases: ["perswazj* a manipulacj*", "manipulacj*"] },
    { href: "/blog/studia-podyplomowe-z-psychologii/", slug: "studia-podyplomowe-z-psychologii", phrases: ["studi* podyplomow* z psychologii"] },
    { href: "/blog/marketing-studia-jak-wybrac/", slug: "marketing-studia-jak-wybrac", phrases: ["studi* marketingow*", "studi* z marketingu"] },
    { href: "/blog/targetowanie-behawioralne/", slug: "targetowanie-behawioralne", phrases: ["targetowani* behawioraln*", "reklam* behawioraln*"] },
    { href: "/blog/ekonomia-behawioralna/", slug: "ekonomia-behawioralna", phrases: ["ekonomi* behawioraln*", "ograniczon* racjonalnoś*"] },
    { href: "/blog/marketing-behawioralny-analiza-zachowan/", slug: "marketing-behawioralny-analiza-zachowan", phrases: ["marketing* behawioraln*"] },
    { href: "/blog/bledy-poznawcze-zakupy-decyzje/", slug: "bledy-poznawcze-zakupy-decyzje", phrases: ["b[łl][ęą]d* poznawcz*"] },
    { href: "/blog/efekt-potwierdzenia/", slug: "efekt-potwierdzenia", phrases: ["efekt* potwierdzenia", "b[łl][ęą]d* konfirmacji"] },
    { href: "/blog/efekt-zakotwiczenia/", slug: "efekt-zakotwiczenia", phrases: ["efekt* zakotwiczenia", "zakotwiczeni*"] },
    { href: "/blog/efekt-aureoli/", slug: "efekt-aureoli", phrases: ["efekt* aureoli", "efekt* halo"] },
    { href: "/blog/heurystyki/", slug: "heurystyki", phrases: ["heurystyk*", "heurystyce"] },
    { href: "/blog/awersja-do-straty/", slug: "awersja-do-straty", phrases: ["awersj* do strat*"] },
    { href: "/blog/spoleczny-dowod-slusznosci/", slug: "spoleczny-dowod-slusznosci", phrases: ["społeczn* dow[oó]d* słuszności", "dow[oó]d* społeczn*"] },
    { href: "/blog/regula-wzajemnosci/", slug: "regula-wzajemnosci", phrases: ["reguł* wzajemności", "wzajemnoś*"] },
    { href: "/blog/regula-niedostepnosci/", slug: "regula-niedostepnosci", phrases: ["reguł* niedostępności", "niedostępnoś*"] },
    { href: "/blog/zasady-cialdiniego-marketing/", slug: "zasady-cialdiniego-marketing", phrases: ["cialdini*"] },
    { href: "/blog/perswazja/", slug: "perswazja", phrases: ["perswazj*"] },
    { href: "/blog/nudge/", slug: "nudge", phrases: ["nudge*", "architektur* wyboru"] },
    { href: "/blog/kahneman-system-1-system-2/", slug: "kahneman-system-1-system-2", phrases: ["system* 1 i system* 2", "kahneman*", "system* 1"] },
    { href: "/blog/dysonans-poznawczy/", slug: "dysonans-poznawczy", phrases: ["dysonans*"] },
    { href: "/blog/psychologia-cen/", slug: "psychologia-cen", phrases: ["psychologi* cen", "psychologi* ceny", "cen* psychologiczn*"] },
    { href: "/blog/paradoks-wyboru/", slug: "paradoks-wyboru", phrases: ["paradoks* wyboru"] },
    { href: "/blog/fomo-w-marketingu/", slug: "fomo-w-marketingu", phrases: ["fomo"] },
    { href: "/blog/dark-patterns/", slug: "dark-patterns", phrases: ["dark pattern*"] },
    { href: "/blog/psychologia-kolorow-w-marketingu/", slug: "psychologia-kolorow-w-marketingu", phrases: ["psychologi* kolor*"] },
    { href: "/blog/archetypy-marki/", slug: "archetypy-marki", phrases: ["archetyp* mark*", "archetyp*"] },
    { href: "/blog/model-aida/", slug: "model-aida", phrases: ["model* aida", "aida"] },
    { href: "/blog/lejek-marketingowy-swiadomosc-lojalnosc/", slug: "lejek-marketingowy-swiadomosc-lojalnosc", phrases: ["lej* marketingow*", "lejk* sprzedażow*"] },
    { href: "/blog/testy-ab/", slug: "testy-ab", phrases: ["test* a/b"] },
    { href: "/blog/segmentacja-psychograficzna/", slug: "segmentacja-psychograficzna", phrases: ["segmentacj* psychograficzn*"] },
    { href: "/blog/marketing-sensoryczny/", slug: "marketing-sensoryczny", phrases: ["marketing* sensoryczn*"] },
    { href: "/blog/badania-jakosciowe/", slug: "badania-jakosciowe", phrases: ["bada* jakościow*"] },
    { href: "/blog/badania-ux-potrzeby-uzytkownikow/", slug: "badania-ux-potrzeby-uzytkownikow", phrases: ["bada* ux", "ux research", "user experience"] },
    { href: "/blog/badania-marketingowe/", slug: "badania-marketingowe", phrases: ["bada* marketingow*"] },
    { href: "/blog/programy-lojalnosciowe/", slug: "programy-lojalnosciowe", phrases: ["program* lojalnościow*", "lojalnoś* klient*"] },
    { href: "/blog/piramida-maslowa-w-marketingu/", slug: "piramida-maslowa-w-marketingu", phrases: ["piramid* maslowa", "maslow*"] },
    { href: "/blog/customer-experience-lojalnosc/", slug: "customer-experience-lojalnosc", phrases: ["customer experience", "doświadczeni* klient*"] },
    { href: "/blog/storytelling-marketingu-relacje-klientami/", slug: "storytelling-marketingu-relacje-klientami", phrases: ["storytelling*"] },
    { href: "/blog/neuromarketing-badania-mozgu-reklama/", slug: "neuromarketing-badania-mozgu-reklama", phrases: ["neuromarketing*", "eye tracking*", "eyetracking*"] },
    { href: "/blog/psychologia-konsumenta-decyzje-zakupowe/", slug: "psychologia-konsumenta-decyzje-zakupowe", phrases: ["psychologi* konsument*", "decyzj* zakupow*", "zachowa* konsumenck*"] },
    { href: "/blog/psychologia-sprzedazy/", slug: "psychologia-sprzedazy", phrases: ["psychologi* sprzedaży"] },
    { href: "/blog/employer-branding-doswiadczenie-pracownika/", slug: "employer-branding-doswiadczenie-pracownika", phrases: ["employer branding*"] },
    { href: "/blog/sztuczna-inteligencja-marketingu/", slug: "sztuczna-inteligencja-marketingu", phrases: ["sztuczn* inteligencj*"] },
    { href: "/blog/dofinansowanie-studiow-podyplomowych/", slug: "dofinansowanie-studiow-podyplomowych", phrases: ["dofinansowani*"] },
    // Główna fraza kierunku → strona główna (money page)
    { href: "/", phrases: ["psychologi* marketingu"] },
];

const MAX_LINKS = 8;
const L = "\\p{L}\\p{N}";

const phraseToSource = (phrase: string): string =>
    phrase
        .split(" ")
        .map((w) => (w.endsWith("*") ? `${w.slice(0, -1)}[${L}]*` : `${w.replace(/[/]/g, "\\/")}(?![${L}])`))
        .join("\\s+");

const compiled = LINK_TARGETS.map((t) => ({
    ...t,
    re: new RegExp(`(?<![${L}])(?:${t.phrases.map(phraseToSource).join("|")})`, "iu"),
}));

const BLOCKING = new Set(["a", "h1", "h2", "h3", "h4", "h5", "h6", "blockquote", "figcaption", "code", "pre", "th", "button"]);
const CONTAINERS = new Set(["p", "li", "td"]);

/**
 * Linkuje pierwsze wystąpienie każdej frazy (po jednym linku na cel, maks. MAX_LINKS)
 * w tekście akapitów, list i komórek tabel. Pomija nagłówki, istniejące linki, answer-box
 * (blockquote) i link do bieżącego wpisu. Cele-wpisy, których nie ma w `existingSlugs`,
 * są pomijane, żeby nie tworzyć linków do 404.
 */
export function addInternalLinks(html: string, currentSlug: string, existingSlugs: Set<string>): string {
    const targets = compiled.filter(
        (t) => (!t.slug || (t.slug !== currentSlug && existingSlugs.has(t.slug))) && !html.includes(`href="${t.href}"`),
    );
    const used = new Set<string>();
    let blocking = 0;
    let containers = 0;
    let count = 0;

    const parts = html.split(/(<[^>]+>)/);
    for (let i = 0; i < parts.length; i++) {
        const part = parts[i];
        if (!part) continue;
        if (part.startsWith("<")) {
            const m = part.match(/^<\s*(\/)?\s*([a-zA-Z0-9]+)/);
            if (!m) continue;
            const tag = m[2].toLowerCase();
            const closing = !!m[1];
            const selfClosing = part.endsWith("/>");
            if (selfClosing) continue;
            if (BLOCKING.has(tag)) blocking = Math.max(0, blocking + (closing ? -1 : 1));
            if (CONTAINERS.has(tag)) containers = Math.max(0, containers + (closing ? -1 : 1));
            continue;
        }
        if (blocking > 0 || containers === 0 || count >= MAX_LINKS) continue;

        let text = part;
        let out = "";
        while (count < MAX_LINKS) {
            let best: { idx: number; len: number; t: (typeof targets)[number] } | null = null;
            for (const t of targets) {
                if (used.has(t.href)) continue;
                const m = t.re.exec(text);
                if (m && (best === null || m.index < best.idx)) best = { idx: m.index, len: m[0].length, t };
            }
            if (!best) break;
            used.add(best.t.href);
            count++;
            out += text.slice(0, best.idx) + `<a href="${best.t.href}">${text.slice(best.idx, best.idx + best.len)}</a>`;
            text = text.slice(best.idx + best.len);
        }
        parts[i] = out + text;
    }
    return parts.join("");
}
