import { useState } from "react";
import { useSelector } from "react-redux";
import ListHeader from "../../components/ListHeader";
import PlayerCard from "../../components/PlayerCard";

export default function PlayerList() {

    const players = useSelector(state => state.player.players);
    const clubs = useSelector(state => state.club.clubs);

    const [q, setQ] = useState("");
    const [clubId, setClubId] = useState("all");
    const [order, setOrder] = useState("name-asc");

    const shown = players
        .filter(player =>
            player.name.toLowerCase().includes(q.toLowerCase())
        )
        .filter(player =>
            clubId === "all" || String(player.clubId) === clubId
        )
        .sort((a, b) => {

            if (order === "name-asc") {
                return a.name.localeCompare(b.name);
            }

            if (order === "age-asc") {
                return a.age - b.age;
            }

            return a.number - b.number;
        });

    return (
        <div>

            <ListHeader
                title="Joueurs"
                total={players.length}
                addPath="/addplayer"
                addLabel="➕ Ajouter un joueur"
            >

                <input
                    placeholder="Rechercher par nom..."
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                />

                <select
                    value={clubId}
                    onChange={(e) => setClubId(e.target.value)}
                >
                    <option value="all">Tous les clubs</option>

                    {clubs.map(club => (
                        <option key={club.id} value={club.id}>
                            {club.name}
                        </option>
                    ))}
                </select>

                <select
                    value={order}
                    onChange={(e) => setOrder(e.target.value)}
                >
                    <option value="name-asc">Nom A → Z</option>
                    <option value="age-asc">Âge croissant</option>
                    <option value="number-asc">Numéro croissant</option>
                </select>

            </ListHeader>

            <div className="grid">

                {shown.map(player => (
                    <PlayerCard
                        key={player.id}
                        player={player}
                    />
                ))}

            </div>

        </div>
    );
}