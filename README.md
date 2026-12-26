# Tech Workshop

**Universiteti i Prishtinës · Fakulteti i Inxhinierisë Elektrike dhe Kompjuterike**
Inxhinieri Kompjuterike dhe Softuerike · Programimi në Ueb nga Ana e Klientit · 2026

Tech Workshop është një faqe për të rinjtë nga mosha 15 vjeç që duan të mësojnë përmes ushtrimeve praktike. Vizitori mund të kërkojë një aktivitet në agjendë, të zgjedhë një ide projekti sipas aftësive që dëshiron të zhvillojë dhe të kontrollojë të dhënat e aplikimit.

Projekti ka dy pjesë. Faqja kryesore dhe katër faqet e tjera janë ndërtuar me HTML, CSS dhe JavaScript. Projekti i veçantë në [about-react](about-react/index.html) rikrijon faqen **Rreth** me React dhe React Bootstrap.

## Si hapet projekti

1. Shkarko ose klono [projektin nga GitHub](https://github.com/RuvejdaHamza/TECH-WORKSHOP).
2. Hap [index.html](index.html) në shfletues. Për versionin React hap [about-react/index.html](about-react/index.html).
3. Nëse përdor XAMPP, vendose dosjen `TECH-WORKSHOP` në `htdocs` dhe nis Apache. Hape [faqen kryesore](http://localhost/TECH-WORKSHOP/) ose [versionin React](http://localhost/TECH-WORKSHOP/about-react/).

Nuk kërkohet instalimi i paketave me npm, PHP apo bazë e të dhënave. Për demonstrimin me React nevojitet internet sepse libraritë ngarkohen nga jsDelivr. Edhe imazhi i jashtëm dhe jQuery ngarkohen nga interneti.

## Faqet dhe funksionet

| Faqja | Çfarë mund të bëjë vizitori |
| --- | --- |
| [Kreu](index.html) | Njihet me aktivitetet dhe përfitimet e workshop-it dhe kalon te formulari. |
| [Rreth](about.html) | Lexon për grupmoshën, mënyrën e punës dhe tri vlerat e workshop-it. |
| [Agjenda](agenda.html) | Kërkon në tabelën e aktiviteteve, filtron sipas kategorisë dhe sheh kohëzgjatjen. |
| [Projektet](projects.html) | Eksploron gjashtë ide dhe kërkon sipas titullit, përshkrimit, kategorisë ose aftësive. |
| [Regjistrimi](register.html) | Plotëson katër fusha dhe zgjedh **Kontrollo aplikimin** për të parë gabimet ose konfirmimin. |

### Si funksionon formulari

**Formulari është demonstrues.** Të dhënat kontrollohen në shfletues. Ato nuk ruhen dhe nuk dërgohen në server. Mesazhi i suksesit konfirmon vetëm se të dhënat i kanë kaluar kontrollet.

| Fusha | Rregulli | Shembull i vlefshëm |
| --- | --- | --- |
| Emri dhe mbiemri | Së paku dy pjesë me shkronja. Lejohen shkronjat shqipe, viza dhe apostrofi brenda emrit. | Ana Krasniqi |
| Email-i | Adresë e vlefshme sipas fushës HTML të email-it, me prapashtesë prej së paku dy shkronjash. | ana@example.com |
| Telefoni | Nga 7 deri në 15 shifra. Lejohet prefiksi ndërkombëtar me `+` në fillim, kodi në kllapa dhe ndarja e grupeve me hapësira ose viza. | `044123456` ose `+383 44 123 456` |
| Mosha | Numër i plotë nga 15 deri në 99, përfshirë kufijtë. | 18 |

Kur ka gabime, secila fushë e pavlefshme merr një mesazh shpjegues dhe fokusi kalon te gabimi i parë. Pas kontrollit të suksesshëm formulari pastrohet dhe konfirmimi fshihet pas 10 sekondash.

## Zbatimi teknik

### HTML, SEO dhe qasshmëria

Pesë faqet përdorin elemente semantike si `header`, `nav`, `main`, `section`, `article` dhe `footer`. Secila ka titull, përshkrim për motorët e kërkimit dhe një titull kryesor `h1`. Agjenda paraqitet si tabelë, ndërsa aftësitë e projekteve si lista.

Imazhi ka tekst alternativ. Etiketat e fushave, lidhja për kalim te përmbajtja dhe fokusi i dukshëm ndihmojnë navigimin me tastierë. Formulari përdor `aria-describedby` dhe `aria-invalid` për të lidhur fushat me gabimet përkatëse.

### CSS dhe përshtatja me ekranin

[shared.css](css/shared.css) përcakton ngjyrat, tipografinë, navigimin, fundin e faqes dhe animacionin `page-arrive`. Secila faqe ka edhe skedarin e vet në [dosjen css](css/).

- Flexbox dhe CSS Grid organizojnë përmbajtjen. Rregullat `@media` përshtatin kolonat dhe hapësirat për telefon, tablet dhe kompjuter.
- Gradientët, kufijtë, `margin` dhe `padding` dallojnë seksionet dhe kartat.
- Pseudo-klasat `:hover`, `:focus-visible` dhe `:nth-child` kontrollojnë pamjen e elementeve. Efektet përdorin `transition`, `transform` dhe `@keyframes`. Faqja respekton preferencën `prefers-reduced-motion`.

### JavaScript dhe jQuery

| Skedari | Përgjegjësia |
| --- | --- |
| [shared.js](js/shared.js) | `updateDateLabels` përdor `Date` dhe përpunimin e tekstit për të shfaqur datën në shqip dhe vitin aktual. |
| [agenda.js](js/agenda.js) | `filterRows` kombinon tekstin e kërkimit me kategorinë, fsheh rreshtat që nuk përputhen dhe përditëson numrin e aktiviteteve në DOM. |
| [projects.js](js/projects.js) | `filter` zgjedh objektet nga vargu i projekteve, `map` krijon kartat dhe listat, ndërsa `reduce` llogarit numrin e aftësive të shfaqura. jQuery 3.7.1 lidh ngjarjet `input` dhe `change` me `renderProjectIdeas`. |
| [register.js](js/register.js) | `FormData` lexon të dhënat. Funksionet callback trajtojnë ndryshimin dhe dorëzimin e formularit. Shprehjet e rregullta kontrollojnë formatin e vlerave dhe `setTimeout` fsheh konfirmimin. |

### Projekti i veçantë me React dhe React Bootstrap

Për krahasim, hap [faqen klasike Rreth](about.html) dhe [versionin React](about-react/index.html). Në versionin klasik të dy paragrafët janë pjesë e HTML-së statike. Në React, butoni **Lexo më shumë** shfaq paragrafin e dytë dhe **Lexo më pak** e fsheh përsëri.

- Komponenti `About` ruan gjendjen e paragrafit me `useState(false)`. Funksioni `toggleDetails` ndryshon gjendjen dhe React përditëson tekstin e butonit, dukshmërinë e paragrafit dhe atributin `aria-expanded`.
- Komponenti `Vlera` merr `numer`, `titull` dhe `tekst` si props. Ai ripërdoret për **Eksploro**, **Bashkëpuno** dhe **Ndaj**.
- React Bootstrap ofron `Container`, `Row` dhe `Col` për organizimin e përmbajtjes dhe `Button` për ndërveprim. Klasat e Bootstrap përcaktojnë tipografinë dhe hapësirat.

Versioni përdor React dhe React DOM 18.3.1, React Bootstrap 2.10.4 dhe Bootstrap 5.3.3. Babel Standalone përpunon JSX drejtpërdrejt në shfletues.

## Vështirësitë dhe zgjidhjet

| Vështirësia | Zgjidhja |
| --- | --- |
| Tabela e agjendës kërkon më shumë hapësirë në telefon. | Tabela mund të lëvizë horizontalisht brenda zonës së vet pa zgjeruar faqen. |
| Kërkimi dhe kategoria mund të japin një listë bosh. | Të dy kushtet kontrollohen së bashku dhe shfaqet një mesazh kur nuk ka rezultate. |
| jQuery mund të mos ngarkohet nga rrjeti. | Filtrat e projekteve përdorin `addEventListener` kur jQuery mungon. |
| Kontrolli vetëm i gjatësisë së emrit pranonte edhe numra. | Emri ndahet në pjesë dhe secila kontrollohet për shkronja Unicode, duke përfshirë ë dhe ç. |

## Testimi

Pesë faqet klasike dhe versioni React u hapën në **Google Chrome** dhe **Microsoft Edge** në gjerësi 320, 768 dhe 1366 px. Në këto madhësi nuk u vërejt lëvizje horizontale në nivel faqeje. Për pesë faqet klasike u kontrollua edhe gjerësia 375 px.

Pas përditësimit të formularit, 12 raste testimi të logjikës së validimit kaluan në Node.js me fusha të simuluara. Këto prova përfshinë emra me shkronja shqipe, formate telefoni, email pa prapashtesë dhe kufij të moshës.

### Si përsëriten kontrollet në shfletues

| Veprimi | Rezultati i pritur |
| --- | --- |
| Kërko `zzzzzz` në agjendë dhe te projektet. | Shfaqet mesazhi që nuk ka rezultate. |
| Pastro kërkimin dhe zgjidh kategorinë e parë pas opsionit për të gjitha. | Shfaqen 2 aktivitete në agjendë dhe 2 nga 6 ide te projektet. |
| Kontrollo formularin bosh. | Shënohen katër fusha të pavlefshme dhe fokusi kalon tek emri. |
| Provo `Ana`, `ana@gmail`, `++++1234567` dhe moshën `14`. | Secila fushë shfaq gabimin përkatës. |
| Përdor shembujt e vlefshëm nga tabela e formularit. | Shfaqet konfirmimi lokal dhe fushat pastrohen. |
| Në versionin React aktivizo dy herë butonin e leximit. | Paragrafi shtesë shfaqet dhe pastaj fshihet. |

## Ekipi dhe menaxhimi në GitHub

| Anëtarja | Kontributi kryesor sipas historikut të Git-it |
| --- | --- |
| Njomza Thaqi | Faqja kryesore, stilet dhe funksionet e përbashkëta |
| Denisa Isufi | Faqja Rreth dhe stilizimi i saj |
| Doresa Tolaj | Agjenda, tabela dhe filtrimi |
| Ruvejda Hamza | Projektet, regjistrimi, versioni React dhe integrimi i faqeve |

[Depoja e kodit](https://github.com/RuvejdaHamza/TECH-WORKSHOP) · [Detyrat](https://github.com/RuvejdaHamza/TECH-WORKSHOP/issues) · [GitHub Projects](https://github.com/RuvejdaHamza/TECH-WORKSHOP/projects) · [Historiku i pull requests](https://github.com/RuvejdaHamza/TECH-WORKSHOP/pulls?q=is%3Apr+is%3Aclosed)

Sipas kërkesave të lëndës, drejtuesja e ekipit cakton detyrat dhe shqyrton çdo pull request. Bashkimi në `main` kërkon miratimin e saj. Detyrat në tabelën Kanban kalojnë nëpër fazat **To Do → In Progress → Review → Done**. Mentorët duhet të kenë qasje për lexim në depo.




