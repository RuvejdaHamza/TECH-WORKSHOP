# Tech Workshop

**Universiteti i Prishtines · Fakulteti i Inxhinierise Elektrike dhe Kompjuterike**
Inxhinieri Kompjuterike dhe Softuerike · Programimi ne Ueb nga Ana e Klientit · 2026

Tech Workshop u drejtohet te rinjve nga mosha 15 vjec qe duan te provojne teknologjine permes ushtrimeve praktike. Vizitoret mund te eksplorojne agjenden, te gjejne ide projektesh sipas interesave dhe te kontrollojne te dhenat e aplikimit.

Projekti ka dy pjese. Faqja kryesore dhe kater faqet e tjera perdorin HTML, CSS dhe JavaScript. Dosja [about-react](about-react/index.html) permban versionin e vecante te faqes Rreth me React dhe React Bootstrap.

## Si hapet projekti

1. Shkarko ose klono [repository-n e projektit](https://github.com/RuvejdaHamza/TECH-WORKSHOP).
2. Hap `index.html` ne shfletues per faqen klasike ose `about-react/index.html` per demonstrimin me React.
3. Per te perdorur XAMPP, vendos dosjen `TECH-WORKSHOP` brenda `htdocs`, nis Apache dhe hap [faqen klasike](http://localhost/TECH-WORKSHOP/) ose [faqen React](http://localhost/TECH-WORKSHOP/about-react/).

Nuk nevojiten npm, PHP ose baze e te dhenave. Per imazhin e jashtem, jQuery dhe librarite e React duhet lidhje interneti. Filtrat e projekteve funksionojne edhe me JavaScript te zakonshem kur jQuery nuk ngarkohet.

## Faqet dhe funksionet

| Faqja | Cfare mund te beje vizitori |
| --- | --- |
| [Kreu](index.html) | Lexon per workshop-in, aktivitetet dhe perfitimet, pastaj kalon te regjistrimi. |
| [Rreth](about.html) | Njeh menyren e punes, grupmoshen dhe tri vlerat e workshop-it. |
| [Agjenda](agenda.html) | Kerkon ne tabelen e aktiviteteve dhe filtron sipas temes. |
| [Projektet](projects.html) | Eksploron gjashte ide dhe kerkon sipas titullit, pershkrimit, kategorise ose aftesive. |
| [Regjistrimi](register.html) | Kontrollon emrin, emailin, telefonin dhe moshen. |

**Formulari eshte demonstrues.** Kontrolli behet ne shfletues. Te dhenat nuk ruhen dhe nuk dergohen ne server. Mesazhi i suksesit konfirmon vetem qe fushat kaluan kontrollin.

## Organizimi i kodit

### HTML dhe CSS

- Faqet perdorin elemente semantike si `header`, `nav`, `main`, `section`, `article` dhe `footer`. Secila faqe ka titull dhe pershkrim per motoret e kerkimit.
- Etiketat e fushave, teksti alternativ i imazhit, lidhja per kalim te permbajtja dhe fokusi i dukshem ndihmojne navigimin me tastiere dhe lexues ekrani.
- [css/shared.css](css/shared.css) percakton ngjyrat, fontet, navigimin, fundin e faqes dhe animacionin `page-arrive`. Secila faqe ka edhe fajllin e vet ne [css](css/).
- Flexbox dhe Grid organizojne permbajtjen. Media queries pershtatin kolonat dhe hapesirat per telefon, tablet dhe kompjuter. Efektet perdorin `:hover`, `:focus-visible`, `:nth-child`, transitions, transforms dhe keyframes. Faqja respekton `prefers-reduced-motion`.

### JavaScript

| Fajlli | Zbatimi |
| --- | --- |
| [shared.js](js/shared.js) | `updateDateLabels` perdor `Date` dhe perpunimin e tekstit per daten ne shqip dhe vitin aktual. |
| [agenda.js](js/agenda.js) | `filterRows` kombinon kerkimin dhe kategorine, fsheh rreshtat qe nuk perputhen dhe perditeson numrin e aktiviteteve. |
| [projects.js](js/projects.js) | `filter` zgjedh objektet nga lista, `map` krijon kartat dhe `reduce` mbledh aftesite e shfaqura. jQuery 3.7.1 lidh ngjarjet `input` dhe `change` me funksionin `renderProjectIdeas`. |
| [register.js](js/register.js) | `FormData` lexon fushat. Funksionet callback trajtojne ndryshimet dhe dergimin e formularit. Gabimet shfaqen prane fushave, fokusi kalon te gabimi i pare dhe `setTimeout` fsheh suksesin pas 10 sekondash. |

## Projekti i vecante me React

[Rreth me React](about-react/index.html) rikrijon [faqen origjinale](about.html) ne nje fajll. React 18.3.1, React DOM, React Bootstrap 2.10.4, Bootstrap 5.3.3 dhe Babel Standalone ngarkohen nga jsDelivr. Babel mundeson perdorimin e JSX direkt ne shfletues.

- **About** organizon faqen. `useState(false)` mban paragrafin shtese te mbyllur ne fillim. Butoni therret `toggleDetails` per ta hapur ose mbyllur dhe perditeson `aria-expanded`.
- **Vlera** merr `numer`, `titull` dhe `tekst` si props. I njejti komponent perdoret per Eksploro, Bashkepuno dhe Ndaj.
- **React Bootstrap** perdor `Container`, `Row` dhe `Col` per organizimin e faqes dhe `Button` per nderveprim. Klasat e Bootstrap percaktojne edhe madhesite e titujve dhe hapesirat.

Ne versionin klasik, te dy paragrafet jane pjese e HTML-se statike. Ne React, ndryshimi i gjendjes percakton dukshmerine e paragrafit te dyte.

## Testimi

Faqet klasike u testuan ne **Google Chrome dhe Microsoft Edge** me gjeresi 320, 375, 768 dhe 1366 px. Asnjera nga pese faqet nuk krijoi levizje horizontale ne nivel faqeje. Tabela e agjendes mund te levize brenda zones se vet.

| Prova | Rezultati i kontrolluar |
| --- | --- |
| Kerko `zzzzzz` ne agjende dhe projekte | Shfaqet mesazhi pa rezultate. |
| Pastro kerkimin dhe zgjidh kategorine e pare pas opsionit per te gjitha | Shfaqen 2 aktivitete ne agjende dhe 2 nga 6 ide ne projekte. |
| Dergo formularin bosh | Shenohen 4 fusha te pavlefshme. |
| Ploteso fushat me te dhena te vlefshme | Shfaqet konfirmimi i kontrollit lokal. |
| React, aktivizo dy here butonin e leximit | Logjika kalon nga mbyllur ne hapur dhe perseri ne mbyllur. |

Per React u kontrolluan JSX, tri vlerat, lidhjet lokale dhe logjika e butonit. Pamja e ketij versioni ne shfletues mbetet per verifikim.

## Ekipi dhe GitHub

Kontributet kryesore sipas historikut te Git-it jane grupuar me poshte.

| Anetarja | Pjeset e projektit |
| --- | --- |
| Njomza Thaqi | Faqja kryesore, stilet dhe funksionet e perbashketa |
| Denisa Isufi | Faqja Rreth dhe stilizimi |
| Doresa Tolaj | Agjenda, tabela dhe filtrimi |
| Ruvejda Hamza | Projektet, regjistrimi, versioni React dhe integrimi i faqeve |

- [Repository](https://github.com/RuvejdaHamza/TECH-WORKSHOP) · [Detyrat](https://github.com/RuvejdaHamza/TECH-WORKSHOP/issues) · [GitHub Projects](https://github.com/RuvejdaHamza/TECH-WORKSHOP/projects) · [Historiku i pull requests](https://github.com/RuvejdaHamza/TECH-WORKSHOP/pulls?q=is%3Apr+is%3Aclosed)
- Fazat e kerkuara ne Kanban jane **To Do → In Progress → Review → Done**.
- Sipas kerkesave te lendes, drejtuesi i ekipit cakton detyrat dhe shqyrton e miraton pull requests para bashkimit ne `main`. Mentoret duhet te kene qasje per lexim.


