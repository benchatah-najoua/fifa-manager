export default function About() {
  return (
    <div className="card">
      <h2>À propos</h2>
      <p>
        FIFA App est une application web destinée à une fédération de football. Elle centralise la gestion des
        compétitions : les championnats, les clubs, les joueurs et les matchs de la saison.
      </p>
      <p>
        Les administrateurs peuvent consulter, ajouter et modifier les données, programmer les matchs puis
        enregistrer les scores et les buteurs. Les données sont gérées côté client avec React 18 et Redux
        (combineReducers, redux-thunk et un middleware personnalisé).
      </p>
    </div>
  );
}
