# FIFA App — TP 9 (React 18 + Redux)

Gestion de championnats, clubs, joueurs et matchs. Données stockées dans le store Redux (côté client).

## Lancer le projet

```bash
npm install
npm start
```

L'application démarre sur la page **Login**. Comme la liste des utilisateurs est vide au départ (annexe du TP),
il faut d'abord **s'inscrire** puis se connecter.

## Structure

```
src/
  index.js, router.js, utils.js, index.css
  store/
    index.js                 -> createStore + applyMiddleware(thunk, loggerMiddleware)
    actions.js               -> action creators + thunk fetchLeagues (API)
    initialData.js           -> données initiales de l'annexe
    middleware/loggerMiddleware.js
    reducers/                -> league, club, player, match, auth + combineReducers
  components/                -> Layout (route protégée), Navbar, ListHeader, Avatar, PlayerCard, MatchCard
  pages/                     -> Home, About, Login, Register, Logout
    leagues/ clubs/ players/ matchs/   -> List, Detail, Add, Edit
```

## Étapes du TP

| Étape | Réalisation |
|---|---|
| 1 | Routes, navbar (masquée sur /login et /register), accueil (dashboard + 5 matchs à venir), à propos |
| 2 | 5 reducers + `combineReducers` + middlewares `thunk` et `loggerMiddleware` |
| 3-6 | 4 pages par entité : liste (cartes), détail, ajout (`XAdd.js`), modification (`XEdit.js`)  |
| 7 | Login / Inscription / Déconnexion (`authReducer`) |
| 8 | `loggerMiddleware` : journalise chaque action et redirige vers `/login` si non connecté |
| 9 | Filtre + tri sur chaque page liste (clubs : championnat et nombre de joueurs) |

## Captures d'écran

_Ajouter ici vos captures : login, inscription, accueil, listes, détails, formulaires._
