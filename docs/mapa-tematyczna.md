# Mapa tematyczna: psychologiamarketingu.edu.pl

**Data:** 2026-12-08
**Źródła:** GSC (6.09–6.12.2026, 90 dni, zapytanie × strona), Ahrefs Keywords Explorer i SERP Overview (PL, grudzień 2026), program studiów (`ProgramOverview.astro`), wiedza dziedzinowa.
**Powiązane:** [seo-strategia.md](seo-strategia.md) (strategia i KPI), [seo-briefy-faza2.md](seo-briefy-faza2.md) (wcześniejsze briefy), memory `program-source-of-truth`.

**Cel:** wysokie pozycje na frazy o psychologii marketingu, zwłaszcza na frazy „studia”. Mapa ma też odpowiadać na pytanie, które tematy budują autorytet i sprowadzają kandydatów, a które dają tylko ruch.

---

## 1. Co mówią dane: 6 wniosków

**Stan wyjściowy (90 dni):** ok. 156 kliknięć i 8 100 wyświetleń (w czerwcu: 27 i 845). DR 7. Zaindeksowanych 21 URL-i, w tym 12 artykułów.

1. **Google uważa nas za źródło wiedzy o psychologii decyzji, a nie o marketingu ogólnie.** Artykuły z rdzenia psychologicznego zbierają wyświetlenia: błędy poznawcze (3 017), psychologia konsumenta (613), Cialdini (567). Artykuły o ogólnym marketingu prawie ich nie mają: storytelling 16, lejek 17, AI 16, employer branding 33, mimo że celują w frazy z wolumenem 2,6–3,9 tys. **Wniosek: rozbudowujemy rdzeń psychologiczny, a ogólnego marketingu nie rozwijamy dalej.**
2. **Największa strata to „błędy poznawcze”:** 1 439 wyświetleń, pozycja 10,3 i 0 kliknięć (cały klaster to 3 017 wyświetleń przy CTR 0,36%). SERP wymaga formatu **„lista + przykłady”** (Wikipedia: „Lista błędów poznawczych”, witalni: „lista 16 błędów z przykładami”, empowerment-coaching: „Top 50”). Nasz tytuł brzmi „…które wpływają na decyzje zakupowe”, więc intencja się nie zgadza. To najszybszy możliwy przyrost ruchu.
3. **Frazy „studia” rankują dobrze, ale mają mały wolumen.** Na stronie głównej: „psychologia marketingu studia” poz. 3,8, „psychologia marketingu” poz. 5,7, „psychologia w marketingu” poz. 4,8. Na `/marketing-behawioralny/`: „marketing behawioralny” poz. 2,8. Te frazy są już prawie wygrane. Dalszy wzrost na „studiach” trzeba zbudować na **frazach sąsiednich**: psychologia (studia podyplomowe, online), psychologia w biznesie, marketing studia, studia online.
4. **Duże luki w rdzeniu przy KD 0–3, bez żadnej treści u nas:** perswazja (~7 tys. łącznie z wariantami), ekonomia behawioralna 1 000, heurystyki 1 000, psychologia sprzedaży 400, nudge 600, dark patterns 450. To tematy przedmiotów z programu (Techniki wpływu społecznego, Perswazyjność reklamy, Psychologia sprzedaży…), więc mamy wiarygodnych autorów.
5. **Na `/marketing-behawioralny/` miesza się intencja.** Ta komercyjna strona hub łapie „targetowanie behawioralne” (153 wyśw., poz. 29) i „reklama behawioralna” (poz. 58). Tych fraz nie wygra, bo to pytania o definicję i technologię reklamową. Potrzebny jest osobny artykuł.
6. **⚠️ Wewnętrzna konkurencja PWr.** Wydział Zarządzania PWr prowadzi **osobne** studia podyplomowe „Psychologia w biznesie” (kierowniczka: dr hab. Beata Bajcar). Strona `wz.pwr.edu.pl` z ogłoszeniem tych studiów zajmuje 5. pozycję na „psychologia w biznesie studia wrocław” (300/mc, KD 0). Frazy „psychologia w biznesie / biznesu” (łącznie ok. 3 tys./mc) to nasze naturalne sąsiedztwo, ale **nie możemy się podszywać pod tamtą nazwę**. Decyzja jest w §6.

---

## 2. Architektura: 1 hub komercyjny + 6 klastrów tematycznych

```
                         ┌──────────────────────────────┐
                         │  HUB STUDIÓW (komercyjny)    │
                         │  /  /program/  /rekrutacja/  │
                         │  /dla-kogo/ /faq/ /wykladowcy│
                         └──────────────┬───────────────┘
                                        │  każdy filar linkuje do /program/ (anchor = nazwa przedmiotu)
        ┌───────────────┬───────────────┼───────────────┬───────────────┬───────────────┐
   K1 Błędy        K2 Perswazja    K3 Psychologia   K4 Ekonomia i    K5 Neuromarketing  K6 Marka,
   poznawcze i     i wpływ         konsumenta i     marketing        i badania          komunikacja
   heurystyki      społeczny       sprzedaży        behawioralny     konsumentów        i CX
        │               │               │               │               │               │
        └───────────────┴──── K0: Kariera i wybór studiów (MOFU/BOFU, most do huba) ────┘
```

**Zasady linkowania:**
- Spoke → swój filar (1×, w pierwszych 30% tekstu) + 1–2 sąsiednie spoke'i + **1 link kontekstowy do `/program/`** z anchorem będącym nazwą przedmiotu (np. „przedmiot *Techniki wpływu społecznego*”).
- Filar → wszystkie swoje spoke'i (sekcja „Czytaj dalej” + linki w treści) + `/program/` + `/wykladowcy/` (autor).
- K0 → `/rekrutacja/` i `/program/` z CTA. Klastry K1–K6 → K0 tam, gdzie pasuje (np. „chcesz to robić zawodowo?”).
- **Nie zmieniać slugów istniejących artykułów** (już rankują). Nowe slugi mają być krótkie i dokładnie odpowiadać frazie (`/blog/perswazja/`, `/blog/heurystyki/`).

**Legenda:** ✅ istnieje · 🔧 rozbudowa/optymalizacja · 🆕 nowy · Vol = Ahrefs PL/mc · Poz = GSC 90 dni · Prio: **S** (teraz) > **A** > **B** > **C** (opcjonalnie)

---

## 3. Klastry

### K0: Kariera i wybór studiów (most do konwersji)

Najważniejszy klaster biznesowo. Łapie ludzi, którzy *szukają studiów*, ale nie znają nazwy „psychologia marketingu”.

| Strona | Frazy główne (Vol, KD) | Poz. dziś | Status | Prio | Uwagi |
|---|---|---|---|---|---|
| `/` | psychologia marketingu studia (90), psychologia w marketingu (30), psychologia reklamy studia (80) | 3,8 / 4,8 / **32,7** | ✅🔧 | **S** | „psychologia reklamy studia” jest na poz. 33: dodać na stronie głównej lub w `/program/` akapit o przedmiotach *Psychologia reklamy i mediów* + *Perswazyjność reklamy* |
| `/blog/studia-podyplomowe-z-psychologii/` | studia podyplomowe psychologia (700, KD 0), psychologia studia podyplomowe (300), studia podyplomowe z psychologii (200) | — | 🆕 | **S** | **Uczciwa odpowiedź na intencję:** „Czy po podyplomówce z psychologii zostanę psychologiem? Nie. Oto co dają podyplomowe z psychologii stosowanej (marketing, biznes, HR)”. PAA z SERP: „Czy po studiach podyplomowych można zostać psychologiem?”, „Ile trwa podyplomówka z psychologii?”. Format: przewodnik + porównanie ścieżek + FAQPage |
| `/studia-online/` (strona statyczna) | studia podyplomowe online (6 100, KD 17), psychologia studia online (900, KD 3) | — | 🆕 | **A** | Jak wyglądają zajęcia online, egzamin stacjonarny, platforma, nakład czasu. Program jest w 100% online, a nigdzie na stronie tego nie rozwijamy. Fraza główna jest trudna, ale long tail („…z marketingu”, „…psychologia”) jest w zasięgu |
| `/blog/dofinansowanie-studiow-podyplomowych/` | studia podyplomowe dofinansowanie (90, TP 200) | — | 🆕 | **A** | KFS, BUR, pracodawca, ulga podatkowa. Silna fraza konwersyjna (usuwa barierę ceny). **Fakty do weryfikacji przed publikacją** |
| `/blog/marketing-studia-jak-wybrac/` | marketing studia (800, KD 1), studia marketing (600), studia podyplomowe marketing (150+200) | `/program/` 51,8 (czerwiec) | 🆕 | **A** | Przewodnik: licencjat / magisterka / podyplomowe / kursy. Gdzie pasuje specjalizacja psychologiczna. Link do `/dla-kogo/` |
| `/blog/psychologia-w-biznesie/` | psychologia w biznesie (1 500), psychologia biznesu (800), psychologia biznesu studia (300) | — | 🆕 ⚠️ | **A** | **Czeka na decyzję §6.** Artykuł edukacyjny „czym jest psychologia w biznesie” + sekcja „gdzie się tego uczyć”, która uczciwie pokazuje oba kierunki PWr |
| `/studia-podyplomowe-wroclaw/` lub sekcja na `/dla-kogo/` | studia podyplomowe wrocław (450, KD 1), marketing studia wrocław (100) | — | 🆕 | **B** | Ostrożnie: tryb jest online, więc Wrocław to głównie miejsce egzaminu i marka PWr. Lepiej jako sekcja niż osobny cienki landing |
| `/wykladowcy/<imię-nazwisko>/` | nazwiska kadry (krzyścin 25 wyśw., kuligowska, wieczorkowski, dzidowski, merta-staszczak) | 2–15 | 🆕 | **B** | Osobne strony z `Person` schema = E-E-A-T dla autorów artykułów + przechwycenie wyszukiwań nazwisk. Przy wpisach blogowych bio autora powinno prowadzić do tych stron |
| `/rekrutacja/` | irk pwr, pwr irk, politechnika wrocławska irk (~150 wyśw. łącznie) | 10–17 | ✅ | C | Intencja nawigacyjna: ludzie szukają samego IRK. Nie optymalizować, wystarczy poprawny link do IRK (**wciąż `PDS_2025_2026`**, patrz strategia §2.2) |

### K1: Błędy poznawcze i heurystyki

**Przedmioty w programie:** Wprowadzenie do psychologii konsumenta · Zachowania nabywcze · Motywacje konsumenckie
**Filar:** ✅ `/blog/bledy-poznawcze-zakupy-decyzje/` (3 017 wyśw., poz. 9,6, CTR 0,36%)

| Strona | Frazy (Vol, KD) | Poz. | Status | Prio | Kąt / uwagi |
|---|---|---|---|---|---|
| **Filar: błędy poznawcze** | błędy poznawcze (1 300, KD 0), lista błędów poznawczych, błędy poznawcze przykłady (70), błąd poznawczy, heurystyki i błędy poznawcze | 9,6–15,7 | 🔧 | **S** | **Zmiana `meta_title`** na wzór „Błędy poznawcze: lista 20+ z przykładami z marketingu” (≤54 zn.). Na górze krótka definicja (answer-first pod AI Overview), potem **tabela/lista**: nazwa, definicja jednym zdaniem, przykład z zakupów, link do spoke'a. H1 może zostać. FAQPage z PAA („Na czym polega błąd poznawczy?”, „Jakie są heurystyki i błędy poznawcze?”) |
| `/blog/heurystyki/` | heurystyki (1 000, KD 0, TP 2 100), heurystyki poznawcze (70), heurystyka co to | 4–9,5 (z filaru) | 🆕 | **S** | Heurystyka dostępności, reprezentatywności, zakotwiczenia, afektu, w marketingu. TP 2 100 to drugi najsilniejszy temat w klastrze |
| `/blog/efekt-aureoli/` | efekt halo (3 500)*, efekt aureoli (3 200, KD 0) | — | 🆕 | **A** | *„efekt halo” ma parent topic „halo słoneczne” (zjawisko optyczne), więc celować w „efekt aureoli” i dodać „efekt halo” jako synonim. Kąt: marka, opakowanie, influencerzy |
| `/blog/dysonans-poznawczy/` | dysonans poznawczy (6 700, KD 0, TP 3 400) | — | 🆕 | **A** | Kąt: dysonans pozakupowy, uzasadnianie wyboru, retencja. Największy wolumen w rdzeniu psychologicznym |
| `/blog/efekt-zakotwiczenia/` | efekt zakotwiczenia (300, KD 0) | — | 🆕 | **A** | Ceny, „przekreślona cena”, negocjacje. Łączy się z K3 (psychologia cen) |
| `/blog/efekt-potwierdzenia/` | efekt potwierdzenia (450, KD 1) → parent „błąd konfirmacji” | — | 🆕 | B | Kąt: recenzje, badania marketingowe (błąd badacza) |
| `/blog/awersja-do-straty/` | awersja do straty (70), efekt posiadania (80), efekt ramowania (70) | — | 🆕 | B | Jeden artykuł o 3 efektach z teorii perspektywy (Kahneman & Tversky) |
| `/blog/paradoks-wyboru/` | paradoks wyboru (200), efekt wabika (50) | — | 🆕 | B | Architektura oferty, cenniki 3-pakietowe |
| `/blog/fomo-w-marketingu/` | fomo (23 000, KD 7, TP 6 700) | — | 🆕 | B | Ogromny wolumen, ale intencja głównie lifestyle/social media. Kąt „FOMO w marketingu i e-commerce” + etyka. Duży potencjał ruchu, małe dopasowanie do kandydata |
| `/blog/kahneman-system-1-system-2/` | kahneman pułapki myślenia (350, TP 1 800), system 1 i system 2 (30) | — | 🆕 | B | Teoretyczny „fundament” klastra; dobry do cytowań w AI |
| `/blog/efekt-dunninga-krugera/` | efekt dunninga-krugera (1 400, TP 4 700) | 81 (z filaru) | 🆕 | C | Słabe dopasowanie do marketingu; tylko jeśli zostanie moc przerobowa |

### K2: Perswazja i wpływ społeczny

**Przedmioty:** Techniki wpływu społecznego · Perswazyjność reklamy · Trening umiejętności komunikacyjnych · Autoprezentacja i wystąpienia publiczne
**Filar:** 🆕 `/blog/perswazja/` + ✅ `/blog/zasady-cialdiniego-marketing/` jako drugi filar (567 wyśw., poz. 6,7)

| Strona | Frazy (Vol, KD) | Poz. | Status | Prio | Kąt / uwagi |
|---|---|---|---|---|---|
| **Filar: perswazja** | perswazja (3 800, KD 0), perswazja co to (1 900), co to perswazja (700), co to jest perswazja (300), perswazja definicja (90), perswazja przykłady, perswazja w reklamie (50) | — | 🆕 | **S** | **Największa luka w całym rdzeniu.** Definicja, model ELM (centralna/peryferyjna ścieżka), techniki, perswazja w reklamie, etyka. Uwaga: część wolumenu to szkoła („etyka wypowiedzi klasa 7”), więc definicja musi być prosta na górze, a głębia dalej |
| `/blog/perswazja-a-manipulacja/` | perswazja a manipulacja (350), manipulacja a perswazja (150), czym się różni… (30) | — | 🆕 | **A** | Granica etyczna; tabela różnic. Linkuje do dark patterns |
| ✅ Cialdini | robert cialdini, reguły wpływu | 3,0 (cialdini) | 🔧 | **A** | Dodać linki do spoke'ów poniżej + sekcję z najnowszą (7.) regułą jedności, jeśli jej brakuje |
| `/blog/spoleczny-dowod-slusznosci/` | społeczny dowód słuszności (450), social proof | — | 🆕 | **A** | Opinie, liczniki, UGC, „najczęściej wybierane” |
| `/blog/regula-wzajemnosci/` | reguła wzajemności (450, KD 0) | — | 🆕 | **A** | Lead magnety, próbki, content marketing jako dar |
| `/blog/regula-niedostepnosci/` | reguła niedostępności (150), regula autorytetu (80), reguła zaangażowania i konsekwencji (80) | — | 🆕 | B | Niedostępność + linki do FOMO (K1). Autorytet i zaangażowanie jako sekcje albo osobne krótkie wpisy |
| `/blog/dark-patterns/` | dark patterns (450, KD 3), manipulacja w reklamie (50) | — | 🆕 | B | Most do UX (K5) i etyki. DSA/UOKiK (**fakty prawne do weryfikacji**) |
| `/blog/copywriting-perswazyjny/` | (wolumen niezweryfikowany) | — | 🆕 | C | Praktyczny spoke, jeśli zostanie moc przerobowa |

### K3: Psychologia konsumenta i sprzedaży

**Przedmioty:** Wprowadzenie do psychologii konsumenta · Motywacje konsumenckie · Zachowania nabywcze · Psychologia sprzedaży, negocjacji i mediacji z klientem · Promocje konsumenckie · CSR i jego wpływ na decyzje konsumenckie
**Filar:** ✅ `/blog/psychologia-konsumenta-decyzje-zakupowe/` (613 wyśw., poz. 6,4, CTR 4,2%: działa)
**Nadfilar:** ✅ `/blog/psychologia-marketingu-umysl-klienta/`. Na frazę główną „psychologia marketingu” Google wybiera stronę główną (poz. 5,7) i tak ma zostać. Artykuł powinien celować w długi ogon („jak działa psychologia w marketingu”, „przykłady”) i silnie linkować do `/`.

| Strona | Frazy (Vol, KD) | Poz. | Status | Prio | Kąt / uwagi |
|---|---|---|---|---|---|
| ✅ Psychologia konsumenta | psychologia konsumenta (90), proces decyzyjny konsumenta (30), zachowania konsumenckie (60+70), rodzaje decyzji zakupowych, decyzje zakupowe konsumentów | 10–39 | 🔧 | **A** | Dodać sekcje „rodzaje decyzji zakupowych” (poz. 23,7) i „model procesu decyzyjnego” (5 etapów) z H2 dokładnie pod frazy |
| `/blog/psychologia-sprzedazy/` | psychologia sprzedaży (400, KD 0), psychologia sprzedaży i marketingu (40), w praktyce | — | 🆕 | **S** | Bezpośrednio odpowiada przedmiotowi z programu. Kąt B2C + B2B + negocjacje. Fraza „brian tracy psychologia sprzedaży” (100+100) jako sekcja z rekomendacjami lektur |
| `/blog/psychologia-cen/` | psychologia cen (50), ceny psychologiczne, efekt 9,99 | — | 🆕 | B | Mały wolumen, wysoka wartość dla e-commerce; łączy zakotwiczenie, wabika i framing |
| `/blog/piramida-maslowa-w-marketingu/` | piramida maslowa (12 000, TP 1 600) | — | 🆕 | B | Ogólna fraza edukacyjna; kąt „motywacje konsumenckie” = nazwa przedmiotu. Ambitne, ale KD 0 |
| `/blog/zakupy-impulsywne/` | zakupy impulsywne (20) + motywacje zakupowe | — | 🆕 | C | Mały wolumen. Lepiej jako sekcja w psychologii konsumenta |
| `/blog/segmentacja-psychograficzna/` | segmentacja psychograficzna (60), persona marketingowa (200), psychografia | 36 (blog) | 🆕 | B | Persona + psychografia (VALS, Big Five w marketingu) |
| `/blog/programy-lojalnosciowe/` | programy lojalnościowe (250), lojalność klienta (60) | — | 🆕 | B | Psychologia nagradzania, gamifikacja. Link do CX |

### K4: Ekonomia i marketing behawioralny

**Przedmioty:** Badania zachowań konsumenckich · Nowoczesne trendy w pozyskiwaniu wiedzy o konsumentach (AI, analityka) · Trendy konsumenckie (growth marketing)
**Filar edukacyjny:** ✅ `/blog/marketing-behawioralny-analiza-zachowan/` · **Hub komercyjny:** ✅ `/marketing-behawioralny/` (poz. 2,8 na frazę główną)

| Strona | Frazy (Vol, KD) | Poz. | Status | Prio | Kąt / uwagi |
|---|---|---|---|---|---|
| `/marketing-behawioralny/` (hub) | marketing behawioralny (80) | **2,8** | ✅ | utrzymać | **Rozdzielenie intencji:** hub = „uczymy tego na studiach”. Nie dopisywać tu sekcji o targetowaniu, tylko link do nowego artykułu |
| ✅ artykuł marketing behawioralny | dane behawioralne (150, poz. 10,1), marketing behawioralny przykłady, kryterium behawioralne, nudge marketing | 5–21 | 🔧 | **A** | H2 „Dane behawioralne: co to jest i jak je zbierać” (fraza z najwięcej wyświetleniami, poz. 10). Uwaga na kanibalizację z hubem: „marketing behawioralny” poz. 9,8 z bloga, więc w artykule anchor do huba „studia z marketingu behawioralnego” |
| `/blog/ekonomia-behawioralna/` | ekonomia behawioralna (1 000, KD 0), ekonomia behawioralna co to (50), studia (40), książki (20) | — | 🆕 | **S** | Thaler, Kahneman, nudge, przykłady z marketingu. Naturalny nadfilar dla K1 i K4 |
| `/blog/targetowanie-behawioralne/` | targetowanie behawioralne (70), reklama behawioralna (18 wyśw.), reklama targetowana behawioralnie, reklamy behawioralne, mailing behawioralny | 22–58 (z huba) | 🆕 | **S** | Przejmuje ~200 wyświetleń, które dziś trafiają na hub. Kąt: jak działa, cookieless, RODO/zgody (**do weryfikacji**) |
| `/blog/nudge/` | nudge (600, KD 11), nudge marketing, teoria szturchnięcia | 6 (z bloga) | 🆕 | **A** | Architektura wyboru, domyślne opcje, przykłady (eko, finanse, e-commerce) |
| `/blog/testy-ab/` | testy a/b (400, KD 0, TP 800) | — | 🆕 | B | Behawioralne hipotezy → eksperyment. Most do K5 |

### K5: Neuromarketing i badania konsumentów

**Przedmioty:** Badania zachowań konsumenckich · Nowoczesne trendy w pozyskiwaniu wiedzy o konsumentach (AI, VR) · Projektowanie doświadczeń konsumentów
**Filar:** ✅ `/blog/neuromarketing-badania-mozgu-reklama/` (115 wyśw., poz. 6,9)

| Strona | Frazy (Vol, KD) | Poz. | Status | Prio | Kąt / uwagi |
|---|---|---|---|---|---|
| ✅ Neuromarketing | neuromarketing (500, KD 0), neuromarketing co to (70), definicja, przykłady, neuromarketing studia (30) | 6,9 / 9,2 (studia, z `/`) | 🔧 | **A** | Dodać sekcję „Neuromarketing: studia i kursy”, bo „neuromarketing studia” trafia dziś na stronę główną. Uczciwie: neuromarketing to jeden z bloków programu, a nie cały kierunek |
| `/blog/badania-marketingowe/` | badania marketingowe (500, KD 0), badania marketingowe wrocław | 11 | 🆕 | **A** | Przegląd metod; most do badań jakościowych, UX i eyetrackingu |
| `/blog/badania-jakosciowe/` | badania jakościowe (600), wywiad pogłębiony (200), IDI, FGI | — | 🆕 | B | Metodyka + przykłady z marketingu |
| ✅ Badania UX | badania z użytkownikami ux, badania użytkowników ux, badania doświadczeń użytkownika | 8,6–30 | 🔧 | B | Poprawić H2 pod frazy z GSC (pozycje 12–28, wyświetlenia już są) |
| `/blog/heurystyki-nielsena/` | heurystyki nielsena (450, KD 0), heurystyki użyteczności (30) | — | 🆕 | B | Spoke UX, który przy okazji zasila klaster „heurystyki” |
| `/blog/eyetracking/` | eyetracking (100) | — | 🆕 | C | Krótki spoke neuromarketingu |
| `/blog/psychologia-kolorow-w-marketingu/` | psychologia kolorów (350), w marketingu (40+20) | — | 🆕 | B | Popularny, łatwy temat. Pilnować rzetelności (dużo mitów w SERP), co da się obrócić w atut |
| `/blog/marketing-sensoryczny/` | marketing sensoryczny (250, KD 0) | — | 🆕 | B | Zapach, dźwięk, dotyk w handlu |

### K6: Marka, komunikacja i doświadczenie klienta

**Przedmioty:** Storytelling · Emocjonalny branding · Komunikacja marketingowa · Prosty język w komunikacji marki · PR i komunikacja kryzysowa · Nowe media · Content marketing · Employee experience i employer branding · Projektowanie doświadczeń konsumentów
**Status:** istniejące artykuły (storytelling, CX, lejek, EB, AI) mają **śladowe wyświetlenia**. To frazy ogólnomarketingowe, gdzie nie mamy jeszcze autorytetu.

| Strona | Frazy (Vol, KD) | Poz. | Status | Prio | Kąt / uwagi |
|---|---|---|---|---|---|
| ✅ Storytelling, CX, lejek, EB, AI | storytelling (2 600), employer branding (3 200), customer journey (2 200) | 6,4–7,3 (na małe frazy) | ✅ | C | **Bez nowych inwestycji.** Wplatać linki z klastrów K1–K3 (np. storytelling ↔ perswazja), żeby dostały autorytet tematyczny |
| `/blog/archetypy-marki/` | archetypy marki (600, KD 1) | — | 🆕 | **A** | Psychologia (Jung) + branding = idealne dopasowanie do przedmiotu *Emocjonalny branding* |
| `/blog/model-aida/` | model aida (700, KD 0) | — | 🆕 | B | Klasyczny model psychologii reklamy; link do lejka |
| `/blog/customer-journey/` | customer journey (2 200, KD 0, TP 70), mapa podróży klienta (70) | — | 🆕 | C | Niski TP (słownikowy SERP); może jako rozbudowa artykułu CX zamiast nowej strony |
| `/blog/prosty-jezyk/` | (wolumen niezweryfikowany) | — | 🆕 | C | Unikatowy przedmiot w programie; do sprawdzenia w Ahrefs przed briefem |

---

## 4. Plan w falach

Tempo z obecnej strategii (1 filar + 2 wspierające / mies.) jest za wolne na tę mapę. Kolejność ustawiona według: **dopasowanie do kierunku × wolumen × szybkość wyniku**.

### Fala 0: optymalizacja tego, co już rankuje (bez nowych treści, 1–2 tyg.)
1. **Błędy poznawcze:** nowy `meta_title` + lista/tabela + FAQ (§K1). Szacunek: przy poz. 4–6 to +60–120 kliknięć/mc, więcej niż cały obecny ruch bloga.
2. **Psychologia reklamy studia:** akapit + H2 na `/` lub `/program/` (poz. 33 → cel top 10).
3. **Psychologia konsumenta:** H2 „rodzaje decyzji zakupowych”, „proces decyzyjny konsumenta”.
4. **Marketing behawioralny (artykuł):** H2 „dane behawioralne”; anchor do huba.
5. **Neuromarketing:** sekcja „studia i kursy”.
6. **Cialdini:** linki wychodzące do przyszłych spoke'ów (dopisać przy publikacji fali 1).

### Fala 1: luki w rdzeniu + most do studiów (6–8 tekstów)
`perswazja` (filar K2) · `ekonomia-behawioralna` · `heurystyki` · `psychologia-sprzedazy` · `targetowanie-behawioralne` · `studia-podyplomowe-z-psychologii` (K0) · `/studia-online/` (K0, strona statyczna) · `dofinansowanie-studiow-podyplomowych` (K0)

### Fala 2: spoke'i budujące głębię klastrów (10–12 tekstów)
`perswazja-a-manipulacja` · `spoleczny-dowod-slusznosci` · `regula-wzajemnosci` · `nudge` · `dysonans-poznawczy` · `efekt-aureoli` · `efekt-zakotwiczenia` · `archetypy-marki` · `badania-marketingowe` · `marketing-studia-jak-wybrac` · `psychologia-w-biznesie` (po decyzji §6)

### Fala 3: szerokie tematy i opcjonalne (wg mocy przerobowej)
`efekt-potwierdzenia` · `awersja-do-straty` · `paradoks-wyboru` · `fomo-w-marketingu` · `kahneman-system-1-system-2` · `regula-niedostepnosci` · `dark-patterns` · `psychologia-cen` · `psychologia-kolorow-w-marketingu` · `marketing-sensoryczny` · `badania-jakosciowe` · `heurystyki-nielsena` · `segmentacja-psychograficzna` · `programy-lojalnosciowe` · `model-aida` · `piramida-maslowa-w-marketingu` · `testy-ab` · strony wykładowców

**Po pełnej realizacji:** 21 → ok. 60 zaindeksowanych URL-i, 6 kompletnych klastrów.

---

## 5. Kanibalizacja: jedna fraza = jeden URL

| Fraza | Właściciel | Pozostałe strony linkują anchorem… |
|---|---|---|
| psychologia marketingu / … studia / psychologia w marketingu | `/` | „studia z psychologii marketingu” |
| marketing behawioralny | `/marketing-behawioralny/` | artykuł bloga: „studia z marketingu behawioralnego” |
| dane behawioralne, marketing behawioralny przykłady | artykuł `marketing-behawioralny-analiza-zachowan` | — |
| targetowanie / reklama behawioralna | 🆕 `targetowanie-behawioralne` | hub: wyłącznie link, bez sekcji |
| błędy poznawcze, lista błędów poznawczych | filar K1 | spoke'i linkują do filaru „lista błędów poznawczych” |
| heurystyki | 🆕 `heurystyki` | filar K1 zostaje przy „błędach” (link w sekcji o heurystykach) |
| neuromarketing studia | filar neuromarketing (sekcja) | `/` może zostać jako drugi wynik, ale nie dopisujemy tam fraz |
| studia podyplomowe psychologia | 🆕 K0 przewodnik | `/program/` nie celuje w tę frazę (inna intencja) |

---

## 6. Decyzje do podjęcia

| # | Decyzja | Dlaczego ważne |
|---|---|---|
| 1 | **„Psychologia w biznesie” (siostrzany kierunek PWr):** (a) piszemy artykuł edukacyjny i uczciwie wskazujemy oba kierunki, (b) uzgadniamy z WZ wzajemne linkowanie, (c) pomijamy frazę | ~3 tys./mc fraz, KD 0–3; ryzyko konfliktu wewnątrz Wydziału |
| 2 | **Autorzy:** kadra (E-E-A-T, wolniej) vs SenseAI z recenzją merytoryczną kadry (szybciej) | Fala 1–2 to ~20 tekstów; bez przyspieszenia to ~7 mies. |
| 3 | **Strony wykładowców** (`/wykladowcy/<slug>/`): wymagają zgody i bio od każdej osoby | E-E-A-T dla całego bloga |
| 4 | **Link IRK 2026/2027:** nadal otwarte z §2.2 strategii | Każdy z nowych tekstów kończy się CTA |

---

## 7. Pomiar

- **Co miesiąc (GSC):** wyświetlenia i pozycja per klaster (filtr po URL-ach z tabel powyżej), CTR filaru K1 (dziś 0,36%, cel >3%).
- **Ahrefs Rank Tracker:** dodać frazy **S** i **A** z tej mapy (ok. 40).
- **Umami:** zdarzenie `zapisz-sie-irk` per strona wejścia; dla K0 cel ≥3× wyższy współczynnik kliknięć CTA niż dla K1–K6.
- **Sygnał ostrzegawczy:** jeśli po 8 tyg. od publikacji spoke ma <20 wyśw./mc, sprawdzić indeksację (skill `zglos-do-indeksu`) i linkowanie wewnętrzne, zanim powstaną kolejne teksty w tym klastrze.

### Zastrzeżenia do danych
- Wolumeny Ahrefs dla PL są mocno zaokrąglone; dla fraz <50/mc traktować je jako rząd wielkości.
- „efekt halo” ma w Ahrefs parent topic „halo słoneczne”: wolumen przeszacowuje intencję psychologiczną.
- SERP-y sprawdzone bezpośrednio: błędy poznawcze, psychologia marketingu, studia podyplomowe psychologia, psychologia biznesu studia, psychologia w biznesie studia wrocław. Pozostałe oceny trudności opierają się na KD Ahrefs.
- Fakty prawne i finansowe (dofinansowanie, RODO, DSA) do weryfikacji w źródłach przed publikacją.
