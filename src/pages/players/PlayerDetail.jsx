import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import Avatar from "../../components/Avatar";
import { findById, nameOf, playerStats } from "../../utils";

export default function PlayerDetail() {

    const { id } = useParams();

    const player = useSelector(state =>
        findById(state.player.players, id)
    );

    const clubs = useSelector(state => state.club.clubs);
    const matchs = useSelector(state => state.match.matchs);

    if (!player) {
        return <p>Joueur introuvable.</p>;
    }

    const stats = playerStats(player, matchs);

    return (
        <div className="card">

            <Link to="/players" className="btn btn-outline">
                ← Retour aux joueurs
            </Link>

            <div className="grid stats">

                <div className="card stat">
                    <strong>{stats.played}</strong>
                    Matchs joués
                </div>

                <div className="card stat">
                    <strong>{stats.goals}</strong>
                    Buts
                </div>

            </div>

            <div className="center">

                <Avatar
                    src={player.photo}
                    label={player.name}
                    size={96}
                />

                <h2>{player.name}</h2>

                <p><b>Pays d'origine :</b> {player.country}</p>

                <p><b>Club :</b> {nameOf(clubs, player.clubId)}</p>

                <p><b>Position :</b> {player.position}</p>

                <p><b>Numéro :</b> {player.number}</p>

                <p><b>Âge :</b> {player.age} ans</p>

            </div>

        </div>
    );
}