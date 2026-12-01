
import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { STATUS, findById, formatDate, isDone, nameOf, winnerId } from "../../utils";

function Side({ title, club, score, goals, players }) {

    return (
        <div className="card center">

            <h3>{title} : {club}</h3>

            <p className="score">{score}</p>

            {players.filter(p => goals?.[p.id]).length > 0 ? (

                <ul>
                    {players
                        .filter(p => goals?.[p.id])
                        .map(p => (
                            <li key={p.id}>
                                ⚽ {p.name} ({goals[p.id]})
                            </li>
                        ))}
                </ul>

            ) : (
                <p>Aucun buteur</p>
            )}

        </div>
    );
}

export default function MatchDetail() {

    const { id } = useParams();

    const m = useSelector(state =>
        findById(state.match.matchs, id)
    );

    const clubs = useSelector(state => state.club.clubs);
    const leagues = useSelector(state => state.league.leagues);
    const players = useSelector(state => state.player.players);

    if (!m) {
        return <p>Match introuvable.</p>;
    }

    const upcoming = m.status === STATUS.UPCOMING;

    const league = findById(leagues, m.leagueId);

    const win = winnerId(m);

    const homeClub = nameOf(clubs, m.homeClubId);
    const awayClub = nameOf(clubs, m.awayClubId);

    const homePlayers = players.filter(p => p.clubId === m.homeClubId);
    const awayPlayers = players.filter(p => p.clubId === m.awayClubId);

    return (
        <div className="card">

            <Link className="btn btn-outline" to="/matchs">
                ← Retour aux matchs
            </Link>

            <h2>{homeClub} vs {awayClub}</h2>

            <p>
                <b>Club gagnant :</b>{" "}
                {isDone(m) ? (win ? nameOf(clubs, win) : "Match nul") : "—"}
            </p>

            <p>
                <b>Championnat :</b> {league?.name || "—"}
            </p>

            <p>
                <b>Pays :</b> {league?.country || "—"}
            </p>

            <p>
                <b>Date :</b> {formatDate(m.date)}
            </p>

            <p>
                <b>Durée :</b> {upcoming ? 0 : m.duration} min
            </p>

            <p>
                <b>Statut :</b> {m.status}
            </p>

            <div className="grid">

                <Side
                    title="Domicile"
                    club={homeClub}
                    score={upcoming ? 0 : m.homeScore ?? 0}
                    goals={upcoming ? {} : m.homeGoals}
                    players={homePlayers}
                />

                <Side
                    title="Extérieur"
                    club={awayClub}
                    score={upcoming ? 0 : m.awayScore ?? 0}
                    goals={upcoming ? {} : m.awayGoals}
                    players={awayPlayers}
                />

            </div>

        </div>
    );
}
