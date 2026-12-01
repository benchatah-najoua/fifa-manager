import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import Avatar from "../../components/Avatar";
import PlayerCard from "../../components/PlayerCard";
import { clubStats, findById, nameOf } from "../../utils";

export default function ClubDetail() {

    const { id } = useParams();

    const clubs = useSelector(state => state.club.clubs);
    const leagues = useSelector(state => state.league.leagues);
    const players = useSelector(state => state.player.players);
    const matchs = useSelector(state => state.match.matchs);

    const club = findById(clubs, id);

    if (!club) {
        return <p>Club introuvable.</p>;
    }

    const stats = clubStats(club, matchs, players);

    return (
        <div>

            <Link to="/clubs">Retour aux clubs</Link>

            <h2>{club.name} ({club.abbr})</h2>

            <Avatar src={club.logo} label={club.name} size={96} />

            <p>{club.country} - {club.city}</p>

            <p>
                Championnat : {nameOf(leagues, club.leagueId)}
            </p>

            <h3>Statistiques</h3>

            <p>Joueurs : {stats.players}</p>
            <p>Matchs joués : {stats.played}</p>
            <p>Matchs gagnés : {stats.won}</p>

            <h3>Joueurs</h3>

            {players
                .filter(player => player.clubId === club.id)
                .map(player => (
                    <PlayerCard key={player.id} player={player} />
                ))
            }

        </div>
    );
}