# Auto Parts Store

A web application for browsing and managing an auto parts store's catalog. Each part has a condition (new, refurbished, or used) and a category, and is marked as either available or unavailable.
It is designed for customers who wish to search for and purchase auto parts via an online platform.

## Data model

| Field     | Type         | Notes                                |
| --------- | ------------ | ------------------------------------ |
| name      | text         | required, max 100 chars              |
| available | boolean      | toggled from the list, default true  |
| condition | fixed values | new, refurbished, second-hand        |
| category  | relation     | Engine, Brakes, Electrical           |
| user      | relation     | the owner of the item (from week 11) |

Sample data used across all stages:

1. Plăcuțe de frână Bosch, available, new
2. Alternator Valeo, unavailable, refurbished
3. Oglindă retrovizoare stânga, available, second-hand

## How to run

Open `index.html` in a browser. No build step, no server.

## AI usage

| Tool   | Used for                                                                                 |
| ------ | ---------------------------------------------------------------------------------------- |
| Claude | I used artificial intelligence to understand and use HTML, CSS and JavaScript (stages 1-2).                         |



## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: loading data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [x] Stage 12: Docker Compose
- [ ] Stage 13: final presentation

## Stage 1 verification table

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S1-R1 | README: description, fields, sample data, how to run | [README.md](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-1/README.md) | read |
| S1-R2 | AI usage section | [README.md#ai-usage](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-1/README.md#ai-usage) | read |
| S1-R3 | AI log for stage 1 | [ai-log/etapa-01.md](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-1/ai-log/etapa-01.md) | read |
| S1-R4 | header, form (text + select), 3 cards with own data | [index.html](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-1/index.html#L10-L64) | open the page |
| S1-R5 | finished card looks different | [style.css](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-1/style.css#L128-L131) | look at the card (.done) |
| S1-R6 | 2 columns on desktop, 1 under 700px | [style.css](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-1/style.css#L36-L44) | resize < 700px |
| S1-R7 | visible focus, readable dark theme | [style.css](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-1/style.css#L142-L158) | Tab; dark mode |
| S1-R8 | commit "Stage 1" pushed | [commit history](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/commits/stage-1) | commit history |


## Stage 2: data logic

Plain JavaScript, no DOM. `piese.js` holds the array and the functions
that read and change it. Results are printed in the browser console (F12).

## Stage 2 verification table

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S2-R1 | JS file linked, logs on page load | [index.html](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/951a53d64b7d69d66f511b50c2e41f397e38e632/index.html#L66) | open page, F12 |
| S2-R2 | 3+ items with id, name, state, tag | [piese.js](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/951a53d64b7d69d66f511b50c2e41f397e38e632/piese.js#L1-L5) | read |
| S2-R3 | list, count, search, add, toggle, delete | [piese.js](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/951a53d64b7d69d66f511b50c2e41f397e38e632/piese.js#L65-L79) | console output |
| S2-R4 | add rejects empty name and invalid tag | [piese.js](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/951a53d64b7d69d66f511b50c2e41f397e38e632/piese.js#L26-L52) | last 2 console lines |
| S2-R5 | original array unchanged after add | [piese.js](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/951a53d64b7d69d66f511b50c2e41f397e38e632/piese.js#L73) | console line |
| S2-R6 | README Stage 2 section + AI log | [README.md](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-2/README.md#stage-2-data-logic), [ai-log/etapa-02.md](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-2/ai-log/etapa-02.md) | read |
| S2-R7 | commit "Stage 2" pushed | [commit history](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/commits/stage-2/) | commit history |


## Stage 3: Vite and React project

The app now lives in `frontend/`, built with Vite and React. The data from stage 2 (the `piese` array) moved into the main component, `App.jsx`. The header shows the total number of parts and the number of available parts, both computed from the data. The list is still printed raw (JSON); the components that draw the cards come in stage 4.

The stage 1 mockup and the stage 2 script are kept in `mockup/`, outside the new project.

## How to run

```bash
cd frontend
npm install
npm run dev
```

Then open the address printed in the terminal (http://localhost:5173).

To check that the project builds without errors:

```bash
cd frontend
npm run build
```

## Stage 3 checklist

| ID | Requirement | Where (permalink) | How to check |
|----|-------------|-------------------|--------------|
| S3-R1 | npm run dev starts without errors | [frontend/package.json](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-3/frontend/package.json) | npm install, npm run dev |
| S3-R2 | app name and counter computed from data | [frontend/src/App.jsx#L..-L..](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/377df7387b47a5d24b4662ab968863a00a691bbe/frontend/src/App.jsx#L8-L20) | edit data, save |
| S3-R3 | data from README, not from the example | [frontend/src/App.jsx#L..-L..](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/377df7387b47a5d24b4662ab968863a00a691bbe/frontend/src/App.jsx#L1-L5) | compare with README |
| S3-R4 | stage 1 styles reused | [frontend/src/App.css](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-3/frontend/src/App.css) | look at the page |
| S3-R5 | node_modules ignored, build passes | [frontend/.gitignore](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/377df7387b47a5d24b4662ab968863a00a691bbe/frontend/.gitignore#L10) | npm run build |
| S3-R6 | README Stage 3 section + AI log | [README.md](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-3/README.md), [ai-log/etapa-03.md](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-4/ai-log/etapa-03.md) | read |
| S3-R7 | commit "Stage 3" pushed | [commit](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/commits/stage-3/) | commit history |

## Stage 4: components

The list is rendered from the data, through two components:
- `PiesaList` receives the whole array and renders one card per item
- `PiesaCard` receives a single item through props and displays it

The empty list shows a message ("Nu există nicio piesă."), and the state of
an item (`disponibila`) changes the look of its card.

Frontend styling and card images were added after Stage 4. The mockup in
`mockup/` is unchanged.


## Stage 4: checklist

| ID | Requirement | Where (permalink) | How to check |
|----|-------------|-------------------|--------------|
| S4-R1 | 2+ components in `src/components/` | [frontend/src/components/](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/tree/stage-4/frontend/src/components) | open folder |
| S4-R2 | card receives data through props | [PiesaCard.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/fc496727a356e288f65461d86c913cd95dceac02/frontend/src/components/PiesaCard.jsx#L7-L29) | read |
| S4-R3 | map + `key={id}`, no console warnings | [PiesaList.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/fc496727a356e288f65461d86c913cd95dceac02/frontend/src/components/PiesaList.jsx#L9-L13) | F12, Console |
| S4-R4 | message for empty list | [PiesaList.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/fc496727a356e288f65461d86c913cd95dceac02/frontend/src/components/PiesaList.jsx#L4-L6) | set array to `[]` |
| S4-R5 | state changes the card look | [PiesaCard.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/fc496727a356e288f65461d86c913cd95dceac02/frontend/src/components/PiesaCard.jsx#L8-L22) | toggle a done flag |
| S4-R6 | README Stage 4 section + AI log | [README.md](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-4/README.md), [ai-log/etapa-04.md](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-4/ai-log/etapa-04.md) | read |
| S4-R7 | commit "Stage 4" pushed | [commit](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/commits/stage-4) | commit history |

## Stage 5: local state and events
The parts list lives in React state. Checking and deleting work from the page,
and the counters in the header follow automatically. A button in the
header switches between light and dark mode. Changes are lost on refresh.

## Stage 5: checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S5-R1 | list kept in useState, in App | [App.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/8128aba6655cffd40bdc56d5b3450a82be0fc65c/frontend/src/App.jsx#L17) | read |
| S5-R2 | toggling changes state and card look | [App.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/8128aba6655cffd40bdc56d5b3450a82be0fc65c/frontend/src/App.jsx#L20-L24), [PiesaCard.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/8128aba6655cffd40bdc56d5b3450a82be0fc65c/frontend/src/components/PiesaCard.jsx#L9-L24) | click a checkbox |
| S5-R3 | delete removes the item | [App.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/8128aba6655cffd40bdc56d5b3450a82be0fc65c/frontend/src/App.jsx#L26-L28), [PiesaCard.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/8128aba6655cffd40bdc56d5b3450a82be0fc65c/frontend/src/components/PiesaCard.jsx#L37-L43) | click Delete |
| S5-R4 | header counter derived, not in state | [App.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/8128aba6655cffd40bdc56d5b3450a82be0fc65c/frontend/src/App.jsx#L36) | toggle, watch header |
| S5-R5 | immutable updates (no push, splice, assignment) | [App.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/8128aba6655cffd40bdc56d5b3450a82be0fc65c/frontend/src/App.jsx#L20-L28) | read |
| S5-R6 | light / dark toggle: state + data-theme on html | [App.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/8128aba6655cffd40bdc56d5b3450a82be0fc65c/frontend/src/App.jsx#L10-L47), [App.css](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/8128aba6655cffd40bdc56d5b3450a82be0fc65c/frontend/src/App.css#L167-L193) | click the button, both system themes |
| S5-R7 | no console warnings; README + AI log | [README.md](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-5/README.md), [etapa-05.md](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-5/ai-log/etapa-05.md) | F12, Console |
| S5-R8 | commit "Stage 5" pushed | [commit](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/commits/stage-5) | commit history |

## Stage 6: Data from a Mock API
The parts list is fetched asynchronously from a local REST API (`json-server`) using `fetch` inside a `useEffect` hook. Loading and error states are handled directly in the UI (e.g., displaying feedback if the server is offline). Checking and deleting parts update local state, while the repository clean git tracking excludes `node_modules` via `.gitignore`.


## Stage 6: checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S6-R1 | mock API setup (json-server, db.json schema update) | [package.json](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-6/package.json#L9), [db.json](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-6/db.json) | run json-server on port 3001 |
| S6-R2 | API service module created | [api.js](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-6/frontend/src/api.js#L1-L9) | read file |
| S6-R3 | asynchronous fetch on mount using useEffect | [App.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-6/frontend/src/App.jsx#L17-L35) | inspect useEffect hook |
| S6-R4 | loading state implementation | [App.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-6/frontend/src/App.jsx#L12), [App.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-6/frontend/src/App.jsx#L69) | check loading UI indicator |
| S6-R5 | error state & user feedback handling | [App.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-6/frontend/src/App.jsx#L71-L76), [App.css](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-6/frontend/src/App.css#L226-L231) | stop json-server, refresh app |
| S6-R6 | clean git tracking (node_modules excluded via .gitignore) | [.gitignore](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-6/.gitignore) | check root repository files |
| S6-R7 | updated README checklist & AI log | [README.md](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-6/README.md), [etapa-06.md](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-6/ai-log/etapa-06.md) | read files |
| S6-R8 | commit "Stage 6" pushed | [commit](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/commits/stage-6) | check commit history |


## Stage 7: form and validation

Parts can be added from the page through a controlled form (`PiesaForm`). The form validates the data (name required, max 100 characters; description max 500) and shows errors next to the fields, not with `alert`.

All requests go through one shared `request` function in `api.js`. Adding, toggling and deleting are sent to the API first, and the list is updated with the object returned by the server, so every change survives a refresh. The button is disabled while saving, and the form is cleared only if the save succeeded.

`tw.json` and the `data-testid` attributes are used by the automatic checks.

## Stage 7: checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S7-R1 | controlled form: value + onChange on every field | [PiesaForm.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/93f10e350b2c6b064a0995c892d46913c06518dc/frontend/src/components/PiesaForm.jsx#L66-L103) | read |
| S7-R2 | empty name shows an error, nothing is sent | [PiesaForm.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/93f10e350b2c6b064a0995c892d46913c06518dc/frontend/src/components/PiesaForm.jsx#L20-L37) | submit empty, watch Network |
| S7-R3 | added item shows in the list and survives refresh | [App.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/93f10e350b2c6b064a0995c892d46913c06518dc/frontend/src/App.jsx#L39-L42) (handleAdd), [api.js](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/93f10e350b2c6b064a0995c892d46913c06518dc/frontend/src/api.js#L18-L20) | add, refresh |
| S7-R4 | toggle and delete survive refresh | [App.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/93f10e350b2c6b064a0995c892d46913c06518dc/frontend/src/App.jsx#L44-L63) | toggle/delete, refresh |
| S7-R5 | button disabled while sending, form cleared only on success | [PiesaForm.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/93f10e350b2c6b064a0995c892d46913c06518dc/frontend/src/components/PiesaForm.jsx#L39-L57)  [PiesaForm.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/93f10e350b2c6b064a0995c892d46913c06518dc/frontend/src/components/PiesaForm.jsx#L111-L113) | --delay 3000; stop API and submit |
| S7-R6 | tw.json and the data-testid attributes from table 7.3 | [tw.json](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-7/tw.json), [PiesaCard.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/93f10e350b2c6b064a0995c892d46913c06518dc/frontend/src/components/PiesaCard.jsx#L13-L66) | querySelectorAll in the console |
| S7-R7 | README Stage 7 section + AI log | [README.md](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-7/README.md), [etapa-07.md](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-7/ai-log/etapa-07.md) | read |
| S7-R8 | commit "Stage 7" pushed | [commit](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/commits/stage-7) | commit history |

## Stage 8: routing and detail page

Four pages behind React Router: the parts list (`/`), a detail page at
`/piese/:id`, an about page (`/despre`), and a 404 page. A shared layout
(header, navigation, footer) wraps every page through `<Outlet />`, and the
active link is marked by `NavLink`. The detail page reads the id with
`useParams` and fetches only that part from the API; a missing id shows an
error message with a link back to the list. Component styles moved to CSS
Modules, next to each component.


## Stage 8: checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S8-R1 | header navigation changes page without reload | [App.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/9db608f00b11f1d962321f7b349d7c7229afe979/frontend/src/App.jsx#L11-L18), [Layout.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/9db608f00b11f1d962321f7b349d7c7229afe979/frontend/src/components/Layout.jsx#L39-L46) | click links, watch Network |
| S8-R2 | click on an item opens its detail page | [PiesaCard.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/9db608f00b11f1d962321f7b349d7c7229afe979/frontend/src/components/PiesaCard.jsx#L35-L41), [PiesaDetaliuPage.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-8/frontend/src/pages/PiesaDetaliuPage.jsx) | click a title |
| S8-R3 | refresh on the detail URL works; missing id shows an error | [PiesaDetaliuPage.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/9db608f00b11f1d962321f7b349d7c7229afe979/frontend/src/pages/PiesaDetaliuPage.jsx#L8-L53) | refresh /piese/1, open /piese/999 |
| S8-R4 | unknown URL shows the app 404 page | [App.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/9db608f00b11f1d962321f7b349d7c7229afe979/frontend/src/App.jsx#L16) , [NotFoundPage.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-8/frontend/src/pages/NotFoundPage.jsx) | open /ceva |
| S8-R5 | each component has its .module.css; global CSS only for shared styles | [components](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/tree/stage-8/frontend/src/components), [pages](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/tree/stage-8/frontend/src/pages), [App.css](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-8/frontend/src/App.css) | read |
| S8-R6 | data-testid attributes from tables 7.3 and 8.2; detail route /piese/:id | [tw.json](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-8/tw.json), [Layout.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/9db608f00b11f1d962321f7b349d7c7229afe979/frontend/src/components/Layout.jsx#L39-L46), [PiesaCard.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/9db608f00b11f1d962321f7b349d7c7229afe979/frontend/src/components/PiesaCard.jsx#L10-L72), [PiesaDetaliuPage.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-8/frontend/src/pages/PiesaDetaliuPage.jsx), [NotFoundPage.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-8/frontend/src/pages/NotFoundPage.jsx) | querySelector in the console |
| S8-R7 | README Stage 8 section + AI log | [README.md](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-8/README.md), [etapa-08.md](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-8/ai-log/etapa-08.md) | read |
| S8-R8 | commit "Stage 8" pushed | [commit](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/commits/stage-8/) | commit history |


## Stage 9: own backend

`json-server` is gone. The API is an Express server in `backend/`, with REST routes (`/piese` and `/health`), server-side validation, error handling, and CORS. Data is kept in memory and resets on server restart.

## How to run

```bash
# Terminal 1 (port 3001)
cd backend && npm install && npm run dev

# Terminal 2 (port 5173)
cd frontend && npm install && npm run dev
```

### API test commands (`curl`)

```bash
curl -s -w '\n%{http_code}\n' http://localhost:3001/piese
curl -s -w '\n%{http_code}\n' -X POST http://localhost:3001/piese \
  -H "Content-Type: application/json" \
  -d '{"denumire":"Bujie iridium","stoc":4,"stare":"noua","pret":55}'
curl -s -w '\n%{http_code}\n' -X POST http://localhost:3001/piese \
  -H "Content-Type: application/json" \
  -d '{"denumire":""}'
curl -s -w '\n%{http_code}\n' http://localhost:3001/piese/999
curl -s -w '\n%{http_code}\n' -X DELETE http://localhost:3001/piese/6
```


## Stage 9: checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S9-R1 | `npm run dev` in `backend/` starts the API on `3001` | [package.json](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/a1479c3cb45ab0a7052a5beb6d71c0976e50ccbd/backend/package.json#L7-L10), [server.js](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-9/backend/src/server.js) | run `npm run dev` in `backend/`, open `/health` |
| S9-R2 | all five routes answer with the right codes | [piese.js](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/a1479c3cb45ab0a7052a5beb6d71c0976e50ccbd/backend/src/routes/piese.js#L66-L117) | run `curl` commands from README |
| S9-R3 | invalid data returns `400` with a clear message | [validation.js](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/a1479c3cb45ab0a7052a5beb6d71c0976e50ccbd/backend/src/validation.js#L4-L76) | `POST /piese` with empty `denumire` |
| S9-R4 | React app works with `json-server` removed | [package.json](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/a1479c3cb45ab0a7052a5beb6d71c0976e50ccbd/frontend/package.json#L6-L15), [api.js](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/a1479c3cb45ab0a7052a5beb6d71c0976e50ccbd/frontend/src/api.js#L1-L13) | stop everything except `backend/`, run `frontend/` on `5173` |
| S9-R5 | no CORS errors in the browser console | [app.js](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/a1479c3cb45ab0a7052a5beb6d71c0976e50ccbd/backend/src/app.js#L7-L11) | open `http://localhost:5173`, check Console |
| S9-R6 | README Stage 9 section + AI log | [README.md](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-9/README.md), [etapa-09.md](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-9/ai-log/etapa-09.md) | read |
| S9-R7 | commit "Stage 9" pushed | [commit](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/commits/stage-9) | commit history |

## Stage 10: MariaDB and full CRUD

MariaDB runs in Docker (`mariadb:11.4` on port `3308` with a persistent volume). Data is kept in MariaDB across server and container restarts, with relational tables (`categorii` and `piese`), primary and foreign keys, parameterized queries (`?`), and a `LEFT JOIN` that brings `categorie_nume` with every part. Editing is done on the detail page (`/piese/:id`), completing full CRUD (`GET`, `POST`, `PATCH`, `DELETE`), alongside category-based default images in `constants.js`.

## How to run

```bash
# Terminal 0 (MariaDB in Docker on port 3308)
cp .env.example .env && cp backend/.env.example backend/.env
docker compose up -d

# Terminal 1 (port 3001)
cd backend && npm install && npm run dev

# Terminal 2 (port 5173)
cd frontend && npm install && npm run dev

curl -s -w '\n%{http_code}\n' http://localhost:3001/categorii
curl -s -w '\n%{http_code}\n' http://localhost:3001/piese
curl -s -w '\n%{http_code}\n' -X POST http://localhost:3001/piese \
  -H "Content-Type: application/json" \
  -d '{"denumire":"Set plăcuțe frână","stare":"noua","pret":240,"stoc":5,"categorie_id":1}'
curl -s -w '\n%{http_code}\n' -X POST http://localhost:3001/piese \
  -H "Content-Type: application/json" \
  -d '{"denumire":"Test","categorie_id":999}'
curl -s -w '\n%{http_code}\n' -X POST http://localhost:3001/piese \
  -H "Content-Type: application/json" \
  -d '{"denumire":"x'\''); DROP TABLE piese; --","stare":"noua","pret":10,"stoc":1}'
curl -s -w '\n%{http_code}\n' -X PATCH http://localhost:3001/piese/1 \
  -H "Content-Type: application/json" \
  -d '{"stoc":4,"disponibila":true}'
curl -s -w '\n%{http_code}\n' -X DELETE http://localhost:3001/piese/6
```

## Stage 10: checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S10-R1 | relational tables with primary and foreign keys | [schema.sql]( https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/b8876fa59683181cf4fff1dd04cd64d2f1095e53/database/schema.sql#L13-L43 ) | read `schema.sql` or `SHOW TABLES` in MariaDB |
| S10-R2 | data survives server and container restart | [docker-compose.yml](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/b8876fa59683181cf4fff1dd04cd64d2f1095e53/docker-compose.yml#L8 ) | add/edit a part, `docker compose restart`, refresh page |
| S10-R3 | list shows the category name via `LEFT JOIN` | [piese.js]( https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/b8876fa59683181cf4fff1dd04cd64d2f1095e53/backend/src/routes/piese.js#L13) | open `http://localhost:5173` or `GET /piese` |
| S10-R4 | add, edit, toggle, delete from the UI | [PiesaDetaliuPage.jsx](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/b8876fa59683181cf4fff1dd04cd64d2f1095e53/frontend/src/pages/PiesaDetaliuPage.jsx#L41-L56), [PiesaForm.jsx]( https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/b8876fa59683181cf4fff1dd04cd64d2f1095e53/frontend/src/components/PiesaForm.jsx#L31-L193 ) | test all CRUD actions in the UI |
| S10-R5 | no SQL built from client values (all queries use `?`) | [piese.js](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/b8876fa59683181cf4fff1dd04cd64d2f1095e53/backend/src/routes/piese.js#L8-L104 ) | search for `${` in SQL queries & run SQLi `curl` test |
| S10-R6 | `.env` not on GitHub, app user is not `root` | [.gitignore]( https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/b8876fa59683181cf4fff1dd04cd64d2f1095e53/.gitignore#L1-L3 ), [backend/.env.example]( https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/b8876fa59683181cf4fff1dd04cd64d2f1095e53/backend/.env.example#L1-L7 ) | check repo file list and `DB_USER` |
| S10-R7 | `compose up -d` starts DB, `down -v` resets it | [docker-compose.yml](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/b8876fa59683181cf4fff1dd04cd64d2f1095e53/docker-compose.yml#L16-L18 ) | run both commands |
| S10-R8 | README Stage 10 section + AI log | [README.md]( https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-10/README.md ), [etapa-10.md]( https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-10/ai-log/etapa-10.md ) | read |
| S10-R9 | commit "Stage 10" pushed | [commit](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/commits/stage-10/ ) | commit history |

## Stage 11: Authentication (JWT)

User accounts with registration, login, and logout (`POST /auth/register`, `POST /auth/login`, `GET /auth/me`). Passwords are stored exclusively as `bcrypt` hashes (`$2b$...`), never in plain text or returned to the client. Protected routes are guarded by JWT authentication middleware (`requireAuth`), and ownership is enforced on the server using `req.user.id` from the verified token (never from `req.body` or `req.query`).

Demo accounts (password for both: `parola123`):
* `bianca@piese-auto.local`
* `iulian@piese-auto.local`

### Stage 11 Verification Checklist

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S11-R1 | Register creates an account; password stored only as a `bcrypt` hash | [backend/src/routes/auth.js#L53-L81](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/50201aed7ebc4ff48f0cd0120b98f91d5e667ed2/backend/src/routes/auth.js#L53-L81) | `POST /auth/register` + `SELECT parola_hash FROM users` (`$2b$...`) |
| S11-R2 | Wrong login returns `401` with a message that does not reveal what was wrong | [backend/src/routes/auth.js#L82-L95](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/50201aed7ebc4ff48f0cd0120b98f91d5e667ed2/backend/src/routes/auth.js#L82-L95) | Wrong password and unknown email both return `401` with same message |
| S11-R3 | Protected route returns `401` without or with invalid token | [backend/src/app.js#L26-L29](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/50201aed7ebc4ff48f0cd0120b98f91d5e667ed2/backend/src/app.js#L26-L29), [backend/src/middleware/auth.js#L3-L9](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/50201aed7ebc4ff48f0cd0120b98f91d5e667ed2/backend/src/middleware/auth.js#L3-L9) | Request without `Authorization: Bearer <token>` or with invalid token returns `401` |
| S11-R4 | Two users see separated data | [backend/src/routes/piese.js#L51-L57](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/50201aed7ebc4ff48f0cd0120b98f91d5e667ed2/backend/src/routes/piese.js#L51-L57) (`req.user.id`) | Log in as Ana, then Iulian, and verify separate items |
| S11-R5 | Another user's item gives `404` on read, update, and delete | [backend/src/routes/piese.js#L36-L48](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/50201aed7ebc4ff48f0cd0120b98f91d5e667ed2/backend/src/routes/piese.js#L36-L48) | Request with User A's token on User B's item ID returns `404` |
| S11-R6 | `user_id` comes only from `req.user.id` | [backend/src/routes/piese.js#L72-L89](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/50201aed7ebc4ff48f0cd0120b98f91d5e667ed2/backend/src/routes/piese.js#L72-L89) | Code inspection (`req.user.id` used everywhere; `req.body.user_id` ignored) |
| S11-R7 | Page refresh keeps session; logout closes it | [frontend/src/auth/AuthContext.jsx#L15-L23](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/50201aed7ebc4ff48f0cd0120b98f91d5e667ed2/frontend/src/auth/AuthContext.jsx#L15-L23) | Login via `/login`, refresh page, then click `Ieșire` (`data-testid="logout"`) |
| S11-R8 | README Stage 11 section + AI log | [README.md](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-11/README.md), [ai-log/etapa-11.md](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-11/ai-log/etapa-11.md) | Read documentation and AI log |
| S11-R9 | Commit `Stage 11` pushed | [commits/stage-11](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/commits/stage-11) | Check commit history on GitHub |


## Stage 12: Docker Compose

The whole app runs with one command: nginx serves the built frontend,
Node runs the API, MariaDB keeps the data.

```bash
cp .env.example .env
docker compose up --build
```

App: http://localhost:8080 · API: http://localhost:3001

Demo accounts (password for both: `parola123`): `bianca@piese-auto.local`, `iulian@piese-auto.local`.

### Stage 12 verification checklist

  
| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S12-R1 | on a clean clone, compose up --build starts all three services | [docker-compose.yml](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-12/docker-compose.yml), [backend/Dockerfile](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-12/backend/Dockerfile), [frontend/Dockerfile](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-12/frontend/Dockerfile) | clone, `cp .env.example .env`, up |
| S12-R2 | app opens on 8080 and login works | [docker-compose.yml#L27](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/66c5d4a54dcca746fb7022f9679053aa8a6c20aa/docker-compose.yml#L27), [docker-compose.yml#L45](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/66c5d4a54dcca746fb7022f9679053aa8a6c20aa/docker-compose.yml#L45) | open `localhost:8080` |
| S12-R3 | refresh on a detail page is not a 404 | [frontend/nginx.conf#L1-L9](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/66c5d4a54dcca746fb7022f9679053aa8a6c20aa/frontend/nginx.conf#L1-L9) | refresh `/piese/1` |
| S12-R4 | data survives compose down + up | [docker-compose.yml#L11-L13](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/66c5d4a54dcca746fb7022f9679053aa8a6c20aa/docker-compose.yml#L11-L13) | down, up, check |
| S12-R5 | .env.example in the repo, .env not | [.env.example](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-12/.env.example), [.gitignore](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-12/.gitignore) | repo file list |
| S12-R6 | package-lock.json committed for both projects | [backend/package-lock.json](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-12/backend/package-lock.json), [frontend/package-lock.json](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-12/frontend/package-lock.json) | repo file list |
| S12-R7 | README Stage 12 section + AI log | [README.md](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-12/README.md), [ai-log/etapa-12.md](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/blob/stage-12/ai-log/etapa-12.md) | read |
| S12-R8 | commit "Stage 12" pushed | [commits/stage-12](https://github.com/andreic425/Auto-parts-store-Magazin-de-piese-Auto-/commits/stage-12) | commit history |
