
import { useState } from "react";
import { useSelector } from "react-redux";
import ListHeader from "../../components/ListHeader";
import MatchCard from "../../components/MatchCard";
import { STATUS } from "../../utils";

export default function MatchList() {

    const matchs = useSelector(state => state.match.matchs);
    const leagues = useSelector(state => state.league.leagues);

    const [status, setStatus] = useState("all");
    const [leagueId, setLeagueId] = useState("all");
    const [order, setOrder] = useState("date-asc");

    let shown = matchs.filter(m =>
        status === "all" || m.status === status
    );

    shown = shown.filter(m =>
        leagueId === "all" || String(m.leagueId) === leagueId
    );

    shown.sort((a, b) => {

        if (order === "date-asc") {
            return a.date.localeCompare(b.date);
        } else {
            return b.date.localeCompare(a.date);
        }

    });

    return (
        <div>

            <ListHeader
                title="Matchs"
                total={matchs.length}
                addPath="/addMatch"
                addLabel="➕ Ajouter un match"
            >

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="all">Tous les statuts</option>

                    {Object.values(STATUS).map(s => (
                        <option key={s} value={s}>
                            {s}
                        </option>
                    ))}

                </select>

                <select
                    value={leagueId}
                    onChange={(e) => setLeagueId(e.target.value)}
                >
                    <option value="all">Tous les championnats</option>

                    {leagues.map(l => (
                        <option key={l.id} value={l.id}>
                            {l.name}
                        </option>
                    ))}

                </select>

                <select
                    value={order}
                    onChange={(e) => setOrder(e.target.value)}
                >
                    <option value="date-asc">Date croissante</option>
                    <option value="date-desc">Date décroissante</option>
                </select>

            </ListHeader>

            <div className="grid">

                {shown.map(m => (
                    <MatchCard key={m.id} match={m} />
                ))}

            </div>

        </div>
    );
}
