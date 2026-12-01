
import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import ListHeader from "../../components/ListHeader";

export default function LeagueList() {

    const { leagues, loading } = useSelector(state => state.league);

    const [q, setQ] = useState("");
    const [status, setStatus] = useState("all");
    const [order, setOrder] = useState("asc");

    let shown = leagues.filter(league =>
        league.name.toLowerCase().includes(q.toLowerCase())
    );

    shown = shown.filter(league =>
        status === "all" || league.status === status
    );

    shown.sort((a, b) => {
        if (order === "asc") {
            return a.name.localeCompare(b.name);
        } else {
            return b.name.localeCompare(a.name);
        }
    });

    return (
        <div>

            <ListHeader
                title="Championnats"
                total={leagues.length}
                addPath="/addLeague"
                addLabel="➕ Ajouter un championnat"
            >

                <input
                    placeholder="Rechercher par nom..."
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                />

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="all">Tous les statuts</option>
                    <option value="active">Actif</option>
                    <option value="suspendu">Suspendu</option>
                </select>

                <select
                    value={order}
                    onChange={(e) => setOrder(e.target.value)}
                >
                    <option value="asc">Nom A → Z</option>
                    <option value="desc">Nom Z → A</option>
                </select>

            </ListHeader>

            {loading && <p>Chargement depuis l'API...</p>}

            <div className="grid">

                {shown.map(league => (

                    <div className="card" key={league.id}>

                        <h3>{league.name}</h3>

                        <p>🌍 {league.country}</p>

                        <p>📅 {league.season}</p>

                        <div className="actions">

                            <Link
                                className="btn"
                                to={`/leagues/${league.id}/edit`}
                            >
                                Modifier
                            </Link>

                            <Link
                                className="btn btn-outline"
                                to={`/leagues/${league.id}`}
                            >
                                Détail
                            </Link>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}
