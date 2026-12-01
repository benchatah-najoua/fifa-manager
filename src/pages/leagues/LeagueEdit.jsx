
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { updateLeague } from "../../store/actions";
import { findById } from "../../utils";

export default function LeagueEdit() {

  const { id } = useParams();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const existing = useSelector(state =>
    findById(state.league.leagues, id)
  );

  const [name, setName] = useState(existing?.name || "");
  const [country, setCountry] = useState(existing?.country || "");
  const [season, setSeason] = useState(existing?.season || "");
  const [year, setYear] = useState(existing?.year || "");
  const [status, setStatus] = useState(existing?.status || "active");

  if (!existing) {
    return <p>Championnat introuvable.</p>;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const league = {
      id: existing.id,
      name: name,
      country: country,
      season: season,
      year: Number(year),
      status: status
    };

    dispatch(updateLeague(league));

    navigate("/leagues");
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>

      <Link className="btn btn-outline" to="/leagues">
        ← Retour aux championnats
      </Link>

      <h2>Modifier un championnat</h2>

      <input
        placeholder="Nom"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        placeholder="Pays"
        value={country}
        onChange={(e) => setCountry(e.target.value)}
        required
      />

      <input
        placeholder="Saison"
        value={season}
        onChange={(e) => setSeason(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Année"
        value={year}
        onChange={(e) => setYear(e.target.value)}
        required
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="active">Actif</option>
        <option value="suspendu">Suspendu</option>
      </select>

      <button className="btn" type="submit">
        Enregistrer
      </button>

    </form>
  );
}
