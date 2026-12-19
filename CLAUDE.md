# CLAUDE.md

## Projekt
Strona internetowa studiów podyplomowych "Praktyczny e-marketing" - Politechnika Wrocławska.
Framework: Astro 7 + Tailwind CSS 4 (frontend) + Strapi 5.49 (headless CMS, backend).

## Komendy
Frontend (`frontend/`):
- `npm run dev` — dev server
- `npm run build` — build produkcyjny (statyczny output do `dist/`)
- `npm run preview` — podgląd builda produkcyjnego
- Brak testera i lintera (brak `test`/`lint` w `package.json`)

Backend (`backend/`, Strapi):
- `npm run develop` — dev server + auto content-type builder
- `npm run build` — build panelu admina
- `npm run start` — start produkcyjny

Wymagania Node: frontend ≥22.12 (Astro 7), backend Node 20 (obraz `node:20-alpine`, wspierany przez Strapi 5.49).

W `Dockerfile`/`Dockerfile.prod` (obu projektów) używamy `npm install`, nie `npm ci` — lockfile generowany na macOS pomija natywne linux-musl bindingi (rolldown/oxide), przez co `npm ci` się wywala w kontenerze. Przy CI na Linuksie można wrócić do `npm ci`.

## Struktura i architektura
- Strony w `frontend/src/pages/` - importują Layout, Header, Footer i sekcję
- Sekcje komponentów w `frontend/src/components/sections/`
- Layout wrapper: `<Layout title="..." noindex={true}>`, main z `class="flex-1"`
- Content Collections: `frontend/src/content.config.ts` (od Astro 6 — legacy lokalizacja `content/config.ts` usunięta). Custom loader (`customStrapiLoader`), sterowany przez `STRAPI_URL` (runtime/Docker) lub `PUBLIC_STRAPI_URL` (build-time). Kolekcje: `lecturers`, `articles`. Kolekcja `modules` została świadomie usunięta — dane programu studiów są statyczne (`CurriculumGrid.astro`, `program.astro`), bo Strapi miał nieaktualne dane. Nie podłączaj tego z powrotem do Strapi bez potwierdzenia.
- Huby SEO programu: `/program/`, `/marketing-behawioralny/`, `/rekrutacja/`, `/dla-kogo/` — treść musi być zgodna ze źródłem prawdy (Claude memory: `program-source-of-truth`; adres Na Grobli 15, edycja 2026/2027).
- `docs/seo-strategia.md` — pełna strategia SEO (baseline GSC/Ahrefs, klastry keywordów, plan fazowy, KPI). Sprawdzać przed każdą zmianą treści/SEO.
- Backend `backend/config/server.ts` i `admin.ts` mają defaulty URL — muszą wskazywać na `https://cms.psychologiamarketingu.edu.pl` (nie legacy `praktycznymarketing`, pozostałość po skopiowaniu repo). `.env` na serwerze powinien to nadpisywać, ale defaulty muszą być poprawne jako fallback.
- Konfiguracja nginx (`/etc/nginx/sites-enabled/psychologiamarketingu` na serwerze Hetzner) leży poza repo — zmiany tam nie są śledzone w git, dokumentuj je tutaj jeśli coś zmienisz.
- `materialy/` — źródłowe materiały niepowiązane z kodem aplikacji: oficjalne logotypy PWr (`logotyp/`), oferta studiów (`.docx`). Stare mockupy HTML/PNG (faq, archive, article, code) i `implementation_plan.md` zostały usunięte — treść już dawno przeniesiona do działających stron Astro, `git log`/`git show` ma historię jeśli potrzebna.

## Konwencje i styl kodu
- Nawigacja: desktop nav w Header + mobile menu (oba muszą być aktualizowane razem)
- Stylowanie: Tailwind CSS z custom colors (primary: #d41111), dark mode support
- Max-width container: `max-w-[1280px] mx-auto px-6 lg:px-20`
- Fonty: Inter Variable self-hosted via `@fontsource-variable/inter` (global.css), Material Symbols z Google (subset URL)
- GDPR: Cookie consent banner (`CookieBanner.astro`) dołączony do `Layout.astro` — GA ładuje się tylko po zgodzie (Consent Mode v2)
- Blog jest LIVE i indeksowany (noindex zdjęty) — ma `BlogPosting` + `BreadcrumbList` schema, jest w sitemapie. Artykuły budują się przy `astro build` (`getStaticPaths` ze Strapi) — po publikacji w CMS wymagany rebuild frontu.
- SEO: każda nowa strona publiczna dostaje custom meta description + odpowiednią schema (`BreadcrumbList` minimum; `Course`/`FAQPage`/`Person` gdzie pasuje) i wpis w sitemapie.

## Workflow
- Praca odbywa się bezpośrednio na `main` — brak procesu PR w historii repo. Commituj małymi, opisowymi commitami.
- Sesje Claude Code mogą tworzyć własne branche (wzorzec `claude/<nazwa>`) — nie usuwaj ich bez potwierdzenia.
- Brak CI/CD w repo — deploy przez `docker compose` na serwerze (Hetzner). Zmiana configu backendu (np. `STRAPI_ADMIN_BACKEND_URL`) wymaga rebuildu (`docker compose up -d --build backend`), bo Strapi wypieka te wartości do builda admina.
- Przed deployem backendu rób backup bazy (`backend/.tmp/data.db.bak.<timestamp>` na serwerze).

## Ograniczenia i pułapki
- Nav: desktop (Header) i mobile menu muszą być aktualizowane razem.
- Analityka: **Umami** (self-hosted, `umami.growthhacking.pl`, website ID `9af058a1-0903-4573-8ea3-6c380b08e956`), bez cookies i bez banera zgody. Nie dodawaj trackerów ustawiających cookies ani ładowanych z serwerów firm trzecich — polityka prywatności deklaruje, że serwis nie łączy się z podmiotami trzecimi poza Umami.
- Dane programu studiów (godziny, ECTS) są statyczne celowo — nie synchronizuj ich z powrotem ze Strapi.
- nginx (`/etc/nginx/sites-available/psychologiamarketingu`): `absolute_redirect off` / `port_in_redirect off` zapobiega HTTPS→HTTP downgrade na trailing-slash redirectach (Cloudflare terminuje TLS, nginx nasłuchuje na `:80`) — nie usuwaj tej konfiguracji. `try_files` NIE może mieć fallbacku na `/index.html` — to był powód, dla którego `/nonexistent` zwracał 200 zamiast 404. Poprawnie: `try_files $uri $uri/ $uri.html =404;` + `error_page 404 /404.html;`. `www` ma osobny server block z 301 na apex. Ten nginx obsługuje ~55 domen — przy zmianach zawsze backup, `nginx -t`, potem `systemctl reload` (nie restart).
- **Nie trzymaj ręcznego `frontend/public/sitemap.xml`** — Astro generuje `sitemap-index.xml` + `sitemap-0.xml`. Statyczny plik w `public/` nadpisuje ścieżkę `/sitemap.xml` i zastyga; przez długi czas serwował URL-e `praktycznymarketing.edu.pl` po http, z datą 2025-01-24.
- **Rekrutacja / IRK**: link IRK, edycja i termin zapisów są w jednym pliku `frontend/src/config/rekrutacja.ts`. Przy nowej edycji zmieniasz tylko ten plik. Baner rekrutacji (`RecruitmentBanner.astro`) i badge w hero znikają po `RECRUITMENT_END` — przy pierwszym buildzie po terminie, a wcześniej w przeglądarce.
- **Edycja treści artykułów w Strapi z sesji Claude**: backup `backend/.tmp/data.db`, potem skrypt Node w kontenerze `psychologia-backend` przez Document Service (`createStrapi(await compileStrapi()).load()` → `documents("api::article.article").update()` + `publish()`), z kontrolą, że draft == published. Bez bezpośrednich zapisów SQL do SQLite.
- **FormSubmit** (`/kontakt/`): adres odbiorcy siedzi w `action` formularza (`FORM_ENDPOINT` w `src/pages/kontakt.astro`). Po aktywacji skrzynki FormSubmit daje losowy string — podmienić na `https://formsubmit.co/<losowy-string>`, żeby adresu nie było w HTML. Formularz nie działa, dopóki odbiorca nie kliknie linku aktywacyjnego z pierwszego zgłoszenia.
- **Adresy e-mail w treści**: Cloudflare Email Obfuscation przepisuje `mailto:` na `/cdn-cgi/l/email-protection`, co daje 404 — na psychologii dotyczyło to każdej podstrony (adres był w stopce). Dlatego kontakt idzie przez `/kontakt/`, a adres IOD w polityce prywatności (wymagany przez RODO) jest opakowany w `<!--email_off-->...<!--/email_off-->` — oficjalny wyłącznik Cloudflare.
- **Tytuł SEO wpisów**: `article.meta_title` (limit 54 zn., bo frontend dokleja `| PWr`). Puste = fallback na `title`. Dzięki temu skrócenie tytułu w SERP-ach nie zmienia widocznego H1 — nie skracaj `title`, żeby naprawić długość `<title>`.
- **Linkowanie wewnętrzne wpisów** jest automatyczne, przy buildzie: `frontend/src/lib/internalLinks.ts` linkuje pierwsze wystąpienie frazy do wpisu/huba (maks. 8 na wpis, pomija nagłówki, answer-box i istniejące linki). Teksty z SenseAI przychodzą bez linków — przy nowym temacie dopisz jego frazy do `LINK_TARGETS`, nie wstawiaj linków ręcznie w Strapi.
- **Meta description wpisów** = `excerpt` przycięty do ~158 zn. na granicy zdania (SenseAI pisze excerpty po 260–300 zn.). Pełny excerpt zostaje na kartach w `/blog/`.
- **Podstrony wykładowców** `/wykladowcy/<slug>/` budują się z kolekcji `lecturers` (slug z imienia i nazwiska bez tytułów, `src/lib/lecturers.ts`). Autor wpisu: `author_name` w CMS → `AUTHOR_KEYWORD_BY_SLUG` → domyślnie Arkadiusz Morawski.
- **Obrazy ze Strapi**: brać wariant z `image.formats` (`medium` 750 px) i przepuszczać przez `<Image>` z `astro:assets` (konwersja do WebP przy buildzie, wymaga `image.domains` w `astro.config.mjs`). Renderowanie `image.url` (oryginału) dawało 5,5 MB zdjęć na `/wykladowcy`. `finalImageUrl` (oryginał) zostaje dla `schema.org` `Person.image`.
- **Material Symbols są self-hostowane** (`frontend/public/fonts/material-symbols-subset.woff2`, subset 42 ikon). Po dodaniu nowej ikony pobrać od nowa `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&icon_names=<lista>&display=swap` z User-Agentem przeglądarki, wyciągnąć URL woff2 i podmienić plik. Lista `icon_names` musi być posortowana alfabetycznie.
- Backend defaults URL muszą być `https://cms.psychologiamarketingu.edu.pl`, nie legacy domena `praktycznymarketing` — łatwo to przypadkiem cofnąć przy kopiowaniu configu.
- Lockfile frontendu/backendu generowany na macOS — stąd `npm install` zamiast `npm ci` w Dockerfile'ach (patrz Komendy).
- Brak testów i lintera — zmiany weryfikuje się manualnie (`npm run dev`/`preview`) i wzrokowo.

## Decyzje historyczne (skrót)
- 2026-02-11: strona FAQ.
- 2026-02-20/21: aktualizacja programu, statystyk, logotypów PWr; favicon, polityka prywatności, Google Analytics.
- 2026-02-23: pełny audyt bezpieczeństwa/dostępności/SEO (GDPR consent, self-host fontów, sanitize-html, dynamiczny sitemap, Node 20).
- 2026-05-11: upgrade Astro 5→6 (przeniesienie `content/config.ts` → `content.config.ts`, Node 22).
- 2026-05-12: fix nginx trailing-slash HTTPS downgrade (patrz Pułapki).
- 2026-06-19: strategia SEO (`docs/seo-strategia.md`) + Faza 1.1 (schema.org, meta descriptions, OG); fix CMS URL defaults; Faza 2.3 (huby `/program/`, `/marketing-behawioralny/`, `/rekrutacja/`, `/dla-kogo/`); odblokowanie bloga pod SEO (BlogPosting schema, sitemap).
- 2026-06-27: upgrade Astro 6→7 i Strapi 5.33→5.49 (patrz Komendy: `npm install` vs `npm ci`).
- 2026-08-26: strona `/kontakt/` z formularzem FormSubmit zamiast adresów `mailto` (Cloudflare przepisywał je na 404 na każdej podstronie); `meta_title` uzupełnione dla 8 wpisów — wszystkie tytuły poniżej 60 zn.
- 2026-08-26: migracja Google Analytics → Umami (usunięty CookieBanner, zaktualizowana polityka prywatności, zdarzenie `zapisz-sie-irk`).
- 2026-08-26: audyt techniczny SEO — soft 404 i 301 `www`→apex w nginxie, `PUBLIC_STRAPI_URL` http→https (mixed content), usunięcie martwego `public/sitemap.xml` z URL-ami praktycznego, self-host Material Symbols i usunięcie Bunny Fonts (Inter ładował się dwa razy), 4 hotlinki Unsplash → `astro:assets`, zdjęcia wykładowców 5575 kB → 177 kB (WebP z wariantów Strapi), strona 404, `noindex,follow` na polityce, naprawa ucinania meta description w pół słowa, skrócenie tytułów i opisów.

- 2026-12-08: mapa tematyczna (`docs/mapa-tematyczna.md`) i 34 briefy w SenseAI; rekrutacja 2026/2027 (nowy IRK, baner); fala 0 (błędy poznawcze: lista 20 + meta_title, psychologia konsumenta, dane behawioralne, neuromarketing: studia i kursy, psychologia reklamy na `/program/`); strona `/studia-online/`.

Pełne szczegóły każdej zmiany (dokładne pliki, diffy) — `git log`.
- 2026-12-19: CTR po fali SenseAI — przycinanie meta description, nowe excerpty/`meta_title` dla 18 wpisów, automatyczne linkowanie wewnętrzne, tabele w archetypach/badaniach marketingowych/badaniach UX, poprawki faktów w „studia podyplomowe z psychologii” (ustawa: Dz.U. 2026 poz. 187, wejście w życie 19.05.2028), sekcja IRK na `/rekrutacja/`, podstrony wykładowców.
