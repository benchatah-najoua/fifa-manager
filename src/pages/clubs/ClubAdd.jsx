import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addClub } from "../../store/actions";

export default function ClubAdd() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const leagues = useSelector(state => state.league.leagues);

  const [form, setForm] = useState({
    name: "",
    abbr: "",
    country: "",
    city: "",
    logo: "",
    leagueId: ""
  });

  const change = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const submit = (e) => {
    e.preventDefault();

    dispatch(addClub({
      ...form,
      leagueId: Number(form.leagueId)
    }));

    navigate("/clubs");
  };

  return (
    <form onSubmit={submit}>

      <Link to="/clubs">Retour aux clubs</Link>

      <h2>Ajouter un club</h2>

      <input name="name" placeholder="Nom" value={form.name} onChange={change} required />

      <input name="abbr" placeholder="Abréviation" value={form.abbr} onChange={change} required />

      <input name="country" placeholder="Pays" value={form.country} onChange={change} required />

      <input name="city" placeholder="Ville" value={form.city} onChange={change} required />

      <input name="logo" placeholder="URL du logo" value={form.logo} onChange={change} />

      <select name="leagueId" value={form.leagueId} onChange={change} required>

        <option value="">Choisir un championnat</option>

        {leagues.map(league => (
          <option key={league.id} value={league.id}>
            {league.name}
          </option>
        ))}

      </select>

      <button type="submit">Enregistrer</button>

    </form>
  );
}