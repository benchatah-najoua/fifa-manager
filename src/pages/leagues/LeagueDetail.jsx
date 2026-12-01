
import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { findById } from "../../utils";

export default function LeagueDetail() {

    const { id } = useParams();

    const league = useSelector(state =>
        findById(state.league.leagues, id)
    );

    const clubs = useSelector(state => state.club.clubs);
    const matchs = useSelector(state => state.match.matchs);

    if (!league) {
        return <p>Championnat introuvable.</p>;
    }

    const totalMatchs = matchs.filter(m => m.leagueId === league.id).length;

    const totalClubs = clubs.filter(c => c.leagueId === league.id).length;

    return (
        <div className="card">

            <Link className="btn btn-outline" to="/leagues">
                ← Retour aux championnats
            </Link>

            <h2>{league.name}</h2>

            <div className="grid stats">

                <div className="card stat">
                    <strong>{totalMatchs}</strong>
                    Matchs
                </div>

                <div className="card stat">
                    <strong>{totalClubs}</strong>
                    Clubs
                </div>

            </div>

            <p><b>Pays :</b> {league.country}</p>

            <p><b>Saison :</b> {league.season}</p>

            <p><b>Année :</b> {league.year}</p>

        </div>
    );
}
