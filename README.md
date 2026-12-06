# Jornades Literàries

Lloc web de quatre pàgines per a unes jornades i un concurs literari (xerrades,
tallers d'escriptura i un concurs de relat breu). Desenvolupat per a la PAC 2 de
l'assignatura _Eines HTML i CSS II_ (Màster en Desenvolupament de Llocs i
Aplicacions Web, UOC), partint d'[UOC Boilerplate](https://github.com/uoc-advanced-html-css/uoc-boilerplate) 3.14.0.

> Tot el contingut (dates, textos, dades de contacte, programa) és fictici i
> serveix només com a exemple. Els noms d'autors i les seves fotografies es
> fan servir únicament amb finalitat acadèmica, sense cap vincle amb les
> persones reals.

## Enllaços

- Repositori: <https://github.com/ClaudiaTrigo/pac2-htmlcss-ii>
- Lloc publicat (Netlify): <https://jornadesliteraries.netlify.app/>

Autoria: Claudia Trigo.

## Pàgines

| Pàgina       | Fitxer              | Tècnica principal                                           |
| ------------ | ------------------- | ----------------------------------------------------------- |
| Portada      | `src/index.html`    | Pòster amb CSS Grid, amb versió alternativa amb `@supports` |
| Ponents      | `src/ponents.html`  | Retícula amb flex (sense `.row`/`.col-*`)                   |
| Les jornades | `src/article.html`  | Article amb `:has()`, `:is()` i `:where()`                  |
| Contacte     | `src/contacte.html` | Formulari (Netlify Forms), noves unitats i colors, carrusel |
| Gràcies      | `src/gracies.html`  | Confirmació d'enviament (no és una de les 4 pàgines)        |

## Requisits i ordres

Node.js 20 (vegeu `.nvmrc`) i npm.

```bash
npm install        # instal·la les dependències
npm run dev        # servidor de desenvolupament a http://localhost:8123
npm run build      # compila per a producció a dist/
npm run lint       # valida els estils amb Stylelint
npm run lint:fix   # corregeix automàticament el que sigui possible
```

## Arquitectura CSS

Metodologia **ITCSS** (capes d'especificitat creixent) amb nomenclatura **BEM**,
i les capes de cascada (`@layer`) com a implementació nativa d'ITCSS:

```
src/assets/styles/
├── main.scss          només importa parcials
├── _dependencies.scss ordre de les capes + Bootstrap personalitzat + Splide
├── _variables.scss    paleta, tipografia
├── tools/             funcions (to-rem, tint) i mixins
├── generic/           reset
├── elements/          estils d'elements HTML
├── objects/           estructura de pàgina
├── components/        capçalera, peu, capçalera de pàgina
└── layouts/           una parcial per pàgina
```

El JavaScript és a `src/assets/scripts/`: `main.js` (Bootstrap, AOS, Splide) i
`form-messages.js` (missatges de validació del formulari en català).

Ordre de les capes (l'última guanya):
`bootstrap, vendor, generic, elements, objects, components, layouts, utilities`.

## Dependències externes

- **Bootstrap 5** (Sass personalitzat via `meta.load-css`): navbar, botons, card, badge, list-group i formularis.
- **Font Awesome** (icones), **Splide** (carrusel només en mòbil) i **AOS** (animacions en fer scroll).
- **Stylelint** amb `stylelint-config-standard-scss` i `stylelint-config-recess-order`, els plugins `stylelint-declaration-strict-value` (colors sempre des de variables) i `stylelint-high-performance-animation`, i regles pròpies (BEM per a classes, kebab-case per a variables).

## Enfocament

Disseny _mobile first_: els estils base són d'una sola columna i s'amplien amb
`min-width` i _container queries_. El persimmon, que no té prou contrast sobre
el parchment, només s'usa com a element decoratiu.

## Desplegament

El repositori es publica a GitHub i es desplega a Netlify (`netlify.toml`:
`npm run build`, publicant `dist/`). El formulari de contacte només funciona un
cop desplegat.
