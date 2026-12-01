import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { STATUS, isDone, nameOf, formatDate } from "../utils";

export default function MatchCard({ match }) {

    const clubs = useSelector(state => state.club.clubs);

    return (
        <div className="card">

            <h3>
                {nameOf(clubs, match.homeClubId)}
                {" vs "}
                {nameOf(clubs, match.awayClubId)}
            </h3>

            <p>{formatDate(match.date)}</p>

            <p>
                <span>
                    {match.status}
                </span>
            </p>

            {isDone(match) && (
                <p>
                    {match.homeScore} - {match.awayScore}
                </p>
            )}

            <div className="actions">

                <Link to={`/matchs/${match.id}/edit`}>
                    Modifier
                </Link>

                <Link to={`/matchs/${match.id}`}>
                    Détail
                </Link>

            </div>

        </div>
    );
}