import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import ListHeader from "../../components/ListHeader";
import Avatar from "../../components/Avatar";

export default function ClubList() {

  const clubs = useSelector(state => state.club.clubs);
  const leagues = useSelector(state => state.league.leagues);
  const players = useSelector(state => state.player.players);

  const [leagueId, setLeagueId] = useState("all");
  const [minPlayers, setMinPlayers] = useState("");
  const [order, setOrder] = useState("name-asc");

  const count = (club) => {
    return players.filter(player => player.clubId === club.id).length;
  };

  let shown = clubs;

  // Filtrer par championnat
  shown = shown.filter(club => {
    return leagueId === "all" || String(club.leagueId) === leagueId;
  });

  // Filtrer par nombre de joueurs
  shown = shown.filter(club => {
    return minPlayers === "" || count(club) >= Number(minPlayers);
  });

  // Trier les clubs
  shown = [...shown];

  if (order === "name-asc") {
    shown.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (order === "name-desc") {
    shown.sort((a, b) => b.name.localeCompare(a.name));
  }

  if (order === "players-desc") {
    shown.sort((a, b) => count(b) - count(a));
  }

  return (
    <div>

      <ListHeader
        title="Clubs"
        total={clubs.length}
        addPath="/addclub"
        addLabel="Ajouter un club"
      >

        <select value={leagueId} onChange={e => setLeagueId(e.target.value)}>

          <option value="all">Tous les championnats</option>

          {leagues.map(league => (
            <option key={league.id} value={league.id}>
              {league.name}
            </option>
          ))}

        </select>

        <input
          type="number"
          min="0"
          placeholder="Nb joueurs min."
          value={minPlayers}
          onChange={e => setMinPlayers(e.target.value)}
        />

        <select value={order} onChange={e => setOrder(e.target.value)}>

          <option value="name-asc">Nom A → Z</option>
          <option value="name-desc">Nom Z → A</option>
          <option value="players-desc">Plus de joueurs</option>

        </select>

      </ListHeader>

      <div className="grid">

        {shown.map(club => (

          <div key={club.id}>

            <Avatar src={club.logo} label={club.abbr || club.name} />

            <h3>{club.name}</h3>

            <p>{count(club)} joueur(s)</p>

            <Link to={`/clubs/${club.id}/edit`}>
              Modifier
            </Link>

            <Link to={`/clubs/${club.id}`}>
              Détail
            </Link>

          </div>

        ))}

      </div>

    </div>
  );
}