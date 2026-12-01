import { Link } from "react-router-dom";
import Avatar from "./Avatar";

export default function PlayerCard({ player }) {

    return (
        <div>

            <Avatar
                src={player.photo}
                label={player.name}
            />

            <h3>{player.name}</h3>

            <p>N° {player.number}</p>

            <div>

                <Link to={`/players/${player.id}/edit`}>
                    Modifier
                </Link>

                <Link to={`/players/${player.id}`}>
                    Détail
                </Link>

            </div>

        </div>
    );
}