import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { updateClub } from "../../store/actions";
import { findById } from "../../utils";

export default function ClubEdit() {

  const { id } = useParams();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const clubs = useSelector(state => state.club.clubs);
  const leagues = useSelector(state => state.league.leagues);

  const existing = findById(clubs, id);

  const [form, setForm] = useState(existing);

  if (!existing) {
    return <p>Club introuvable.</p>;
  }

  const change = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const submit = (e) => {
    e.preventDefault();

    dispatch(updateClub({
      ...form,
      leagueId: Number(form.leagueId)
    }));

    navigate("/clubs");
  };

  return (
    <form onSubmit={submit}>

      <Link to="/clubs">Retour aux clubs</Link>

      <h2>Modifier un club</h2>

      <input name="name" value={form.name} onChange={change} required />

      <input name="abbr" value={form.abbr} onChange={change} required />

      <input name="country" value={form.country} onChange={change} required />

      <input name="city" value={form.city} onChange={change} required />

      <input name="logo" value={form.logo} onChange={change} />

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