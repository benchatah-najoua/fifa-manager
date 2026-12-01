import { useSelector } from "react-redux";
import MatchCard from "../components/MatchCard";
import { STATUS } from "../utils";

export default function Home() {

    const leagues = useSelector(state => state.league.leagues);
    const clubs = useSelector(state => state.club.clubs);
    const players = useSelector(state => state.player.players);
    const matchs = useSelector(state => state.match.matchs);

    const upcoming = matchs
        .filter(match => match.status === STATUS.UPCOMING)
        .sort((a, b) => a.date.localeCompare(b.date));

    return (
        <div>

            <h2>Tableau de bord</h2>

            <div className="grid stats">

                <div className="card stat">
                    <span>🏆</span>
                    <strong>{leagues.length}</strong>
                    Championnats
                </div>

                <div className="card stat">
                    <span>🛡️</span>
                    <strong>{clubs.length}</strong>
                    Clubs
                </div>

                <div className="card stat">
                    <span>📅</span>
                    <strong>{upcoming.length}</strong>
                    Matchs à venir
                </div>

                <div className="card stat">
                    <span>👤</span>
                    <strong>{players.length}</strong>
                    Joueurs
                </div>

            </div>

            <h2>Les 5 prochains matchs</h2>

            <div className="grid">

                {upcoming.slice(0, 5).map(match => (
                    <MatchCard
                        key={match.id}
                        match={match}
                    />
                ))}

                {upcoming.length === 0 && (
                    <p>Aucun match à venir.</p>
                )}

            </div>

        </div>
    );
}