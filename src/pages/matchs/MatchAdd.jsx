
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addMatch } from "../../store/actions";
import { STATUS } from "../../utils";

export default function MatchAdd() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const clubs = useSelector(state => state.club.clubs);
  const leagues = useSelector(state => state.league.leagues);

  const [leagueId, setLeagueId] = useState("");
  const [homeClubId, setHomeClubId] = useState("");
  const [awayClubId, setAwayClubId] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");

  // Clubs du championnat choisi
  const options = clubs.filter(c =>
    String(c.leagueId) === String(leagueId)
  );

  function handleSubmit(e) {
    e.preventDefault();

    if (homeClubId === awayClubId) {
      setError("Le club à domicile et le club à l'extérieur doivent être différents");
      return;
    }

    const match = {
      leagueId: Number(leagueId),
      homeClubId: Number(homeClubId),
      awayClubId: Number(awayClubId),
      date: date,
      status: STATUS.UPCOMING,
      duration: 0,
      homeScore: null,
      awayScore: null,
      homeGoals: {},
      awayGoals: {}
    };

    dispatch(addMatch(match));

    navigate("/matchs");
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>

      <Link className="btn btn-outline" to="/matchs">
        ← Retour aux matchs
      </Link>

      <h2>Ajouter un match</h2>

      <select
        value={leagueId}
        onChange={(e) => {
          setLeagueId(e.target.value);
          setHomeClubId("");
          setAwayClubId("");
        }}
        required
      >
        <option value="">-- Championnat --</option>

        {leagues.map(l => (
          <option key={l.id} value={l.id}>
            {l.name}
          </option>
        ))}

      </select>

      <select
        value={homeClubId}
        onChange={(e) => setHomeClubId(e.target.value)}
        required
      >
        <option value="">-- Club à domicile --</option>

        {options.map(c => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}

      </select>

      <select
        value={awayClubId}
        onChange={(e) => setAwayClubId(e.target.value)}
        required
      >
        <option value="">-- Club à l'extérieur --</option>

        {options
          .filter(c => String(c.id) !== homeClubId)
          .map(c => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}

      </select>

      <input
        type="datetime-local"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />

      <p>
        Statut :
        <span className="badge badge-blue">
          {STATUS.UPCOMING}
        </span>
      </p>

      {error && <p className="error">{error}</p>}

      <button className="btn" type="submit">
        Enregistrer
      </button>

    </form>
  );
}
