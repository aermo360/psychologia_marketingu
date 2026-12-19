// Wspólne helpery wykładowców: slug podstrony /wykladowcy/<slug>/ i przypisanie autora wpisu.

const deburr = (s: string) =>
    s.toLowerCase()
        .replace(/[ąàáâ]/g, "a").replace(/ć/g, "c").replace(/[ęèé]/g, "e").replace(/ł/g, "l")
        .replace(/ń/g, "n").replace(/[óòô]/g, "o").replace(/ś/g, "s").replace(/[żź]/g, "z");

/** "Dr hab. Adriana Merta-Staszczak" → "adriana-merta-staszczak" (bez tytułów naukowych). */
export const lecturerSlug = (name: string): string =>
    deburr(name)
        .replace(/\b(dr|hab|inz|prof|mgr|uczelni)\b\.?/g, " ")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

export const lecturerPath = (name: string): string => `/wykladowcy/${lecturerSlug(name)}/`;

// Autor wpisu: CMS `author_name` wygrywa; potem ręczne przypisanie po slugu; domyślnie Arkadiusz Morawski.
export const AUTHOR_KEYWORD_BY_SLUG: Record<string, string> = {
    "zasady-cialdiniego-marketing": "krzy",
    "psychologia-konsumenta-decyzje-zakupowe": "krzy",
    "storytelling-marketingu-relacje-klientami": "krzy",
    "marketing-behawioralny-analiza-zachowan": "krzy",
    "bledy-poznawcze-zakupy-decyzje": "krzy",
    "psychologia-marketingu-umysl-klienta": "krzy",
};

export function findAuthorLecturer(article: { slug?: string; author_name?: string }, lecturers: any[]): any | undefined {
    const keyword = AUTHOR_KEYWORD_BY_SLUG[article.slug || ""] || "moraw";
    return lecturers.find((l: any) =>
        article.author_name ? l?.name === article.author_name : (l?.name || "").toLowerCase().includes(keyword),
    );
}
